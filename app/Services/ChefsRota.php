<?php

namespace App\Services;

/**
 * Chefs de cuisine d'une semaine, lus dans la ROTA mensuelle (ADR-004).
 * Missions : « Chef cuisine du déjeuner » → midi, « Chef cuisine du dîner » → soir.
 * Une semaine vendredi → jeudi peut couvrir deux mois : lire les deux fichiers ROTA.
 * Relecture automatique 2 fois par jour (décision du 08/12/2026) : commande planifiée
 * `php spark rota:relire`, heures dans les paramètres `rota.relecture_heures` (ex. « 07:00,13:00 »),
 * plus le bouton « Mettre à jour maintenant ». Chaque changement est journalisé
 * (table chefs_changements) ; un changement sur un service dont la fiche est déjà imprimée
 * déclenche l'alerte « réimprimer ou corriger à la main ».
 * Source lue : l'onglet « Tableau Rotation » (une ligne par mission, une colonne par jour), PAS le
 * tableau dépivoté de « NE-PAS-MODIFIER-CONFIGURATION » : dans la ROTA de novembre 2026, la ligne
 * « Chef cuisine du dîner » a ses colonnes POLE et Groupe vides et le dépivotage l'oublie
 * (35 lignes « déjeuner », 0 « dîner »). Lecture via l'API Google Sheets, en lecture seule.
 */
class ChefsRota
{
    /** Cases qui ne désignent personne : le service reste « chef manquant ». */
    public const PAS_UN_CHEF = ['', 'N/A', 'À remplir', 'Bénévole'];

    public const MISSIONS = [
        'chef cuisine du déjeuner' => 'midi',
        'chef cuisine du dîner'    => 'soir',
    ];

    /**
     * Filtre des lignes déjà lues de la ROTA.
     * @param array<array{mission:string,date:string,benevole:string}> $lignes  date au format Y-m-d
     * @return array<string,array{midi?:string,soir?:string}>  date => chefs
     */
    public function extraire(array $lignes): array
    {
        $chefs = [];
        foreach ($lignes as $l) {
            $moment = self::MISSIONS[mb_strtolower(trim($l['mission']))] ?? null;
            $nom = trim($l['benevole']);
            if ($moment === null || in_array($nom, self::PAS_UN_CHEF, true)) {
                continue;
            }
            $chefs[$l['date']][$moment] = $nom;
        }
        ksort($chefs);
        return $chefs;
    }

    /**
     * Lit l'onglet « Tableau Rotation » tel qu'il est : ligne d'en-tête « POLE | Groupe | Liste des
     * missions | Créneaux | Durée | dim. 01 | lun. 02 … », puis une ligne par mission. Le numéro
     * du jour suffit : le mois et l'année sont ceux du fichier ROTA (la dernière colonne peut
     * déborder sur le mois suivant, « mar. 01 » → elle est rattachée au mois suivant).
     * @param array<array<string>> $lignes  valeurs brutes de l'onglet
     * @return array<string,array{midi?:string,soir?:string}>  date Y-m-d => chefs
     */
    public function lireTableau(array $lignes, int $annee, int $mois): array
    {
        $entete = null;
        foreach ($lignes as $i => $l) {
            if (isset($l[0], $l[2]) && trim($l[0]) === 'POLE' && trim($l[2]) === 'Liste des missions') { $entete = $i; break; }
        }
        if ($entete === null) {
            throw new \RuntimeException('Onglet « Tableau Rotation » : ligne d\'en-tête POLE / Liste des missions introuvable.');
        }
        $dates = [];
        $precedent = 0; $m = $mois; $a = $annee;
        foreach ($lignes[$entete] as $col => $titre) {
            if (!preg_match('/^\s*\S+\s+(\d{1,2})\s*$/u', (string) $titre, $x) || $col < 5) {
                continue;
            }
            $jour = (int) $x[1];
            if ($jour < $precedent) { $m++; if ($m > 12) { $m = 1; $a++; } }
            $precedent = $jour;
            $dates[$col] = sprintf('%04d-%02d-%02d', $a, $m, $jour);
        }
        $plat = [];
        foreach (array_slice($lignes, $entete + 1) as $l) {
            $mission = $l[2] ?? '';
            if (!isset(self::MISSIONS[mb_strtolower(trim($mission))])) {
                continue;
            }
            foreach ($dates as $col => $date) {
                $plat[] = ['mission' => $mission, 'date' => $date, 'benevole' => (string) ($l[$col] ?? '')];
            }
        }
        return $this->extraire($plat);
    }

    /**
     * Identifiant du classeur à partir du lien collé par le gestionnaire
     * (https://docs.google.com/spreadsheets/d/<ID>/edit…). null si le lien n'est pas reconnu.
     */
    public function idDepuisLien(string $lien): ?string
    {
        return preg_match('~/spreadsheets/d/([A-Za-z0-9_-]{25,})~', $lien, $m) ? $m[1] : null;
    }

    /**
     * Mois couverts par une semaine vendredi → jeudi : un ou deux [annee, mois].
     * Sert à savoir quels fichiers ROTA lire, et à signaler un mois sans lien enregistré.
     * @return array<array{0:int,1:int}>
     */
    public function moisCouverts(\DateTimeImmutable $vendredi): array
    {
        $fin = $vendredi->modify('+6 days');
        $mois = [[(int) $vendredi->format('Y'), (int) $vendredi->format('n')]];
        if ($fin->format('Y-n') !== $vendredi->format('Y-n')) {
            $mois[] = [(int) $fin->format('Y'), (int) $fin->format('n')];
        }
        return $mois;
    }

    /**
     * Compare les chefs enregistrés à ceux relus dans la ROTA.
     * @param array<string,?string> $avant      clé « Y-m-d|midi » => chef enregistré (null = aucun)
     * @param array<string,?string> $apres      même clé => chef relu (null = plus de chef)
     * @param array<string,bool>    $imprimees  clé => fiche du service déjà imprimée
     * @return array<array{service:string,ancien:?string,nouveau:?string,apres_impression:bool}>
     */
    public function changements(array $avant, array $apres, array $imprimees = []): array
    {
        $out = [];
        $cles = array_unique(array_merge(array_keys($avant), array_keys($apres)));
        sort($cles);
        foreach ($cles as $k) {
            $a = $avant[$k] ?? null;
            $n = $apres[$k] ?? null;
            if ($a !== $n) {
                $out[] = ['service' => $k, 'ancien' => $a, 'nouveau' => $n, 'apres_impression' => (bool) ($imprimees[$k] ?? false)];
            }
        }
        return $out;
    }

    /**
     * Prochaine relecture automatique à partir de maintenant.
     * @param string[] $heures  « HH:MM », au moins une ; une heure invalide est refusée (R11)
     */
    public function prochaineRelecture(\DateTimeImmutable $maintenant, array $heures): \DateTimeImmutable
    {
        if ($heures === []) {
            throw new \InvalidArgumentException('Aucune heure de relecture de la ROTA.');
        }
        $candidats = [];
        foreach ($heures as $h) {
            if (!preg_match('/^([01]\d|2[0-3]):([0-5]\d)$/', $h, $m)) {
                throw new \InvalidArgumentException("Heure de relecture invalide : $h");
            }
            $t = $maintenant->setTime((int) $m[1], (int) $m[2]);
            $candidats[] = $t > $maintenant ? $t : $t->modify('+1 day');
        }
        sort($candidats);
        return $candidats[0];
    }
}
