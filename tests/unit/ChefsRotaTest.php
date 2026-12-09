<?php

use App\Services\ChefsRota;
use PHPUnit\Framework\TestCase;

final class ChefsRotaTest extends TestCase
{
    public function testGardeUniquementLesChefsRenseignes(): void
    {
        $r = (new ChefsRota())->extraire([
            ['mission' => 'Chef cuisine du déjeuner ', 'date' => '2026-10-02', 'benevole' => 'Alix (fictif)'],
            ['mission' => 'Chef cuisine du dîner ',    'date' => '2026-10-02', 'benevole' => 'Noé (fictif)'],
            ['mission' => 'Chef cuisine du dîner ',    'date' => '2026-10-03', 'benevole' => 'À remplir'],
            ['mission' => 'Petit-déjeuner',            'date' => '2026-10-03', 'benevole' => 'Sacha (fictif)'],
        ]);
        $this->assertSame(['midi' => 'Alix (fictif)', 'soir' => 'Noé (fictif)'], $r['2026-10-02']);
        $this->assertArrayNotHasKey('2026-10-03', $r);
    }

    public function testBenevoleNEstPasUnChef(): void
    {
        $r = (new ChefsRota())->extraire([
            ['mission' => 'Chef cuisine du déjeuner ', 'date' => '2026-11-16', 'benevole' => 'Bénévole'],
            ['mission' => 'Chef cuisine du dîner ',    'date' => '2026-11-16', 'benevole' => 'Noé (fictif)'],
        ]);
        $this->assertSame(['soir' => 'Noé (fictif)'], $r['2026-11-16']);
    }

    /** Forme réelle de l'onglet « Tableau Rotation » (nov. 2026) : la ligne du dîner n'a ni POLE ni Groupe. */
    public function testLitLeTableauRotationAvecLaLigneDuDinerSansPole(): void
    {
        $t = [
            ['', '', 'Evénement 1'],
            ['POLE', 'Groupe', 'Liste des missions', 'Créneaux', 'Durée', 'dim. 01', 'lun. 02', 'lun. 30', 'mar. 01'],
            ['Cuisine', 'Chef cuisine', 'Petit-déjeuner (Réassort, rangement + Cafeteria)', '7h45 - 9h00', '75', 'Sacha (fictif)', 'Sacha (fictif)', 'N/A', 'N/A'],
            ['Cuisine', 'Chef cuisine', 'Chef cuisine du déjeuner ', '10h00 - 14h00', '240', 'Alix (fictif)', 'Bénévole', 'N/A', 'Robin (fictif)'],
            ['', '', 'Chef cuisine du dîner ', '16h00 - 20h00', '240', 'Noé (fictif)', 'Charlie (fictif)', 'À remplir', ''],
        ];
        $r = (new ChefsRota())->lireTableau($t, 2026, 11);
        $this->assertEquals(['midi' => 'Alix (fictif)', 'soir' => 'Noé (fictif)'], $r['2026-11-01']);
        $this->assertSame(['soir' => 'Charlie (fictif)'], $r['2026-11-02']);
        $this->assertArrayNotHasKey('2026-11-30', $r);
        $this->assertSame(['midi' => 'Robin (fictif)'], $r['2026-12-01']);
    }

    /** Lignes dans un autre ordre, colonne ajoutée, intitulés réécrits : toujours reconnu. */
    public function testResisteAuxChangementsDeMiseEnPage(): void
    {
        $t = [
            ['Nouvelle colonne', '', '', 'CHEF CUISINE DINER', '16h', '', 'Noé (fictif)', 'Charlie (fictif)'],
            ['', 'ROTA MENSUELLE NOVEMBRE 2026'],
            ['x', 'Pôle', 'Groupe', 'Missions', 'Créneau', 'Durée', 'Dimanche 1', 'Lundi 2', 'mar 3', 'mer. 04', 'jeu. 05', 'ven. 06', 'sam. 07'],
            ['x', 'Cuisine', 'Chef', 'Chef de cuisine - MIDI', '10h', '240', 'Alix (fictif)', 'bénévole', 'N/A'],
            ['x', 'Cuisine', 'Chef', 'Commis de cuisine du dîner', '16h', '240', 'Sacha (fictif)'],
        ];
        $alertes = [];
        $r = (new ChefsRota())->lireTableau($t, 2026, 11, $alertes);
        $this->assertEquals(['midi' => 'Alix (fictif)', 'soir' => 'Noé (fictif)'], $r['2026-11-01']);
        $this->assertSame(['soir' => 'Charlie (fictif)'], $r['2026-11-02']);
        $this->assertSame([], $alertes);
    }

    public function testSignaleLaLigneDuDinerAbsente(): void
    {
        $alertes = [];
        (new ChefsRota())->lireTableau([
            ['POLE', 'Groupe', 'Liste des missions', 'C', 'D', 'dim. 01', 'lun. 02', 'mar. 03', 'mer. 04', 'jeu. 05', 'ven. 06', 'sam. 07'],
            ['Cuisine', 'Chef', 'Chef cuisine du déjeuner', '', '', 'Alix (fictif)'],
        ], 2026, 11, $alertes);
        $this->assertSame(['Aucune ligne « Chef cuisine du dîner » trouvée.'], $alertes);
    }

    public function testIdentifiantDepuisLeLienColle(): void
    {
        $c = new ChefsRota();
        $this->assertSame('1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789',
            $c->idDepuisLien('https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789/edit?gid=0#gid=0'));
        $this->assertNull($c->idDepuisLien('https://exemple.org/pas-un-classeur'));
    }

    public function testSemaineACheval(): void
    {
        $c = new ChefsRota();
        $this->assertSame([[2026, 10]], $c->moisCouverts(new DateTimeImmutable('2026-10-09')));
        $this->assertSame([[2026, 10], [2026, 11]], $c->moisCouverts(new DateTimeImmutable('2026-10-30')));
    }

    public function testChangementsDeChefEtAlerteApresImpression(): void
    {
        $c = new ChefsRota();
        $ch = $c->changements(
            ['2026-12-22|soir' => 'Noé (fictif)', '2026-12-21|soir' => null, '2026-12-23|midi' => 'Charlie (fictif)'],
            ['2026-12-22|soir' => 'Alix (fictif)', '2026-12-21|soir' => 'Robin (fictif)', '2026-12-23|midi' => 'Charlie (fictif)'],
            ['2026-12-22|soir' => true]
        );
        $this->assertCount(2, $ch);
        $this->assertSame(['service' => '2026-12-21|soir', 'ancien' => null, 'nouveau' => 'Robin (fictif)', 'apres_impression' => false], $ch[0]);
        $this->assertTrue($ch[1]['apres_impression']);
    }

    public function testProchaineRelectureDeuxFoisParJour(): void
    {
        $c = new ChefsRota();
        $h = ['07:00', '13:00'];
        $this->assertSame('2026-12-08 13:00', $c->prochaineRelecture(new DateTimeImmutable('2026-12-08 09:30'), $h)->format('Y-m-d H:i'));
        $this->assertSame('2026-12-09 07:00', $c->prochaineRelecture(new DateTimeImmutable('2026-12-08 18:00'), $h)->format('Y-m-d H:i'));
    }

    public function testHeureDeRelectureInvalideRefusee(): void
    {
        $this->expectException(InvalidArgumentException::class);
        (new ChefsRota())->prochaineRelecture(new DateTimeImmutable('2026-12-08 09:30'), ['7h']);
    }
}
