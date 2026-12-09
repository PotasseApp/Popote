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
    /** Cases qui ne désignent personne (comparées sans accents ni majuscules) : le service reste « chef manquant ». */
    public const PAS_UN_CHEF = ['', 'n/a', 'na', 'a remplir', 'benevole', 'benevoles', '-', '?', 'x', 'personne', 'ferme', 'pas de repas'];

    public const MOIS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];

    /** Texte comparable : sans accents, minuscules, espaces simples. */
    public static function norme(string $t): string
    {
        $t = \Normalizer::normalize($t, \Normalizer::FORM_D) ?: $t;
        $t = preg_replace('/\p{Mn}+/u', '', $t);
        return trim(preg_replace('/\s+/u', ' ', mb_strtolower($t)));
    }

    /**
     * Intitulé de mission → 'midi' | 'soir' | null. Tolère les variantes
     * (« Chef cuisine du déjeuner », « CHEF DE CUISINE - MIDI », « chef cuisine diner »), jamais « commis ».
     */
    public static function moment(string $libelle): ?string
    {
        $t = self::norme($libelle);
        if (!preg_match('/\bchef\b/', $t) || !str_contains($t, 'cuisin') || preg_match('/commis|petit[- ]?dej/', $t)) {
            return null;
        }
        if (preg_match('/dejeuner|\bmidi\b/', $t)) return 'midi';
        if (preg_match('/diner|\bsoir\b/', $t)) return 'soir';
        return null;
    }

    public static function pasUnChef(string $nom): bool
    {
        return in_array(self::norme($nom), self::PAS_UN_CHEF, true);
    }

    /**
     * Filtre des lignes déjà lues de la ROTA.
     * @param array<array{mission:string,date:string,benevole:string}> $lignes  date au format Y-m-d
     * @return array<string,array{midi?:string,soir?:string}>  date => chefs
     */
    public function extraire(array $lignes): array
    {
        $chefs = [];
        foreach ($lignes as $l) {
            $moment = self::moment($l['mission']);
            $nom = trim($l['benevole']);
            if ($moment === null || self::pasUnChef($nom)) {
                continue;
            }
            $chefs[$l['date']][$moment] = $nom;
        }
        ksort($chefs);
        return $chefs;
    }

    /**
     * Lit l'onglet « Tableau Rotation » sans dépendre de sa mise en page : la ligne d'en-tête est
     * celle qui a le plus de cases « jour » (« dim. 01 », « Lundi 2 »…), où qu'elle soit ; les lignes
     * de chef sont reconnues par leur intitulé, dans n'importe quelle colonne et n'importe quel ordre.
     * Le mois est celui donné ($annee, $mois) ; une colonne qui repart à 1 passe au mois suivant.
     * Les anomalies (ligne du dîner absente, deux noms pour un service…) vont dans $alertes.
     * @param array<array<string>> $lignes  valeurs brutes de l'onglet
     * @param string[] $alertes
     * @return array<string,array{midi?:string,soir?:string}>  date Y-m-d => chefs
     */
    public function lireTableau(array $lignes, int $annee, int $mois, array &$alertes = []): array
    {
        $entete = null; $cols = [];
        foreach ($lignes as $i => $l) {
            $c = [];
            foreach ($l as $k => $t) {
                if (preg_match('/^(dim|lun|mar|mer|jeu|ven|sam)[a-z]*\.?\s*(\d{1,2})$/', self::norme((string) $t), $x)) {
                    $c[$k] = (int) $x[2];
                }
            }
            if (count($c) >= 3 && count($c) > count($cols)) { $entete = $i; $cols = $c; }
        }
        if ($entete === null) {
            throw new \RuntimeException('Aucune ligne de jours (« dim. 01 », « lun. 02 »…) : est-ce bien l\'onglet « Tableau Rotation » ?');
        }
        $dates = []; $precedent = 0; $m = $mois; $a = $annee;
        foreach ($cols as $col => $jour) {
            if ($jour < $precedent) { $m++; if ($m > 12) { $m = 1; $a++; } }
            $precedent = $jour;
            $dates[$col] = sprintf('%04d-%02d-%02d', $a, $m, $jour);
        }
        $chefs = []; $vus = ['midi' => 0, 'soir' => 0];
        foreach ($lignes as $i => $l) {
            if ($i === $entete) continue;
            $moment = null;
            foreach ($l as $k => $t) {
                if (!isset($cols[$k]) && ($moment = self::moment((string) $t)) !== null) break;
            }
            if ($moment === null) continue;
            $vus[$moment]++;
            foreach ($dates as $col => $date) {
                $nom = trim((string) ($l[$col] ?? ''));
                if (self::pasUnChef($nom)) continue;
                if (isset($chefs[$date][$moment]) && $chefs[$date][$moment] !== $nom) {
                    $alertes[] = "$date $moment : deux noms (« {$chefs[$date][$moment]} » et « $nom »), le premier est gardé.";
                    continue;
                }
                $chefs[$date][$moment] = $nom;
            }
        }
        if (!$vus['midi'] && !$vus['soir']) {
            throw new \RuntimeException('Ni chef du déjeuner ni chef du dîner dans la ROTA.');
        }
        if (!$vus['soir']) array_unshift($alertes, 'Aucune ligne « Chef cuisine du dîner » trouvée.');
        if (!$vus['midi']) array_unshift($alertes, 'Aucune ligne « Chef cuisine du déjeuner » trouvée.');
        ksort($chefs);
        return $chefs;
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
