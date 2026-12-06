(function () {
  'use strict';
  var Q = window.EXAM_DATA.questions;

  Q.push(
    // =========================================================================
    // TÉMAKÖR 7 — 10 ÚJ KÉRDÉS (Tervfajták & Betáplálás)
    // =========================================================================
    {
      id: 't7-1',
      topicId: 7,
      type: 'order',
      question: 'Állítsa növekvő részletezettségi sorrendbe a tananyagban szereplő 5 vázlatfajtát (a legelvontabbtól a fizikai bekötésig)!',
      items: ['Blokkvázlat', 'Működési vázlat', 'Elvi vázlat', 'Kapcsolási rajz', 'Bekötési rajz'],
      explanation: 'Az 5 vázlatfajta növekvő részletezettségi sorrendje: 1. Blokkvázlat → 2. Működési vázlat → 3. Elvi vázlat → 4. Kapcsolási rajz → 5. Bekötési rajz.',
      source: 'szgterv_Rendszerrajz.pdf, 4. oldal'
    },
    {
      id: 't7-2',
      topicId: 7,
      type: 'match',
      question: 'Párosítsa egy nagyépület három energiaellátási kategóriáját a jellemző áramforrással!',
      pairs: [
        { left: 'III. Üzemi ellátás', right: '10/0,4 kV üzemi és tartalék transzformátor' },
        { left: 'II. Szükségellátás', right: 'Dízelgenerátoros 0,4 kV betáplálás' },
        { left: 'I. Szünetmentes ellátás', right: 'UPS + akkumulátor (elektronikus és kézi bypass)' },
        { left: 'Szinti energiaelosztás', right: 'Talpponti elosztó → szinti alelosztók' }
      ],
      explanation: 'Nagyépületben III. üzemi (trafók), II. szükség (dízelgenerátor), I. szünetmentes (UPS + bypass) ellátás valósul meg.',
      source: 'Betaplalas.pdf, 9–10. oldal'
    },
    {
      id: 't7-3',
      topicId: 7,
      type: 'mc',
      question: 'Melyik betáplálási mód TILOS új létesítésű családi házak csatlakozásánál a Betaplalas.pdf szerint?',
      options: [
        'Földkábeles csatlakozás',
        'Szigetelt szabadvezetékes (ML/-30) csatlakozás',
        'Csupasz szabadvezetékes csatlakozás',
        'Háromfázisú földkábeles bekötés'
      ],
      answer: 2,
      explanation: 'Családi házak új létesítésénél szigetelt szabadvezeték (ML/-30) vagy földkábel alkalmazható; csupasz szabadvezetékes csatlakozás új létesítésnél tilos!',
      source: 'Betaplalas.pdf, 2–5. oldal'
    },
    {
      id: 't7-4',
      topicId: 7,
      type: 'diagram',
      diagramId: 'quiz_diag_symbol_db',
      question: 'Melyik épületvillamossági rajzjelet mutatja a fenti ábra (téglalap átlóval, egyik fele tömör kitöltéssel)?',
      options: ['Fénycső lámpatest', 'Elosztószekrény', 'UTP switch', 'Dugaszolóaljzat'],
      answer: 1,
      explanation: 'Az átlósan kettéosztott, egyik felén tömören sraffozott (SOLID HATCH) téglalap az elosztószekrény (elosztótábla) szabványos alaprajzi rajzjele.',
      source: 'szgterv_vizsgaminta.pdf, 2. oldal; szgterv_gyak_dimensions.pdf, 1. oldal'
    },
    {
      id: 't7-5',
      topicId: 7,
      type: 'mc',
      question: 'Melyik dokumentumtípus mutatja meg egy elosztószekrény vagy RACK szekrény készülékeinek fizikai, elölnézeti elrendezését?',
      options: ['Blokkvázlat', 'Elrendezési / homlokképrajz', 'Helyszínrajz', 'Idősorrend-diagram'],
      answer: 1,
      explanation: 'Az elrendezési / homlokképrajz (vagy 2D/3D szekrényterv) ábrázolja az elosztószekrény vagy RACK készülékeinek tényleges fizikai elhelyezkedését.',
      source: 'szgterv_Rendszerrajz.pdf, 17. oldal; Szekrényterv készítése.pdf, 2. oldal'
    },
    {
      id: 't7-6',
      topicId: 7,
      type: 'mc',
      question: 'Melyik állítás IGAZ a nagyépületi szünetmentes (I. kategóriás, UPS) energiaellátás felépítésére?',
      options: [
        'Soha nem szabad megkerülő (bypass) ágat kiépíteni mellette.',
        'Akkumulátorteleppel, elektronikus (statikus) és kézi bypass ággal is rendelkezik.',
        'Közvetlenül 10 kV-on táplálja a dugaljakat.',
        'Kiváltja a külső villámvédelmet.'
      ],
      answer: 1,
      explanation: 'A nagyépületi UPS rendszer akkumulátortelepet, valamint az üzembiztonság és karbantarthatóság érdekében elektronikus és kézi bypass (megkerülő) ágat is tartalmaz.',
      source: 'Betaplalas.pdf, 9–10. oldal'
    },
    {
      id: 't7-7',
      topicId: 7,
      type: 'mc',
      question: 'Mi a különbség a szerelési rajz és a szerelési vázlat között az elhelyezési dokumentumoknál?',
      options: [
        'A szerelési rajz megmutatja, HOL kell szerelni az elemeket; a szerelési vázlat a köztük lévő ÖSSZEKÖTTETÉSEKET is jelöli.',
        'A szerelési rajz csak papíron létezik, a szerelési vázlat csak DXF-ben.',
        'A kettő teljesen azonos fogalom.',
        'A szerelési vázlat csak 3D-ben rajzolható.'
      ],
      answer: 0,
      explanation: 'A szgterv_Rendszerrajz.pdf 16. oldala szerint a szerelési rajz a beépítési helyet („hol kell szerelni”), a szerelési vázlat az összeköttetéseket ábrázolja.',
      source: 'szgterv_Rendszerrajz.pdf, 16. oldal'
    },
    {
      id: 't7-8',
      topicId: 7,
      type: 'mc',
      question: 'Milyen főbb szakági hálózatokat szokás külön rétegeken (fóliákon) ábrázolni egy épület installációs nyomvonaltervén?',
      options: [
        'Csak az alaprajzot és a bútorokat',
        'Erőátviteli (dugaljak/elosztó), világítási és gyengeáramú (UTP, telefon, antenna) hálózatot',
        'Csak a kismegszakítók jelleggörbéit',
        'Csak a transzformátor olajhűtését'
      ],
      answer: 1,
      explanation: 'Az installációs nyomvonalterveken az alaprajz mellett külön fóliákra kerül az erőátvitel, a világítás és a gyengeáramú (UTP/informatika/telefon) hálózat.',
      source: 'szgterv_lakas.pdf, 27–28. oldal; szgterv_vizsgaminta.pdf, 2. oldal'
    },
    {
      id: 't7-9',
      topicId: 7,
      type: 'mc',
      question: 'Melyik rajztípus mutatja a külső betáplálást, az épület környezetét és a telken belüli kábelnyomvonalat?',
      options: ['Helyszínrajz', 'Áramútterv', 'Sorkapocsterv', 'Logikai vázlat'],
      answer: 0,
      explanation: 'A helyszínrajz (elhelyezési dokumentum) ábrázolja a létesítmény környezetét, az utcai csatlakozást és a külső nyomvonalakat.',
      source: 'szgterv_Rendszerrajz.pdf, 16. oldal'
    },
    {
      id: 't7-10',
      topicId: 7,
      type: 'mc',
      question: 'Milyen gerincvezeték köti össze egy többszintes társasház főelosztóját a szinti mérőszekrényekkel?',
      options: ['Felszálló fővezeték', 'Vezérlő buszkábel', 'Bypass vezeték', 'Törpefeszültségű gerinc'],
      answer: 0,
      explanation: 'Társasházakban a főelosztóból a szinti mérőhelyekhez a felszálló fővezeték szállítja a villamos energiát.',
      source: 'Betaplalas.pdf, 6–8. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 8 — 10 ÚJ KÉRDÉS (Terhelésfelmérés & Világítástechnika)
    // =========================================================================
    {
      id: 't8-1',
      topicId: 8,
      type: 'mc',
      question: 'Hogyan definiálja a tananyag a MÉRTÉKADÓ TELJESÍTMÉNYT (P_m)?',
      options: [
        'Az összes fogyasztó adattáblai teljesítményének számtani összege',
        'Meghatározott területre és időtartamra vonatkoztatott maximális egyidejű 10 vagy 15 perces csúcsidei hatásos teljesítmény',
        'Az éves energiafogyasztás elosztva 8760 órával',
        'A meddő teljesítmény és a látszólagos teljesítmény különbsége'
      ],
      answer: 1,
      explanation: 'A mértékadó teljesítmény (P_m) a maximális egyidejű 10 vagy 15 perces csúcsidei hatásos teljesítmény; a csúcskihasználási óraszám h = W / P_m.',
      source: 'Terhelesfelmeres.pdf, 16. oldal'
    },
    {
      id: 't8-2',
      topicId: 8,
      type: 'mc',
      question: 'Melyik két fő világítástechnikai tervezési módszer képezi a világítástervezés (és a programok) alapját?',
      options: [
        'Gördülő gömb módszer és hálós módszer',
        'Hatásfok módszer és pontmódszer (gépi programokban interflexióval kiegészítve)',
        'Bontó és összerakó módszer',
        'Áramlépcsőzés és kaszkádolás'
      ],
      answer: 1,
      explanation: 'A két leggyakoribb módszer a hatásfok módszer (beltéri átlagos megvilágítás, E = dΦ/dA) és a pontmódszer (távolságtörvény, pontonkénti számítás), amelyet a gépi programok (DiaLUX, Relux) az interflexiós módszerrel egészítenek ki.',
      source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 2–33., 39–43. dia'
    },
    {
      id: 't8-3',
      topicId: 8,
      type: 'diagram',
      diagramId: 'quiz_diag_point_method',
      question: 'A pontmódszer geometriája alapján melyik képlet adja meg a VÍZSZINTES felületi megvilágítást (E_h) a h magasság és a ϑ beesési szög függvényében?',
      options: [
        'E_h = (I_ϑ / h²) · cos ϑ',
        'E_h = (I_ϑ / h²) · cos²ϑ',
        'E_h = (I_ϑ / h²) · cos³ϑ',
        'E_h = (I_ϑ / h²) · cos²ϑ · sin ϑ'
      ],
      answer: 2,
      explanation: 'Mivel r = h / cos ϑ és vízszintes felületen α = ϑ, ezért E_h = (I_ϑ · cos ϑ) / (h / cos ϑ)² = (I_ϑ / h²) · cos³ϑ! (A cos²ϑ a merőleges E_⊥, a cos²ϑ·sin ϑ pedig a függőleges E_v.)',
      source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 20–23. dia'
    },
    {
      id: 't8-4',
      topicId: 8,
      type: 'mc',
      question: 'A hatásfok módszerben hogyan számítható a helyiségtényező (k) az a, b alapméretek és a h_v függesztési magasság alapján?',
      options: [
        'k = (a + b) / (a · b · h_v)',
        'k = (a · b) / [h_v · (a + b)]',
        'k = h_v · (a + b) / (a · b)',
        'k = (a · b · h_v) / (a + b)'
      ],
      answer: 1,
      explanation: 'A helyiségtényező k = (a · b) / [h_v · (a + b)], ahol a és b a helyiség oldalhosszai, h_v a munkasík és a lámpatest közötti magasság.',
      source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 6. dia'
    },
    {
      id: 't8-5',
      topicId: 8,
      type: 'mc',
      question: 'Miért lehet a helyiség-hatásfok (η_R) értéke beltérben akár 1-nél NAGYOBB is?',
      options: [
        'Számítási hiba miatt, fizikailag soha nem lehet nagyobb 1-nél.',
        'A világos falakról, mennyezetről és padlóról történő többszörös reflexiók miatt (E = (Φ/A) · 1/(1−ρ)).',
        'Csak kültéren lehet nagyobb 1-nél.',
        'Mert az avulási tényezővel meg kell szorozni.'
      ],
      answer: 1,
      explanation: 'A többszörös felületi reflexiók miatt a munkasíkra jutó összes fényáram meghaladhatja a lámpatestből kilépő fényáramot (1/(1−ρ) > 1), így η_R > 1 is lehetséges.',
      source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 12. dia'
    },
    {
      id: 't8-6',
      topicId: 8,
      type: 'mc',
      question: 'Mekkora fajlagos teljesítményigényt ad meg a tananyag alapterület alapú becslésnél hivatalok, illetve festőüzemek esetén?',
      options: [
        'Hivatalok: 25 VA/m², festőüzemek: 350 VA/m²',
        'Hivatalok: 350 VA/m², festőüzemek: 25 VA/m²',
        'Hivatalok: 5 VA/m², festőüzemek: 50 VA/m²',
        'Mindkettő 100 VA/m²'
      ],
      answer: 0,
      explanation: 'A Terhelesfelmeres.pdf 11. oldala szerint: épületszellőztetés 23 VA/m², hivatalok 25 VA/m², összeszerelő üzemek 70 VA/m², festőüzemek 350 VA/m².',
      source: 'Terhelesfelmeres.pdf, 11. oldal'
    },
    {
      id: 't8-7',
      topicId: 8,
      type: 'mc',
      question: 'Melyik állítás IGAZ a beltéri világítás karbantartási / avulási tényezőjére (CIE 97:2005)?',
      options: [
        'p = MF = RSMF + LLMF + LMF + LSF',
        'p = 1 / MF, ahol MF = RSMF · LLMF · LMF · LSF',
        'Beltéren nem kell figyelembe venni a fényáram-csökkenést',
        'MF értéke mindig nagyobb 1-nél'
      ],
      answer: 1,
      explanation: 'Az avulási tényező p = E_0 / E_m = 1 / MF (≥ 1), ahol a karbantartási tényező beltéren MF = RSMF · LLMF · LMF · LSF (CIE 97:2005).',
      source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 15. dia'
    },
    {
      id: 't8-8',
      topicId: 8,
      type: 'match',
      question: 'Párosítsa a CIE beltéri világítási módokat a jellemző közelítő világítási hatásfokkal (η_v)!',
      pairs: [
        { left: 'A — Közvetlen világítás', right: 'η_v ≈ 0,5' },
        { left: 'B — Főleg közvetlen világítás', right: 'η_v ≈ 0,4' },
        { left: 'C — Szórt világítás', right: 'η_v ≈ 0,3' },
        { left: 'E — Közvetett világítás', right: 'η_v ≈ 0,1' }
      ],
      explanation: 'A CIE A–E világítási módok jellemző világítási hatásfokai: A (közvetlen) ≈ 0,5; B (főleg közvetlen) ≈ 0,4; C (szórt) ≈ 0,3; D (főleg közvetett) ≈ 0,2; E (közvetett) ≈ 0,1.',
      source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 8., 14. dia'
    },
    {
      id: 't8-9',
      topicId: 8,
      type: 'mc',
      question: 'A közvilágítási szabvány (MSZ EN 13201) szerint mely osztályok (M1–M6) vonatkoznak a gépjárműforgalmi utakra, és hogyan függenek a VWS súlyozási értékek összegétől?',
      options: [
        'M = 6 − VWS (kisebb szám szigorúbb világítási követelményt jelent)',
        'M = 6 + VWS',
        'C1–C6 csak autópályákra vonatkozik, M csak gyalogosokra',
        'Az út-osztály független a forgalomtól és a sebességtől'
      ],
      answer: 0,
      explanation: 'Az MSZ EN 13201 szabványban a gépjárműutak osztálya M1–M6, ahol M = 6 − VWS (a sebesség, forgalom, csomópontsűrűség, környezeti fénysűrűség stb. súlyozásával); konfliktusterületekre a C osztályok vonatkoznak.',
      source: 'vilagtas_12_ea_Tervezesi_alapok_1_handout.pdf, 15., 17–23. dia'
    },
    {
      id: 't8-10',
      topicId: 8,
      type: 'mc',
      question: 'Hogyan változik a társasházak egyidejűségi tényezője 2–4 lakásról 50 vagy több lakásra növekedve?',
      options: [
        '0,40-ről 1,00-re nő',
        '1,00-ről 0,40-re csökken',
        'Mindig állandó 0,80 marad',
        'Lineárisan 0-ra csökken 20 lakásnál'
      ],
      answer: 1,
      explanation: 'A Terhelesfelmeres.pdf 24. oldalának táblázata szerint: 2–4 lakás: 1,00; 5–9: 0,78; 10–14: 0,63; 15–19: 0,53; 20–24: 0,49; 50+ lakás: 0,40.',
      source: 'Terhelesfelmeres.pdf, 24. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 9 — 10 ÚJ KÉRDÉS (Méretezés, ÁÜTV, Szelektivitás, EcoDial)
    // =========================================================================
    {
      id: 't9-1',
      topicId: 9,
      type: 'mc',
      question: 'Mekkora a megengedett leghosszabb lekapcsolási idő 230 V fázisfeszültségű, ≤ 32 A-es végáramkörökben TN és TT rendszerben (MSZ HD 60364-4-41)?',
      options: [
        'TN: 5 s, TT: 1 s',
        'TN: 0,4 s, TT: 0,2 s',
        'TN: 0,2 s, TT: 0,4 s',
        'Mindkettőben 1,0 s'
      ],
      answer: 1,
      explanation: '230 V-os ≤ 32 A végáramkörökben TN rendszerben 0,4 s, TT rendszerben 0,2 s a max. lekapcsolási idő! (>32 A és elosztó áramkörökben: TN 5 s, TT 1 s.)',
      source: 'autv.pdf, 61. oldal'
    },
    {
      id: 't9-2',
      topicId: 9,
      type: 'diagram',
      diagramId: 'quiz_diag_tt',
      question: 'Melyik hálózati földelési rendszert ábrázolja a fenti rajz (földelt trafó csillagpont + külön helyi fogyasztói védőföldelés R_V)?',
      options: ['TN-S', 'TN-C', 'TT', 'IT'],
      answer: 2,
      explanation: 'A táptranszformátor csillagpontja földelt (R_Ü), és a fogyasztó teste független helyi védőföldelésre (R_V) van kötve (nincs fémes PE/PEN visszavezetés a csillagponthoz) — ez a TT rendszer.',
      source: 'autv.pdf, 52., 65., 67. oldal'
    },
    {
      id: 't9-3',
      topicId: 9,
      type: 'diagram',
      diagramId: 'quiz_diag_tncs',
      question: 'Melyik TN hálózati alrendszert mutatja a fenti ábra, és hova kell kötni a bemenő PEN vezetőt az elosztóban?',
      options: [
        'TN-C; a PEN vezetőt az N sínre kell kötni',
        'TN-C-S; a PEN vezetőt mindig a PE sínre kell kötni, és onnan átkötni az N sínre',
        'TN-S; nincs PEN vezető',
        'IT; a PEN vezetőt tilos földelni'
      ],
      answer: 1,
      explanation: 'Az ábrán a PEN vezető szétválik N és PE vezetőre — ez a TN-C-S rendszer. Alapszabály: a bejövő PEN-t mindig a PE kapocsra/sínre kell kötni, onnan átkötni az N sínre!',
      source: 'autv.pdf, 58–59. oldal'
    },
    {
      id: 't9-4',
      topicId: 9,
      type: 'mc',
      question: 'Mekkora a megengedett tartós érintési limitfeszültség (U_L) váltakozó áram (f ≤ 100 Hz) és egyenáram (DC) esetén?',
      options: [
        'AC: 24 V, DC: 50 V',
        'AC: 50 V, DC: 120 V',
        'AC: 120 V, DC: 230 V',
        'AC: 50 V, DC: 50 V'
      ],
      answer: 1,
      explanation: 'Az MSZ HD 60364 / autv.pdf 12. oldala szerint a limitfeszültség váltakozó áramnál (f ≤ 100 Hz) U_L = 50 V, egyenáramnál U_L = 120 V.',
      source: 'autv.pdf, 12. oldal'
    },
    {
      id: 't9-5',
      topicId: 9,
      type: 'mc',
      question: 'Mekkora az α kioldási szorzó 0,4 s lekapcsolási időhöz B, C és D karakterisztikájú kismegszakítóknál TN rendszerben?',
      options: [
        'B: 3, C: 5, D: 10',
        'B: 5, C: 10, D: 20',
        'B: 5, C: 5, D: 5',
        'B: 4, C: 6, D: 7'
      ],
      answer: 1,
      explanation: 't_max = 0,4 s esetén a biztos gyorskioldáshoz B-nél α = 5, C-nél α = 10, D-nél α = 20 (pl. C10 A-nél I_α = 100 A). 5 s-nél mindháromnál α = 5.',
      source: 'autv.pdf, 63. oldal'
    },
    {
      id: 't9-6',
      topicId: 9,
      type: 'mc',
      question: 'Hogyan aránylik egy szimmetrikus háromfázisú vezeték szükséges keresztmetszete az azonos hosszon és megengedett feszültségesés/veszteség mellett számított egyfázisú keresztmetszethez?',
      options: [
        'Kétszerese',
        'Fele (1/2-e)',
        '√3-szorosa',
        'Azonos'
      ],
      answer: 1,
      explanation: 'Egyfázisú vezetéknél oda- és visszavezetőn is esik feszültség / keletkezik veszteség (2l, e\' = e/2, p\' = p/2), míg szimmetrikus 3f rendszernél a nullában nincs áram (e\' = e, p\' = p), így a 3f keresztmetszet az 1f felére adódik.',
      source: 'egyoldalrol_taplalt.pdf, 3., 5., 7–8. oldal'
    },
    {
      id: 't9-7',
      topicId: 9,
      type: 'mc',
      question: 'Mit jelentenek a vezeték melegedési ellenőrzésében (I_m = k1 · k2 · k3 · I_A) szereplő korrekciós tényezők?',
      options: [
        'k1: vezeték hossza, k2: feszültségszint, k3: zárlati áram',
        'k1: környezeti hőmérséklet, k2: közös csőben lévő erek száma, k3: szomszédos csövek/kábelek halmozása',
        'k1: egyidejűség, k2: kihasználás, k3: avulás',
        'k1: réz/alumínium arány, k2: IP védettség, k3: szigetelés színe'
      ],
      answer: 1,
      explanation: 'A telepítési mód (52F/52G/52H) szerinti I_A alapterhelhetőséget k1 (környezeti hőmérséklet), k2 (közös csőben lévő erek száma) és k3 (egymás melletti csövek/kábelek) szorzókkal csökkentjük.',
      source: 'sugaras_szgterv.pdf, 11. oldal; szgterv_lakas.pdf, 15–22. oldal'
    },
    {
      id: 't9-8',
      topicId: 9,
      type: 'mc',
      question: 'Melyik állítás NEM igaz az áram-védőkapcsolóra (ÁVK / FI-relé / RCD)?',
      options: [
        'Alapvédelemben (normál üzemben) csak kiegészítő védelemként alkalmazható (ΔI_n ≤ 30 mA).',
        'Hibavédelemben (pl. TT rendszerben) önállóan is biztosíthatja a táplálás önműködő lekapcsolását (R_A · ΔI_n ≤ 50 V).',
        'Önmagában teljes értékűen helyettesíti az aktív részek alapszigetelését normál üzemben.',
        'Működése beépített teszt-ellenállással időszakosan ellenőrizhető.'
      ],
      answer: 2,
      explanation: 'A c) hamis: normál üzem esetén (alapvédelemben) az ÁVK CSAK kiegészítő védelem, soha nem helyettesíti az alapszigetelést vagy védőburkolatot!',
      source: 'autv.pdf, 38., 42., 44–45., 53., 66. oldal'
    },
    {
      id: 't9-9',
      topicId: 9,
      type: 'diagram',
      diagramId: 'quiz_diag_radial',
      question: 'Sugaras elosztóvezeték méretezésénél hogyan kell összeadni az eltérő cos φ-jű leágazások áramait a fővezeték melegedési és veszteség-ellenőrzéséhez?',
      options: [
        'Egyszerű skaláris összegzéssel: I_0 = I_1 + I_2',
        'Vektorosan (hatásos és meddő komponensekből): I_0 = √[(I_1w + I_2w)² + (I_1q + I_2q)²]',
        'Csak a nagyobbik leágazás áramát kell figyelembe venni',
        'Csak a meddő áramok összegét kell venni'
      ],
      answer: 1,
      explanation: 'Eltérő fázisszögű fogyasztók esetén a valódi áramterheléshez és veszteségszámításhoz az áramokat vektorosan kell összegezni a hatásos (I_w) és meddő (I_q) komponensek alapján.',
      source: 'sugaras_szgterv.pdf, 10., 14. oldal'
    },
    {
      id: 't9-10',
      topicId: 9,
      type: 'mc',
      question: 'Mit jelent a KASZKÁDOLÁS (back-up védelem) a védelmi készülékek összehangolásánál (pl. EcoDial)?',
      options: [
        'Több kismegszakító párhuzamos kötését a nagyobb névleges áramért',
        'A felső áramkorlátozó megszakító korlátozó hatásának kihasználását, így alatta kisebb megszakítóképességű készülék is beépíthető',
        'Az ÁVK-k elhagyását TN rendszerben',
        'A kábelek keresztmetszetének felére csökkentését'
      ],
      answer: 1,
      explanation: 'Kaszkádolásnál a betáplálás felőli áramkorlátozó megszakító lekorlátozza a zárlati áramot, lehetővé téve kisebb megszakítóképességű alsó megszakítók alkalmazását.',
      source: 'Ecodialhoz.pdf, 12–16. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 10 — 10 ÚJ KÉRDÉS (Fázisjavítás, Felharmonikusok, EM számítások)
    // =========================================================================
    {
      id: 't10-1',
      topicId: 10,
      type: 'mc',
      question: 'Állandó hatásos teljesítmény (P = áll.) mellett melyik képlettel számítható a φ1-ről φ2 fázisszögre történő fázisjavításhoz szükséges kondenzátor meddőteljesítménye (Q_C)?',
      options: [
        'Q_C = P · (cos φ1 − cos φ2)',
        'Q_C = P · (tg φ1 − tg φ2)',
        'Q_C = P · (sin φ1 + sin φ2)',
        'Q_C = P / (tg φ1 − tg φ2)'
      ],
      answer: 1,
      explanation: 'P = állandó esetén Q1 = P·tg φ1 és Q2 = P·tg φ2, ezért a szükséges kompenzáló meddőteljesítmény Q_C = P · (tg φ1 − tg φ2).',
      source: 'fazisjav.pdf, 13. oldal'
    },
    {
      id: 't10-2',
      topicId: 10,
      type: 'mc',
      question: 'Egyedi fázisjavításnál egy villamos motor mellé legfeljebb mekkora kompenzáló meddőteljesítményt szabad közvetlenül kapcsolni az öngerjedés elkerülésére?',
      options: [
        'A motor névleges látszólagos teljesítményének 100%-át',
        'A motor üresjárási meddőteljesítményének legfeljebb 90%-át',
        'A motor indulási meddőjének 150%-át',
        'Bármekkorát, öngerjedés nem léphet fel'
      ],
      answer: 1,
      explanation: 'Kikapcsoláskor a forgó motor és a túl nagy kondenzátor rezonanciába/öngerjedésbe kerülhet veszélyes túlfeszültséget keltve, ezért legfeljebb a motor üresjárási meddőteljesítményének 90%-áig szabad egyedileg kompenzálni.',
      source: 'fazisjav.pdf, 15. oldal'
    },
    {
      id: 't10-3',
      topicId: 10,
      type: 'mc',
      question: 'Miért okozhatnak komoly túlterhelést a 3. (és 3-mal osztható) felharmonikus áramok egy szimmetrikus háromfázisú hálózat nullavezetőjében?',
      options: [
        'Mert a 3. harmonikusok kioltják egymást a fázisvezetőkben.',
        'Mert a 3. és 3-mal osztható harmonikusok a három fázisban azonos fázisban vannak, így a nullavezetőben összeadódnak (I_N = 3 · I_3.harm).',
        'Mert a nullavezető ellenállása 150 Hz-en végtelen.',
        'Mert csak egyfázisú fogyasztóknál nincs 3. harmonikus.'
      ],
      answer: 1,
      explanation: 'A 120°-os eltolás 3×-osa 360° = 0°, így a 3., 9., 15. harmonikusok mindhárom fázisban azonos fázisúak (zérus sorrendűek) és a nullavezetőben algebrailag összeadódnak!',
      source: 'Felharm.pdf, 4., 13–14. oldal'
    },
    {
      id: 't10-4',
      topicId: 10,
      type: 'mc',
      question: 'Mi a felharmonikus-terhelt kábelek/vezetékek méretezésének gyakorlati ökölszabálya a Felharm.pdf szerint?',
      options: [
        'Változatlan fázisvezető, fele nullavezető-keresztmetszet',
        '+50% fázisvezető-keresztmetszet és 2× nullavezető-keresztmetszet',
        '2× fázisvezető-keresztmetszet, nullavezető elhagyása',
        '+10% fázis- és +10% nullavezető'
      ],
      answer: 1,
      explanation: 'Erős nemlineáris/felharmonikus terhelésnél a gyakorlati ökölszabály: +50% fázisvezető- és 2× nullavezető-keresztmetszet.',
      source: 'Felharm.pdf, 10. oldal'
    },
    {
      id: 't10-5',
      topicId: 10,
      type: 'mc',
      question: 'Miért veszélyeztetik kiemelten a felharmonikusok a fázisjavító kondenzátorokat?',
      options: [
        'Mert a kondenzátor reaktanciája X_C = 1/(ωC) magasabb frekvencián csökken, így nagy felharmonikus áram folyik rajta és túlmelegszik.',
        'Mert X_C magasabb frekvencián növekszik és elszakad a kör.',
        'Mert a kondenzátor egyenirányítja a felharmonikusokat.',
        'A kondenzátorok érzéketlenek a felharmonikusokra.'
      ],
      answer: 0,
      explanation: 'Mivel X_C = 1/(2πfC), magasabb harmonikus frekvenciákon a kondenzátor impedanciája csökken, ami jelentős többletáramot, melegedést (és akár soros/párhuzamos rezonanciát) okoz.',
      source: 'Felharm.pdf, 4. oldal'
    },
    {
      id: 't10-6',
      topicId: 10,
      type: 'mc',
      question: 'Melyik állítás IGAZ a teljesítménytényező (PF) és a cos φ viszonyára nemlineáris fogyasztóknál?',
      options: [
        'PF = cos φ minden jelalak esetén',
        'PF = P / S, és csak tiszta szinuszos jel esetén egyenlő cos φ-vel; nem szinuszosnál megjelenik a torzítási teljesítmény D = √(S² − P² − Q²)',
        'PF mindig nagyobb 1-nél',
        'A THD értéke szinuszos jelnél 100%'
      ],
      answer: 1,
      explanation: 'A PF = P/S csak tiszta szinuszos feszültség és áram esetén egyenlő cos φ-vel; felharmonikusoknál S² = P² + Q² + D².',
      source: 'Felharm.pdf, 8–9. oldal'
    },
    {
      id: 't10-7',
      topicId: 10,
      type: 'mc',
      question: 'Mi volt a tanulsága a tananyagban elemzett „csodakütyü” (konnektorba dugható 5,6 μF-os kondenzátor) kísérletnek?',
      options: [
        'Felére csökkenti a háztartás hatásos villanyszámláját.',
        'Nagy induktív terhelésnél csökkenti a felvett áramot (de a hatásos fogyasztást nem!), kis terhelésnél viszont túlkompenzál és növeli az áramot/veszteséget.',
        'Teljesen megszünteti a 3. harmonikusokat.',
        'Megvédi a házat a közvetlen villámcsapástól.'
      ],
      answer: 1,
      explanation: 'A háztartási fogyasztásmérő a hatásos (wattos) energiát méri, amelyet a kondenzátor nem csökkent; kis terhelésnél ráadásul a fix kondenzátor meddőárama feleslegesen növeli az eredő áramot és a veszteséget.',
      source: 'fazisjav.pdf, 2–4., 9. oldal'
    },
    {
      id: 't10-8',
      topicId: 10,
      type: 'match',
      question: 'Párosítsa a villámcsapáskori elektromágneses zavar-csatolási módokat a hozzájuk tartozó képlettel!',
      pairs: [
        { left: 'Vezetéses (galvanikus) csatolás', right: 'u = i · R_F' },
        { left: 'Induktív (mágneses) csatolás', right: 'u = M · (di_v / dt)' },
        { left: 'Kapacitív (villamos) csatolás', right: 'u = (C_v / C_F) · u_v' },
        { left: 'Félgömb földelő ellenállása', right: 'R_F = ρ / (2πr)' }
      ],
      explanation: 'A villved2.pdf 28., 41–45. oldalai a földelő ellenállását (R_F = ρ/(2πr)) és a három zavar-csatolási képletet így adja meg.',
      source: 'villved2.pdf, 28., 41–45. oldal'
    },
    {
      id: 't10-9',
      topicId: 10,
      type: 'mc',
      question: 'Melyik állítás NEM igaz a KÖZPONTI fázisjavításra?',
      options: [
        'A főelosztó gyűjtősínjére csatlakozik, általában automatikus fokozatkapcsolással.',
        'Kisebb beépített összkapacitást igényel, mint az egyedi kompenzálás.',
        'Teljes mértékben mentesíti a belső elosztóhálózatot a meddőáramoktól.',
        'Jól biztosítja az áramszolgáltatói tarifális cos φ követelményt.'
      ],
      answer: 2,
      explanation: 'A c) hamis: a központi fázisjavítás a közcélú hálózat és a transzformátor felé kompenzál, de a belső kábeleket és alelosztókat NEM mentesíti a meddőáramtól!',
      source: 'fazisjav.pdf, 16–17. oldal'
    },
    {
      id: 't10-10',
      topicId: 10,
      type: 'mc',
      question: 'Melyik összefüggés adja meg a teljes harmonikus torzítást (THD_y)?',
      options: [
        'THD_y = y_1 / y_rms',
        'THD_y = √(y_2² + y_3² + …) / y_1 = √[(y_rms / y_1)² − 1]',
        'THD_y = (y_2 + y_3) · y_1',
        'THD_y = y_csúcs / y_rms'
      ],
      answer: 1,
      explanation: 'A teljes harmonikus torzítás a felharmonikusok négyzetes összegének gyöke elosztva az alapharmonikus (y_1) értékével: THD_y = √(y_2² + y_3² + …) / y_1.',
      source: 'Felharm.pdf, 9. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 11 — 10 ÚJ KÉRDÉS (Túlfeszültség- és zavarvédelem)
    // =========================================================================
    {
      id: 't11-1',
      topicId: 11,
      type: 'order',
      question: 'Állítsa helyes sorrendbe a koordinált 3 lépcsős túlfeszültség-védelem elemeit a betáplálástól (LPZ 0/1) a védendő készülék felé!',
      items: ['Szikraköz (villámáram-levezető)', 'Varisztor (túlfeszültség-korlátozó)', 'Szuppresszor dióda (finomvédelem)'],
      explanation: 'Betáplálástól a készülék felé: T1 Szikraköz (LPZ 0→1) → T2 Varisztor (LPZ 1→2) → T3 Szuppresszor dióda (LPZ 2→készülék).',
      source: 'villved2.pdf, 52–60., 101–104. oldal'
    },
    {
      id: 't11-2',
      topicId: 11,
      type: 'mc',
      question: 'Miért van szükség leválasztó impedanciára (tekercs L vagy megfelelő vezetékhossz) az 1. és a 2. túlfeszültség-védelmi fokozat közé?',
      options: [
        'Hogy az impulzuskor a varisztor/dióda árama feszültségesést hozzon létre rajta, megemelve a szikraköz feszültségét annak átütéséig.',
        'Hogy csökkentse az 50 Hz-es üzemi feszültséget 12 V-ra.',
        'Hogy megakadályozza a szikraköz átütését.',
        'Csak mechanikai rögzítési okból.'
      ],
      answer: 0,
      explanation: 'A leválasztó impedancián a gyorsabban meginduló varisztor árama L·(di/dt) feszültségesést okoz, ami begyújtja a szikraközt; ezután a szikraköz veszi át a fő villámáramot.',
      source: 'villved2.pdf, 55–65., 101. oldal'
    },
    {
      id: 't11-3',
      topicId: 11,
      type: 'mc',
      question: 'Mi történik, ha a szikraköz (T1) és a varisztor (T2) közötti távolság (leválasztó impedancia) TÚL KICSI (és nem kombinált készülékről van szó)?',
      options: [
        'A védelem gyorsabban és biztonságosabban működik.',
        'A szikraköz nem üt át időben, ezért a varisztor megkapja a nagy energiájú villámáramot és tönkremegy.',
        'A szuppresszor dióda veszi át a teljes 200 kA-es villámáramot hiba nélkül.',
        'Az ÁVK megakadályozza a túlfeszültség bejutását.'
      ],
      answer: 1,
      explanation: 'Túl kis távolság/impedancia esetén nem épül fel elég feszültség a szikraköz kapcsain az átütéshez, így a jóval kisebb energiabírású varisztor túlterhelődik és megsemmisül.',
      source: 'villved2.pdf, 63–65. oldal'
    },
    {
      id: 't11-4',
      topicId: 11,
      type: 'diagram',
      diagramId: 'quiz_diag_spd_spark',
      question: 'Milyen szabványos vizsgálati áramhullámmal tesztelik az ábrán pirossal kiemelt 1. fokozatú (T1) túlfeszültség-védelmi elemet?',
      options: ['8/20 μs', '10/350 μs', '1,2/50 μs (csak feszültség)', '50 Hz szinusz'],
      answer: 1,
      explanation: 'Az 1. fokozatú villámáram-levezetőt (T1, szikraköz) a nagy energiájú, közvetlen villámcsapást modellező 10/350 μs áramhullámmal vizsgálják; a T2 varisztort 8/20 μs hullámmal.',
      source: 'villved2.pdf, 101–103. oldal'
    },
    {
      id: 't11-5',
      topicId: 11,
      type: 'match',
      question: 'Párosítsa a 3 lépcsős túlfeszültség-védelem fokozatait a jellemző tulajdonságaikkal!',
      pairs: [
        { left: '1. fokozat — Szikraköz (T1)', right: 'LPZ 0→1; 10/350 μs; legnagyobb áram, ~1000 V szint' },
        { left: '2. fokozat — Varisztor (T2)', right: 'LPZ 1→2; 8/20 μs; ~300–500 V korlátozás' },
        { left: '3. fokozat — Szuppresszor dióda (T3)', right: 'LPZ 2→készülék; leggyorsabb, ~100–150 V szint' },
        { left: 'Kombinált készülék (pl. DEHNventil)', right: 'Összehangolt T1+T2(+T3) egy egységben' }
      ],
      explanation: 'T1 szikraköz (10/350 μs, legnagyobb áram), T2 varisztor (8/20 μs, közepes), T3 dióda (finom, leggyorsabb), kombinált készülék (összehangolt védelem).',
      source: 'villved2.pdf, 55–66., 101–104. oldal'
    },
    {
      id: 't11-6',
      topicId: 11,
      type: 'mc',
      question: 'Melyik négy elem alkotja a belső (szekunder) villámvédelem / LEMP elleni védelem pilléreit?',
      options: [
        'Felfogórúd, levezető, rúdföldelő, védőszög',
        'Földelés és EPH, mágneses árnyékolás, nyomvonalvezetés (hurkok minimalizálása), koordinált SPD',
        'Kismegszakító, ÁVK, fázisjavító kondenzátor, PLC',
        'Hatásfok módszer, pontmódszer, interflexió, avulás'
      ],
      answer: 1,
      explanation: 'A szekunder (LEMP elleni) védelem négy pillére: földelés és EPH, mágneses/térbeli árnyékolás, megfelelő nyomvonalvezetés és koordinált túlfeszültség-védelem (SPD).',
      source: 'Villved1-62305_risk.pdf, 22. oldal; villved2.pdf, 49., 80–82. oldal'
    },
    {
      id: 't11-7',
      topicId: 11,
      type: 'mc',
      question: 'Mit nevezünk „Faraday-lyuknak” a mágneses árnyékolás és zavarvédelem témakörében?',
      options: [
        'A földelőrúd körüli üreget a talajban',
        'Amikor egy be nem kötött, árnyékolatlan vezeték áttöri az árnyékoló burkolatot, bevezetve a külső elektromágneses zavart',
        'A szikraköz elektródái közötti légrést',
        'A tetőn lévő villámvédelmi háló rácsméretét'
      ],
      answer: 1,
      explanation: 'A Faraday-kalitkán áthatoló, a határon EPH-ba / SPD-n át be nem kötött vezetékek („Faraday-lyuk”) antennaként beviszik a külső zavarokat a védett térbe.',
      source: 'villved2.pdf, 49. oldal'
    },
    {
      id: 't11-8',
      topicId: 11,
      type: 'mc',
      question: 'TT rendszerben milyen speciális megoldást alkalmaznak az N és PE vezetők közé a túlfeszültség-levezető bekötésénél?',
      options: [
        'Közvetlenül össze kell kötni az N és PE vezetőt fémes híddal.',
        'Összegző szikraközt helyeznek az N és PE közé (3+1 kapcsolás).',
        'TT rendszerben tilos SPD-t használni.',
        'Csak szuppresszor diódát kötnek N és PE közé.'
      ],
      answer: 1,
      explanation: 'TT rendszerben a fázisok és N közötti korlátozók után az N és PE közé egy összegző szikraközt kötnek (3+1 kapcsolás), így üzemi szivárgóáram nem folyik a PE felé, de túlfeszültségkor levezet.',
      source: 'villved2.pdf, 77–78. oldal'
    },
    {
      id: 't11-9',
      topicId: 11,
      type: 'mc',
      question: 'Melyik EPH összekötő hálózati topológia nyújt jobb védelmet nagyfrekvenciás (LEMP) zavarok ellen?',
      options: [
        'Kizárólag a hosszú, nyitott lánc',
        'A hurkolt / hálós (M / M_M) EPH rendszer (alacsony nagyfrekvenciás impedancia)',
        'A földeletlen, különálló fémtestek',
        'Az EPH topológiája nem befolyásolja a zavarvédelmet'
      ],
      answer: 1,
      explanation: 'A sugaras (S / S_S, ERP csillagponttal) rendszer az alacsony frekvenciás földhurkokat kerüli el, míg a hurkolt/hálós (M / M_M) EPH több párhuzamos áramúttal csökkenti a nagyfrekvenciás impedanciát.',
      source: 'villved2.pdf, 93. oldal'
    },
    {
      id: 't11-10',
      topicId: 11,
      type: 'mc',
      question: 'Melyik állítás NEM igaz a villámvédelmi zónák (LPZ) kialakítására?',
      options: [
        'LPZ 0A közvetlen villámcsapásnak és teljes elektromágneses térnek kitett zóna.',
        'LPZ 0B közvetlen villámcsapástól külső LPS-sel védett, de a teljes LEMP mágneses térnek kitett zóna.',
        'LPZ 1 az épület belseje, ahol nincs közvetlen becsapás és az EM tér árnyékolással csillapított.',
        'LPZ 2-ben nagyobb a villámáram, mint LPZ 0A-ban.'
      ],
      answer: 3,
      explanation: 'A d) hamis: a zónaszám növekedésével (0A → 0B → 1 → 2) a villámáram és az elektromágneses tér lépcsőzetesen CSÖKKEN.',
      source: 'Villved1-62305_risk.pdf, 24–25. oldal; villved2.pdf, 47–48. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 12 — 10 ÚJ KÉRDÉS (Villámvédelmi tervezőprogramok, 62305, 274)
    // =========================================================================
    {
      id: 't12-1',
      topicId: 12,
      type: 'diagram',
      diagramId: 'quiz_diag_rolling_sphere',
      question: 'Melyik külső villámvédelmi geometriai szerkesztési módszert mutatja a fenti ábra, és mekkora r sugarak tartoznak hozzá az MSZ EN 62305 LPL I–IV szintjein?',
      options: [
        'Védőszög módszer; r = 10 / 20 / 30 / 40 m',
        'Gördülő gömb módszer; r = 20 / 30 / 45 / 60 m',
        'Hálós módszer; r = 5 / 10 / 15 / 20 m',
        'Beírt körlapos módszer; r = 15 / 20 / 25 / 30 m'
      ],
      answer: 1,
      explanation: 'Az ábra a gördülő gömb módszert ábrázolja; az MSZ EN 62305 szabványban a gömbsugár: LPL I = 20 m, LPL II = 30 m, LPL III = 45 m, LPL IV = 60 m.',
      source: 'villved2.pdf, 17–19., 105. oldal; Villved1-62305_risk.pdf, 23. oldal'
    },
    {
      id: 't12-2',
      topicId: 12,
      type: 'mc',
      question: 'Melyik geometriai szerkesztési módszer létezik CSAK az MSZ EN 62305 szabványban (és nem a régi MSZ 274-ben)?',
      options: [
        'Védőszög módszer',
        'Gördülő gömb módszer',
        'Felfogóháló rácsméretének megadása (hálós módszer)',
        'Beírt körlapos módszer'
      ],
      answer: 2,
      explanation: 'A védőszög és a gördülő gömb mindkét szabványban szerepel; a hálós módszer csak az MSZ EN 62305-ben, míg a (beírt) körlapos módszer csak a régi MSZ 274-ben létezik.',
      source: 'villved2.pdf, 12–20. oldal'
    },
    {
      id: 't12-3',
      topicId: 12,
      type: 'match',
      question: 'Párosítsa az MSZ EN 62305 LPL I–IV szinteket a felfogóháló rácsméretével (w_m)!',
      pairs: [
        { left: 'LPL I', right: '5 × 5 m' },
        { left: 'LPL II', right: '10 × 10 m' },
        { left: 'LPL III', right: '15 × 15 m' },
        { left: 'LPL IV', right: '20 × 20 m' }
      ],
      explanation: 'Az MSZ EN 62305 felfogóháló rácsméretei: LPL I: 5×5 m, II: 10×10 m, III: 15×15 m, IV: 20×20 m.',
      source: 'villved2.pdf, 18., 105. oldal'
    },
    {
      id: 't12-4',
      topicId: 12,
      type: 'mc',
      question: 'Mekkora az elviselhető kockázat (R_T) emberi élet elvesztése (R1 / L1), illetve közszolgáltatás / kulturális örökség (R2, R3) esetén az MSZ EN 62305-2 szerint?',
      options: [
        'R1: 10⁻³ 1/év; R2, R3: 10⁻⁵ 1/év',
        'R1: 10⁻⁵ 1/év; R2, R3: 10⁻³ 1/év',
        'Mindháromnál 10⁻² 1/év',
        'Mindháromnál 10⁻⁶ 1/év'
      ],
      answer: 1,
      explanation: 'Az elviselhető kockázat emberi életre (R1) a legszigorúbb: R_T = 10⁻⁵ 1/év; közszolgáltatásra (R2) és kulturális örökségre (R3): R_T = 10⁻³ 1/év.',
      source: 'Villved1-62305_risk.pdf, 18., 46. oldal'
    },
    {
      id: 't12-5',
      topicId: 12,
      type: 'match',
      question: 'Párosítsa az MSZ EN 62305 négy részét a témakörével!',
      pairs: [
        { left: 'MSZ EN 62305-1', right: 'Általános elvek' },
        { left: 'MSZ EN 62305-2', right: 'Kockázatelemzés' },
        { left: 'MSZ EN 62305-3', right: 'Létesítmények fizikai károsodása és életveszély' },
        { left: 'MSZ EN 62305-4', right: 'Villamos és elektronikus rendszerek létesítményekben' }
      ],
      explanation: 'A négy rész sorrendben: 1. Általános elvek, 2. Kockázatelemzés, 3. Fizikai károsodás és életveszély, 4. Villamos és elektronikus rendszerek.',
      source: 'Villved1-62305_risk.pdf, 2. oldal'
    },
    {
      id: 't12-6',
      topicId: 12,
      type: 'match',
      question: 'Párosítsa a villámvédelmi kockázatelemzés kárforrásait (S1–S4)!',
      pairs: [
        { left: 'S1', right: 'Villámcsapás magába az építménybe' },
        { left: 'S2', right: 'Villámcsapás az építmény környezetébe' },
        { left: 'S3', right: 'Villámcsapás a csatlakozó szolgáltatásba (kábel/cső)' },
        { left: 'S4', right: 'Villámcsapás a csatlakozó szolgáltatás környezetébe' }
      ],
      explanation: 'S1: építménybe, S2: építmény közelébe, S3: csatlakozó vezetékbe/szolgáltatásba, S4: szolgáltatás környezetébe.',
      source: 'Villved1-62305_risk.pdf, 11. oldal'
    },
    {
      id: 't12-7',
      topicId: 12,
      type: 'mc',
      question: 'Mekkora a maximális első csúcsáram (10/350 μs) LPL I, LPL II és LPL III–IV villámvédelmi szinteken?',
      options: [
        'I: 100 kA, II: 150 kA, III–IV: 200 kA',
        'I: 200 kA, II: 150 kA, III–IV: 100 kA',
        'I: 50 kA, II: 30 kA, III–IV: 10 kA',
        'Mindegyik szinten 200 kA'
      ],
      answer: 1,
      explanation: 'Az LPL I a legszigorúbb szint: max. csúcsáram 200 kA (min. 3 kA); LPL II: 150 kA (min. 5 kA); LPL III–IV: 100 kA (min. 10 ill. 16 kA).',
      source: 'Villved1-62305_risk.pdf, 23., 26. oldal; villved2.pdf, 105. oldal'
    },
    {
      id: 't12-8',
      topicId: 12,
      type: 'order',
      question: 'Állítsa NÖVEKVŐ sorrendbe az MSZ EN 62305-2 környezeti elhelyezkedési tényezőjét (C_d) az épület elhelyezkedése szerint (legkisebb → legnagyobb kockázat)!',
      items: [
        'Magasabb épületekkel / fákkal körülvéve',
        'Azonos magasságú objektumokkal körülvéve',
        'Magában álló épület sík terepen',
        'Magában álló épület hegytetőn / dombtetőn'
      ],
      explanation: 'Minél kiemeltebb az épület a környezetéből, annál nagyobb a C_d tényező (0,25 → 0,5 → 1 → 2) és az éves becsapási gyakoriság (N_D).',
      source: 'Villved1-62305_risk.pdf, 43. oldal'
    },
    {
      id: 't12-9',
      topicId: 12,
      type: 'mc',
      question: 'Melyik három kárfajtát (D1–D3) különbözteti meg az MSZ EN 62305-2 kockázatelemzés?',
      options: [
        'D1: élőlények sérülése, D2: fizikai kár (tűz/robbanás), D3: belső rendszerek meghibásodása (LEMP)',
        'D1: földelés, D2: levezető, D3: felfogó',
        'D1: szikraköz, D2: varisztor, D3: dióda',
        'D1: szélkár, D2: jégkár, D3: vízkár'
      ],
      answer: 0,
      explanation: 'D1 = élőlények sérülése érintési/lépésfeszültség miatt, D2 = fizikai kár (tűz, robbanás, mechanikai/vegyi), D3 = belső villamos/elektronikus rendszerek meghibásodása.',
      source: 'Villved1-62305_risk.pdf, 12. oldal'
    },
    {
      id: 't12-10',
      topicId: 12,
      type: 'mc',
      question: 'Mekkora a levezetők jellemző távolsága az MSZ EN 62305-3 szabványban LPS I, II, III és IV osztály esetén?',
      options: [
        'I: 5 m, II: 10 m, III: 15 m, IV: 20 m',
        'I: 10 m, II: 10 m, III: 15 m, IV: 20 m',
        'I: 20 m, II: 30 m, III: 45 m, IV: 60 m',
        'Minden osztályban 25 m'
      ],
      answer: 1,
      explanation: 'A villved2.pdf 23. oldala szerint a levezetők jellemző távolsága: LPS I: 10 m, LPS II: 10 m, LPS III: 15 m, LPS IV: 20 m.',
      source: 'villved2.pdf, 23. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 13 — 10 ÚJ KÉRDÉS (Adatcsere, DXF, AutoCAD ↔ WS-CAD)
    // =========================================================================
    {
      id: 't13-1',
      topicId: 13,
      type: 'mc',
      question: 'Melyik DXF szekció szükséges és elégséges ÖNMAGÁBAN is a grafikus objektumok megjelenítéséhez?',
      options: ['HEADER', 'TABLES', 'BLOCKS', 'ENTITIES'],
      answer: 3,
      explanation: 'A dxf_alapok.pdf 5. oldala kiemeli, hogy a négy szekció közül az ENTITIES (megjelenítendő objektumok) önmagában is szükséges és elégséges!',
      source: 'dxf_alapok.pdf, 5. oldal'
    },
    {
      id: 't13-2',
      topicId: 13,
      type: 'match',
      question: 'Párosítsa a DXF formátum legfontosabb csoportkódjait a jelentésükkel!',
      pairs: [
        { left: 'Kód 0', right: 'Szekció vagy entitás típusa (pl. LINE, CIRCLE, SECTION)' },
        { left: 'Kód 8', right: 'Fólia (layer) neve (kötelező!)' },
        { left: 'Kód 62', right: 'Színkód (1=piros, 2=sárga, 3=zöld, 4=világoskék)' },
        { left: 'Kód 10, 20, 30', right: 'Kezdőpont vagy középpont (X, Y, Z) koordinátái' }
      ],
      explanation: 'DXF alapkódok: 0 = típus, 8 = fólia neve, 62 = színkód, 10/20/30 = első pont / középpont X,Y,Z (40 = sugár, 50/51 = ív szögei).',
      source: 'dxf_alapok.pdf, 6–11. oldal'
    },
    {
      id: 't13-3',
      topicId: 13,
      type: 'mc',
      question: 'Mi a DXF (Drawing Exchange Format) szöveges (ASCII) jellegének fő előnye és fő hátránya?',
      options: [
        'Előnye a kis fájlméret; hátránya, hogy bináris és nem olvasható.',
        'Előnye, hogy közvetlenül megtekinthető, szerkeszthető és programból generálható; hátránya a nagy viszonylagos fájlméret.',
        'Előnye, hogy csak AutoCAD tudja megnyitni; hátránya, hogy nem tárol fóliákat.',
        'Előnye, hogy tömörített JPEG képekből áll.'
      ],
      answer: 1,
      explanation: 'A DXF egyszerű ASCII szövegfájl (kód–érték sorpárokkal): könnyen olvasható/generálható, de viszonylag nagy a fájlmérete.',
      source: 'dxf_alapok.pdf, 3–4. oldal'
    },
    {
      id: 't13-4',
      topicId: 13,
      type: 'mc',
      question: 'Mit célszerű tenni az AutoCAD rajz blokkjaival DXF exportálás előtt, ha a fogadó program nem kezeli megfelelően a BLOCKS szekciót?',
      options: [
        'Törölni kell a teljes rajzot.',
        'Fel kell robbantani a blokkokat az EXPLODE paranccsal, így az INSERT helyett közvetlen entitások kerülnek a DXF-be.',
        'Át kell nevezni a fájl kiterjesztését .txt-re.',
        'Be kell kapcsolni a 3D_ORBIT nézetet.'
      ],
      answer: 1,
      explanation: 'Egyes CAD/számító programok kérik a blokkok felrobbantását (EXPLODE), ekkor az INSERT hivatkozás helyére a tényleges elemi entitások íródnak be az ENTITIES szekcióba.',
      source: 'dxf_alapok.pdf, 13. oldal'
    },
    {
      id: 't13-5',
      topicId: 13,
      type: 'mc',
      question: 'Hogyan védi meg a WS-CAD az importált AutoCAD építészeti alaprajzot a véletlen elmozdítástól vagy módosítástól szerkesztés közben?',
      options: [
        'Az alaprajz háttérfóliára kerül, amely a nézet eszköztáron a „Háttérfólia letiltása/engedélyezése” gombbal zárolható.',
        'Az importált alaprajzot PDF-fé alakítja és kinyomtatja.',
        'A WS-CAD egyáltalán nem tud AutoCAD alaprajzot betölteni.',
        'Minden falat töröl importálás után.'
      ],
      answer: 0,
      explanation: 'A WS-CAD Installációs terv (EI) moduljában az AutoCAD-ből betöltött alaprajz háttérfólián jelenik meg, amelyet a nézet eszköztáron le lehet tiltani (zárolni), miközben a villamos szerelvényeket fölé rajzoljuk.',
      source: 'installacios_terv.pdf, 2. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 9. oldal'
    },
    {
      id: 't13-6',
      topicId: 13,
      type: 'mc',
      question: 'Miért fontos az AutoCAD gyakorlati vizsgán a blokkok (pl. Halozati_dugalj, Lampa) rajzelemeit a „0” rétegen és ByLayer beállítással definiálni?',
      options: [
        'Mert más rétegen a BLOCK parancs hibát dob.',
        'Mert így beillesztéskor a blokk átveszi a célfólia színét/vonaltípusát, és a célfólia kikapcsolásakor a teljes blokk eltűnik!',
        'Mert a 0 réteg mindig piros színű.',
        'Mert a ByLayer beállítás kikapcsolja az attribútumokat.'
      ],
      answer: 1,
      explanation: 'A „0” rétegen, ByLayer tulajdonsággal definiált blokk beillesztéskor örökli az aktuális célfólia tulajdonságait, és a célfólia kikapcsolásakor valóban eltűnik (nem marad látható a régi réteg miatt).',
      source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. oldal'
    },
    {
      id: 't13-7',
      topicId: 13,
      type: 'mc',
      question: 'AutoCAD-ben mi a különbség a fólia OFF (kikapcsolás), FREEZE (fagyasztás) és LOCK (zárolás) állapota között?',
      options: [
        'Mindhárom teljesen azonos működésű.',
        'OFF: nem látszik, de parancsok (REGEN) hatnak rá; FREEZE: nem látszik és REGEN sem hat rá; LOCK: látszik, de nem módosítható.',
        'LOCK: eltűnik a képernyőről; OFF: látszik, de nem módosítható.',
        'FREEZE véglegesen törli a fólián lévő objektumokat.'
      ],
      answer: 1,
      explanation: 'OFF elrejti az elemeket (de a REGEN számol velük), FREEZE elrejti és figyelmen kívül hagyja őket regeneráláskor is, LOCK láthatóvá teszi, de véd a módosítástól/mozgatástól.',
      source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. oldal'
    },
    {
      id: 't13-8',
      topicId: 13,
      type: 'mc',
      question: 'Melyik AutoCAD paranccsal módosítható utólag egy már beillesztett attribútumos blokk (vagy ISO A4 feliratmező) szövege?',
      options: ['EXPLODE', 'ATTEDIT', 'DIMLINEAR', 'HATCH'],
      answer: 1,
      explanation: 'Az attribútumok létrehozása az ATTDEF paranccsal, utólagos szerkesztésük pedig az ATTEDIT paranccsal történik (az ISO A4 sablon feliratmezőjét is ATTEDIT-tel töltjük ki).',
      source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. oldal; szgterv_gyakorlat_isoa4.pdf, 1. oldal'
    },
    {
      id: 't13-9',
      topicId: 13,
      type: 'mc',
      question: 'Melyik DXF csoportkód és érték jelzi egy DXF fájl legvégét?',
      options: ['0 / ENDSEC', '0 / EOF', '999 / STOP', '8 / 0'],
      answer: 1,
      explanation: 'Minden szekciót a 0 / ENDSEC zár le, magának a teljes DXF fájlnak a végét pedig a 0 / EOF (End Of File) sorpár jelzi.',
      source: 'dxf_alapok.pdf, 5–6. oldal'
    },
    {
      id: 't13-10',
      topicId: 13,
      type: 'mc',
      question: 'Mit jelent AutoCAD-ben a DXF 62-es csoportkód 1, 2, 3 és 4 értéke?',
      options: [
        '1=kék, 2=fehér, 3=fekete, 4=barna',
        '1=piros, 2=sárga, 3=zöld, 4=világoskék',
        'Vonalvastagságokat mm-ben',
        'A koordináta-rendszer tengelyeit'
      ],
      answer: 1,
      explanation: 'A DXF 62-es színkód alapértékei: 1 = piros, 2 = sárga, 3 = zöld, 4 = világoskék (cyan), 250–255 = szürke árnyalatok.',
      source: 'dxf_alapok.pdf, 10. oldal'
    }
  );
})();
