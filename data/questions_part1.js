(function () {
  'use strict';
  var Q = window.EXAM_DATA.questions;

  Q.push(
    // =========================================================================
    // HIVATALOS MINTAVIZSGA — 10 KÉRDÉS (szgterv_vizsgaminta.pdf, 1. oldal)
    // =========================================================================
    {
      id: 'off-1',
      topicId: 10,
      type: 'mc',
      isOfficial: true,
      officialNum: 1,
      question: 'Melyik fázisjavítási módszer esetén csökken a legjobban a BELSŐ hálózat feszültségesése?',
      options: ['központi', 'csoportos', 'egyedi', 'mindháromnál azonos mértékben csökken'],
      answer: 2,
      explanation: 'Egyedi fázisjavításnál a kondenzátor közvetlenül a nagy induktív fogyasztó mellett helyezkedik el, így a meddőáram már a fogyasztótól a főelosztóig sem terheli a belső kábeleket. A központi fázisjavítás a belső elosztóhálózatot nem mentesíti a meddőáramtól.',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; fazisjav.pdf, 15–17. oldal'
    },
    {
      id: 'off-2',
      topicId: 8,
      type: 'mc',
      isOfficial: true,
      officialNum: 2,
      question: 'Melyik teljesítmény határozza meg a villanyóra előtti kismegszakító névleges áramát?',
      options: ['beépített', 'mértékadó', 'átlagos', 'beépített látszólagos'],
      answer: 1,
      explanation: 'A csatlakozási (villanyóra előtti) kismegszakító névleges áramát a mértékadó teljesítmény (P_m — a maximális egyidejű 10 vagy 15 perces csúcsidei hatásos teljesítmény) határozza meg, nem pedig az összes fogyasztó névleges beépített összege.',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; Terhelesfelmeres.pdf, 15–16., 22. oldal'
    },
    {
      id: 'off-3',
      topicId: 1,
      type: 'mc',
      isOfficial: true,
      officialNum: 3,
      question: 'Milyen problémának nevezzük, hogy az átvitt információ milyen pontosan hordozza a kívánt jelentést?',
      options: ['ismeretelméleti', 'technikai', 'szemantikai', 'hatékonysági'],
      answer: 2,
      explanation: 'A szemantikai probléma arra vonatkozik, hogy az átvitt információ milyen pontosan hordozza a kívánt jelentést. (Ismeretelméleti: van-e közlendő/igény; technikai: jelátvitel pontossága; hatékonysági: kívánt hatás kiváltása.)',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; szgterv_Bevezetes.pdf, 20. oldal'
    },
    {
      id: 'off-4',
      topicId: 9,
      type: 'mc',
      isOfficial: true,
      officialNum: 4,
      question: 'L1 és L2 hosszúságú, I1 ill. I2 áramú fogyasztókat tápláló vezetékszakaszok a feszültségesés szempontjából milyen hosszú ekvivalens vezetővel helyettesíthetők?',
      options: [
        'λ = (I1 + I2) · (L1·I1 + L2·I2)',
        'λ = (L1·I1 + L2·I2) / (I1 + I2)',
        'λ = L1 + L2',
        'λ = (L1·I2 + L2·I1) / (I1 + I2)'
      ],
      answer: 1,
      explanation: 'Sugaras elosztóhálózatnál végigfutó keresztmetszet és azonos végponti feszültségek mellett az áramnyomatékok egyenlőségéből az ekvivalens vezetékhossz: λ = (L1·I1 + L2·I2) / (I1 + I2).',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; sugaras_szgterv.pdf, 6. oldal'
    },
    {
      id: 'off-5',
      topicId: 9,
      type: 'order',
      isOfficial: true,
      officialNum: 5,
      question: 'Állítsa a testzárlat esetén kialakuló zárlati áram nagysága szerint CSÖKKENŐ sorrendbe az alábbi hálózatokat! (Fentről lefelé: legnagyobb → legkisebb)',
      items: ['TN', 'TT', 'IT'],
      explanation: 'Testzárlatnál a legnagyobb zárlati áram TN rendszerben alakul ki (fémes visszavezetés a PEN/PE vezetőn, kis hurokimpedancia: I_Z). TT rendszerben a hibaáram a földeléseken át záródik (R_Ü + R_V → közepes áram I_F). IT rendszerben az 1. testzárlatnál csak kicsi kapacitív/szivárgási áram folyik. Sorrend: TN > TT > IT.',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; autv.pdf, 17., 67., 72. oldal'
    },
    {
      id: 'off-6',
      topicId: 11,
      type: 'mc',
      isOfficial: true,
      officialNum: 6,
      question: 'Melyik elem vezeti a legnagyobb áramot a háromlépcsős túlfeszültségvédelemben?',
      options: ['szikraköz', 'varisztor', 'szuppresszor dióda', 'mindegyik azonos áramot vezet'],
      answer: 0,
      explanation: 'A koordinált 3 lépcsős védelemben az 1. fokozat (durva védelem / T1 villámáram-levezető) a szikraköz, amely 10/350 μs villámáramra van méretezve. Begyújtása után átveszi a fő villámáramot, tehermentesítve a varisztort és a szuppresszor diódát.',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; villved2.pdf, 55., 57., 60., 101., 103. oldal'
    },
    {
      id: 'off-7',
      topicId: 4,
      type: 'diagram',
      isOfficial: true,
      officialNum: 7,
      diagramId: 'quiz_q7_semi',
      question: 'Melyik ábrázolási módban készült a képen látható rajz?',
      options: ['összekapcsolt', 'félig összekapcsolt', 'különválasztott', 'csoportosított'],
      answer: 1,
      explanation: 'A tekercs (A1–A2) és az érintkezők (13–14, 23–24) térben eltolva, külön pozícióban jelennek meg az áttekinthetőségért, de megtört szaggatott mechanikai hatásvonal még összeköti őket — ez pontosan a félig összekapcsolt ábrázolási mód.',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; szgterv_Rendszerrajz.pdf, 9. oldal'
    },
    {
      id: 'off-8',
      topicId: 1,
      type: 'match',
      isOfficial: true,
      officialNum: 8,
      question: 'Rendelje össze a rövidítéseket és a fogalmakat!',
      pairs: [
        { left: 'Számítógéppel segített tervezés', right: 'CAD' },
        { left: 'Számítógéppel segített gyártás', right: 'CAM' },
        { left: 'Számítógéppel segített folyamattervezés', right: 'CAPP' },
        { left: 'Számítógéppel segített mérés/ellenőrzés', right: 'CAT' }
      ],
      explanation: 'A CAXX rövidítések jelentése: CAD = Computer Aided Design (tervezés), CAM = Computer Aided Manufacturing (gyártás), CAPP = Computer Aided Process Planning (folyamattervezés), CAT = Computer Aided Testing (mérés/ellenőrzés).',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; szgterv_Bevezetes.pdf, 6. oldal'
    },
    {
      id: 'off-9',
      topicId: 1,
      type: 'mc',
      isOfficial: true,
      officialNum: 9,
      question: 'Mit nevezünk kommunikátornak?',
      options: ['adó + csatorna', 'info. forrás + adó', 'vevő + csatorna', 'info. befogadó + vevő'],
      answer: 1,
      explanation: 'Az információátvitel folyamatábráján a Kommunikátor az Információ-forrás és az Adó (kódoló) együttese; a Vevő (dekódoló) és az Információ-befogadó együttesét Interpretátornak nevezzük.',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; szgterv_Bevezetes.pdf, 10. oldal'
    },
    {
      id: 'off-10',
      topicId: 8,
      type: 'mc',
      isOfficial: true,
      officialNum: 10,
      question: 'Melyik állítás NEM igaz az egyidejűségi tényezőre?',
      options: [
        'növekvő fogyasztószámmal csökken',
        'nagyon nagy fogyasztószám esetén a beépített teljesítménnyel egyenlő',
        'az elosztó leágazásainak összteljesítményénél kisebb teljesítményértéket eredményez',
        'egyetlen fogyasztó esetén annak működési ideje határozza meg'
      ],
      answer: 1,
      explanation: 'A b) állítás hamis: nagyon nagy fogyasztószám esetén az egyidejűségi tényező a kihasználási tényezőhöz (e_∞) tart — és eleve dimenziótlan arányszám, nem teljesítmény!',
      source: 'szgterv_vizsgaminta.pdf, 1. oldal; Terhelesfelmeres.pdf, 23–25. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 1 — 10 ÚJ KÉRDÉS (Műszaki kommunikáció & CAXX)
    // =========================================================================
    {
      id: 't1-1',
      topicId: 1,
      type: 'mc',
      question: 'Melyik ember–ember interakció-típusba tartozik a műszaki tervkészítés?',
      options: [
        'Interperszonális interakció (E ↔ E)',
        'Multiperszonális interakció (E → több E)',
        'Közvetett interakció (E → T → E)',
        'Szinkron hálózati interakció'
      ],
      answer: 2,
      explanation: 'A tervkészítés közvetett ember–ember interakció (E → T → E), ahol T a tervdokumentáció, és hiányzik a közvetlen metakommunikáció.',
      source: 'szgterv_Bevezetes.pdf, 8. oldal'
    },
    {
      id: 't1-2',
      topicId: 1,
      type: 'mc',
      question: 'Az információátvitel folyamatábráján mely két elem együttese alkotja az INTERPRETÁTORT?',
      options: [
        'Információ-forrás + Adó (kódoló)',
        'Adó (kódoló) + Csatorna',
        'Vevő (dekódoló) + Információ-befogadó',
        'Csatorna + Zajforrás'
      ],
      answer: 2,
      explanation: 'Az Interpretátor a Vevő (dekódoló) és az Információ-befogadó együttese (míg a Kommunikátor az Információ-forrás + Adó).',
      source: 'szgterv_Bevezetes.pdf, 10. oldal'
    },
    {
      id: 't1-3',
      topicId: 1,
      type: 'order',
      question: 'Állítsa helyes átviteli sorrendbe az információátvitel folyamatábrájának elemeit a forrástól a befogadóig!',
      items: ['Információ-forrás', 'Adó (kódoló)', 'Csatorna', 'Vevő (dekódoló)', 'Információ-befogadó'],
      explanation: 'A helyes sorrend: Információ-forrás → Adó (kódoló) → [Jel] → Csatorna (← Zajforrás) → Vevő (dekódoló) → Információ-befogadó.',
      source: 'szgterv_Bevezetes.pdf, 10. oldal'
    },
    {
      id: 't1-4',
      topicId: 1,
      type: 'match',
      question: 'Párosítsa a négy kommunikációs problémát a jelentésével!',
      pairs: [
        { left: 'Ismeretelméleti probléma', right: 'Van-e közlésre alkalmas információ ill. igény?' },
        { left: 'Technikai probléma', right: 'Milyen pontosan vihetők át a jelek (jel/zaj)?' },
        { left: 'Szemantikai probléma', right: 'Mennyire pontosan hordozza a kívánt jelentést?' },
        { left: 'Hatékonysági probléma', right: 'Milyen hatékonysággal váltja ki a kívánt hatást?' }
      ],
      explanation: 'A szgterv_Bevezetes.pdf 20. oldala pontosan ezt a négy kommunikációs problémát definiálja.',
      source: 'szgterv_Bevezetes.pdf, 20. oldal'
    },
    {
      id: 't1-5',
      topicId: 1,
      type: 'match',
      question: 'Párosítsa az épületvillamossági tervezés tipikus feladatait a tananyagban szereplő célszoftverekkel!',
      pairs: [
        { left: 'Villamos tervdokumentáció, áramút- és szekrényterv', right: 'WS-CAD / EPLAN' },
        { left: 'Keresztmetszet, zárlat, szelektivitás, ÁÜTV', right: 'Ecodial (EcoStruxure Power Design)' },
        { left: 'Világítástechnikai 3D tervezés', right: 'DiaLUX / Relux' },
        { left: 'Építészeti alaprajz készítés', right: 'ArchiCAD / ArCAD' }
      ],
      explanation: 'A tananyag a WS-CAD/EPLAN-t tervdokumentációhoz, az Ecodial-t hálózatméretezéshez, a DiaLUX/Relux-ot világításhoz, az ArchiCAD/ArCAD-ot építészethez rendeli.',
      source: 'szgterv_Bevezetes.pdf, 7. oldal; Ecodialhoz.pdf, 1. oldal; dxf_alapok.pdf, 2. oldal'
    },
    {
      id: 't1-6',
      topicId: 1,
      type: 'mc',
      question: 'A tér–idő kommunikációs mátrix szerint melyik példa tartozik az „egybeeső tér – egymás utáni idő” kategóriába?',
      options: ['Előadás, beszélgetés', 'Tervtár, irattár', 'Telefon, televízió, INTERNET', 'Levél'],
      answer: 1,
      explanation: 'Egybeeső tér + egymás utáni idő = Tervtár, irattár. (Egybeeső+egyidejű: előadás; elkülönülő+egyidejű: telefon/TV/internet; elkülönülő+egymás utáni: levél.)',
      source: 'szgterv_Bevezetes.pdf, 9. oldal'
    },
    {
      id: 't1-7',
      topicId: 1,
      type: 'mc',
      question: 'Melyik állítás NEM igaz a papíralapú és a számítógépes tervrajzok összehasonlítására?',
      options: [
        'Papíralapú tervnél az interpretátor maga az ember, nem kell külön dekódoló eszköz.',
        'Papíralapú terv hátránya a nehézkes sokszorosítás, tárolás és elhasználódás.',
        'Számítógépes terv előnye, hogy információtorzulás nélkül sokszorosítható és továbbadható.',
        'Számítógépes terv előnye, hogy semmilyen technikai eszköz nem szükséges a dekódolásához.'
      ],
      answer: 3,
      explanation: 'A d) állítás hamis: a számítógépes terv egyik fő hátránya éppen az, hogy technikai eszközre (hardver + szoftver) van szükség a dekódolásához.',
      source: 'szgterv_Bevezetes.pdf, 19. oldal'
    },
    {
      id: 't1-8',
      topicId: 1,
      type: 'mc',
      question: 'Mit jelöl a CAXX hierarchia csúcsán álló CIM rövidítés?',
      options: [
        'Computer Integrated Modeling',
        'Computer Integrated Manufacturing',
        'Circuit Integration Method',
        'Computer Aided Installation Management'
      ],
      answer: 1,
      explanation: 'CIM = Computer Integrated Manufacturing (számítógéppel integrált gyártás), amely alá a CAE (Computer Aided Engineering), majd a CAD, CAM, CAT tartozik.',
      source: 'szgterv_Bevezetes.pdf, 6. oldal'
    },
    {
      id: 't1-9',
      topicId: 1,
      type: 'mc',
      question: 'A műszaki kommunikáció három csatornája közül melyikhez tartoznak a műszaki leírások és a mérési jegyzőkönyvek?',
      options: ['Rajzi csatorna', 'Matematikai csatorna', 'Nyelvi csatorna (írásbeli)', 'Metakommunikációs csatorna'],
      answer: 2,
      explanation: 'A nyelvi csatorna írásbeli formái közé tartozik a műszaki leírás és a mérési jegyzőkönyv; szóbeli formái az előadás, utasítás, tárgyalás.',
      source: 'szgterv_Bevezetes.pdf, 12. oldal'
    },
    {
      id: 't1-10',
      topicId: 1,
      type: 'diagram',
      diagramId: 'comm_flow',
      question: 'A kommunikáció folyamatábrája alapján mi keletkezik az Adó (kódoló) kimenetén, amely áthalad a csatornán?',
      options: ['Zaj', 'Jel', 'Közvetlen metakommunikáció', 'Tervtár'],
      answer: 1,
      explanation: 'Az Adó (kódoló) az információt JELLÉ kódolja, ez halad át a Csatornán a Vevő (dekódoló) felé, miközben Zajforrás zavarhatja.',
      source: 'szgterv_Bevezetes.pdf, 10. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 2 — 10 ÚJ KÉRDÉS (Szabványok, rendeletek, tervezési folyamat)
    // =========================================================================
    {
      id: 't2-1',
      topicId: 2,
      type: 'mc',
      question: 'Melyik időszakban volt Magyarországon jogilag KÖTELEZŐ a szabványok alkalmazása?',
      options: ['1921–1948 között', '1948–1995 között', '1995-től napjainkig', '1868–1933 között'],
      answer: 1,
      explanation: 'Magyarországon 1948–1995 között a szabványok alkalmazása kötelező volt (1948 Iparügyi Min., 1951 MSZH); 1995-től önkéntesek (ajánlottak), hacsak jogszabály/rendelet kötelezővé nem teszi őket.',
      source: 'szgterv_Bevezetes.pdf, 29–30. oldal'
    },
    {
      id: 't2-2',
      topicId: 2,
      type: 'match',
      question: 'Párosítsa az alábbi szabványokat a tárgykörökkel!',
      pairs: [
        { left: 'MSZ EN 60617', right: 'Villamos rajzjelek' },
        { left: 'MSZ EN 61346', right: 'Referenciajelölések (készülékjelölések)' },
        { left: 'MSZ EN 60529', right: 'IP védettségi fokozatok' },
        { left: 'MSZ EN ISO 5457', right: 'Műszaki rajzlapok méretei és kialakítása' }
      ],
      explanation: '60617 = rajzjelek, 61346 = készülékjelölések, 60529 = IP védettség, ISO 5457 = rajzlapok méretei/kerete.',
      source: 'szgterv_Bevezetes.pdf, 26., 34–35. oldal; szgterv_tervrajzok_alapjai.pdf, 12. oldal'
    },
    {
      id: 't2-3',
      topicId: 2,
      type: 'mc',
      question: 'Melyik szabvány tartalmazza az épületek villamos berendezéseinek létesítési előírásait (köztük az áramütés elleni védelmet és a különleges helyiségeket)?',
      options: ['MSZ EN 62305', 'MSZ 2364 / MSZ HD 60364', 'MSZ ISO 3098', 'MSZ EN 13201'],
      answer: 1,
      explanation: 'Az MSZ 2364 / MSZ HD 60364 sorozat szabályozza az épületek villamos berendezéseinek létesítését (4-41 áramütés, 430 túláram, 520 vezetékek, 701 fürdőszoba stb.).',
      source: 'szgterv_Bevezetes.pdf, 24. oldal; autv.pdf, 45. oldal'
    },
    {
      id: 't2-4',
      topicId: 2,
      type: 'mc',
      question: 'Az MSZ szabványjelölésben mit jelent a szabványszám melletti „T” betűjel?',
      options: ['Teljesített szabvány', 'Tervezet', 'Technikai melléklet', 'Törölt szabvány'],
      answer: 1,
      explanation: 'A magyar nemzeti szabványok betűjelei: K = kiegészítés, T = tervezet, J = javaslat; vállalati szabványnál +SZ.',
      source: 'szgterv_Bevezetes.pdf, 32. oldal'
    },
    {
      id: 't2-5',
      topicId: 2,
      type: 'mc',
      question: 'Az 52J táblázat alapján mi a minimálisan megengedett réz (Cu) vezető-keresztmetszet rögzített szerelésű erősáramú és világítási áramkörökben?',
      options: ['0,5 mm²', '0,75 mm²', '1,5 mm²', '2,5 mm²'],
      answer: 2,
      explanation: 'Az 52J táblázat szerint rögzített szerelésű erősáramú és világítási áramkörökben Cu min. 1,5 mm² (Al min. 16 mm²); jelző/vezérlő áramkörben Cu 0,5 mm², hajlékony vezetéknél Cu 0,75 mm².',
      source: 'szgterv_lakas.pdf, 23. oldal'
    },
    {
      id: 't2-6',
      topicId: 2,
      type: 'mc',
      question: 'Melyik állítás NEM igaz a szabványosítás jelenlegi jogállására és céljára?',
      options: [
        'Célja a rendszeresen ismétlődő műszaki-gazdasági feladatok egységes, gazdaságos, jó minőségű, biztonságos megoldása.',
        'Ma a szabványok főszabály szerint ajánlottak, a régi kötelező elv helyébe a termékfelelősség lépett.',
        'Egyes szabványokat (pl. korábban MSZ 274) jogszabályba / rendeletbe emeltek át.',
        'A tervező tetszőleges ötletszerű rajzjeleket használhat jelmagyarázat nélkül is.'
      ],
      answer: 3,
      explanation: 'A d) hamis: ötletszerű jelek nem használhatók; ha új jelet vezetünk be, azt kötelezően jelmagyarázattal kell ellátni.',
      source: 'szgterv_Bevezetes.pdf, 22–23., 29–30. oldal'
    },
    {
      id: 't2-7',
      topicId: 2,
      type: 'match',
      question: 'Párosítsa az MSZ HD 60364 / MSZ 2364 7xx különleges helyiségekre vonatkozó részeit!',
      pairs: [
        { left: '701-es rész', right: 'Fürdőszobák és zuhanyozók' },
        { left: '702-es rész', right: 'Úszómedencék és szökőkutak' },
        { left: '703-as rész', right: 'Szaunák' },
        { left: '704-es rész', right: 'Építési és bontási (felvonulási) területek' }
      ],
      explanation: 'MSZ 2364 / HD 60364-7xx: 701 fürdő, 702 úszómedence, 703 szauna, 704 felvonulási terület (705 mezőgazdasági, 706 szűk vezető, 710 gyógyászati, 712 napelem).',
      source: 'szgterv_Bevezetes.pdf, 24. oldal'
    },
    {
      id: 't2-8',
      topicId: 2,
      type: 'mc',
      question: 'Melyik regionális európai szabványügyi szervezet felelős az elektrotechnikai EN szabványokért?',
      options: ['IEC', 'ISO', 'CENELEC', 'MSZT'],
      answer: 2,
      explanation: 'Az európai regionális elektrotechnikai szabványügyi szervezet a CENELEC (EN szabványok). Nemzetközi: ISO és IEC; nemzeti: MSZT.',
      source: 'szgterv_Bevezetes.pdf, 31–32. oldal'
    },
    {
      id: 't2-9',
      topicId: 2,
      type: 'order',
      question: 'Állítsa logikus tervezési sorrendbe az épületvillamossági tervezés alábbi fő lépéseit!',
      items: [
        'Igényfelmérés és terhelésbecslés (beépített és mértékadó teljesítmény)',
        'Betáplálás, hálózati rendszer és áramkörök kialakítása',
        'Vezetékkeresztmetszet számítása és melegedési ellenőrzése',
        'Védelmi készülékek kiválasztása, zárlati és ÁÜTV ellenőrzés'
      ],
      explanation: 'Először az energiaigényt/terhelést becsüljük meg, majd kialakítjuk a betáplálást és áramköröket, ezekre méretezzük a vezetékeket, végül kiválasztjuk és ellenőrizzük a védelmi készülékeket.',
      source: 'szgterv_lakas.pdf, 3–23. oldal; Terhelesfelmeres.pdf, 7–16. oldal; Ecodialhoz.pdf, 4–18. oldal'
    },
    {
      id: 't2-10',
      topicId: 2,
      type: 'mc',
      question: 'Melyik szabvány szabályozza a vezetők színnel és számmal történő azonosítását?',
      options: ['MSZ EN 60446:2000', 'MSZ EN 60898-1:2004', 'MSZ EN 61000', 'IEC 60479'],
      answer: 0,
      explanation: 'Az MSZ EN 60446:2000 a vezetők színnel/számmal való azonosítását szabályozza. (60898: háztartási kismegszakítók; 61000: EMC; IEC 60479: áram élettani hatásai.)',
      source: 'szgterv_Bevezetes.pdf, 26. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 3 — 10 ÚJ KÉRDÉS (Mintaterv, motorvédelem, elosztóberendezés)
    // =========================================================================
    {
      id: 't3-1',
      topicId: 3,
      type: 'mc',
      question: 'Egy villamos motor adattábláján feltüntetett névleges teljesítmény (P_m) milyen teljesítményt jelent, és hogyan számítjuk a felvett villamos teljesítményt?',
      options: [
        'Látszólagos villamos teljesítmény; P_vill = P_m · cos φ',
        'Mechanikai (tengely) teljesítmény; P_vill = P_m / η',
        'Meddő teljesítmény; P_vill = P_m · η',
        'Indulási csúcsteljesítmény; P_vill = P_m / √3'
      ],
      answer: 1,
      explanation: 'A motor adattábláján a leadott mechanikai (tengely) teljesítmény P_m szerepel; a hálózatból felvett villamos hatásos teljesítmény P_vill = P_m / η.',
      source: 'Terhelesfelmeres.pdf, 9., 15. oldal'
    },
    {
      id: 't3-2',
      topicId: 3,
      type: 'mc',
      question: 'Melyik környezeti értékek felett csökken a villamos motorok megengedett terhelhetősége a tananyag szerint?',
      options: [
        '20 °C környezeti hőmérséklet és 500 m tengerszint feletti magasság felett',
        '40 °C környezeti hőmérséklet és 1000 m tengerszint feletti magasság felett',
        '60 °C környezeti hőmérséklet és 2500 m tengerszint feletti magasság felett',
        'A tengerszint feletti magasság nem befolyásolja a motor hűtését'
      ],
      answer: 1,
      explanation: '40 °C feletti környezeti hőmérsékleten és 1000 m tengerszint feletti magasság fölött (ritkább levegő miatti rosszabb hűtés) a motor névleges terhelhetősége csökken.',
      source: 'Terhelesfelmeres.pdf, 36. oldal'
    },
    {
      id: 't3-3',
      topicId: 3,
      type: 'mc',
      question: 'Mi történik egy elosztóberendezésben, ha egy ÁVK-val védett áramkör nullavezetőjét véletlenül az ÁVK előtti N sínre vagy a PE sínre kötik?',
      options: [
        'Semmi, mert minden N sín azonos potenciálon van.',
        'Az ÁVK-n átfolyó áramok összege nem lesz nulla, ezért terheléskor az ÁVK azonnal leold.',
        'Csak a feszültségesés nő meg 5%-kal.',
        'Csak háromfázisú motoroknál okoz hibát.'
      ],
      answer: 1,
      explanation: 'Az ÁVK az oda- és visszafolyó áramok különbségét figyeli (ΔI = |I_be − I_ki|). Ha a visszafolyó áram nem az ÁVK-n keresztül tér vissza, kiegyenlítetlen gerjesztés lép fel, és az ÁVK azonnal leold.',
      source: 'szgterv_lakas.pdf, 5–14. oldal; autv.pdf, 39–44. oldal'
    },
    {
      id: 't3-4',
      topicId: 3,
      type: 'mc',
      question: 'Kétirányú (jobbra/balra forgó) motorvezérlésnél miért alkalmaznak reteszelő nyitó segédérintkezőket a kontaktorok vezérlőkörében?',
      options: [
        'A motor indulási áramának csökkentésére',
        'Hogy a két irány kontaktorja ne húzhasson be egyszerre, elkerülve a kétfázisú fáziszárlatot',
        'A cos φ javítására üresjárásban',
        'A PLC tápfeszültségének stabilizálására'
      ],
      answer: 1,
      explanation: 'Forgásirány-váltáskor két fázist felcserélünk; ha a két kontaktor egyszerre zárna, közvetlen fáziszárlat keletkezne. Ezt akadályozza meg az egymás vezérlőkörébe kötött reteszelő nyitó segédérintkező.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 50–55. oldal'
    },
    {
      id: 't3-5',
      topicId: 3,
      type: 'mc',
      question: 'A WS-CAD gyakorlati útmutató alapján miért kell néha 2,5 mm²-es helyett 6 mm²-es sorkapcsot választani egy elosztóban?',
      options: [
        'Mert a 2,5 mm²-es sorkapocs nem szerelhető kalapsínre.',
        'Mert ha egy sorkapocsba két vezeték csatlakozik vagy nagyobb a terhelőáram, nagyobb befogadóképességű kapocs szükséges.',
        'Mert csak 6 mm²-es kapocshoz létezik zöld-sárga szín.',
        'Mert a 2,5 mm²-es kapocs csak 24 V DC-ig engedélyezett.'
      ],
      answer: 1,
      explanation: 'Ha egy kapocspontra két vezeték érkezik vagy nagyobb az áramterhelés, a 2,5 mm²-es helyett nagyobb (pl. 6 mm²-es) sorkapcsot kell beépíteni.',
      source: 'szgterv_wscad_gyak_1.pdf, 2. oldal'
    },
    {
      id: 't3-6',
      topicId: 3,
      type: 'mc',
      question: 'Milyen szabványos kalapsínt és Z beépítési magasságot használ a tananyag a WS-CAD szekrényterv (Rittal AE 1060600) mintafeladatában?',
      options: [
        '15×5 mm-es kalapsín, Z = 5 mm',
        '35×15 mm-es kalapsín, Z = 15 mm',
        '50×20 mm-es kalapsín, Z = 30 mm',
        'Kalapsín nélkül közvetlenül az ajtóra szerelve'
      ],
      answer: 1,
      explanation: 'A Szekrényterv készítése mintapéldában a Rittal AE 1060600 szekrény szerelőlapjára 35×15 mm-es kalapsíneket helyeznek, így a készülékek Z-koordinátája 15 mm.',
      source: 'Szekrényterv készítése.pdf, 5–12. oldal'
    },
    {
      id: 't3-7',
      topicId: 3,
      type: 'mc',
      question: 'Hogyan változik egy aszinkron villamos motor hatásfoka (η) és teljesítménytényezője (cos φ) részterhelés (kis terhelés) esetén?',
      options: [
        'Mindkettő nő a névleges érték fölé.',
        'A cos φ nő, a hatásfok változatlan marad.',
        'Mind a hatásfok, mind a cos φ romlik (csökken).',
        'Mindkettő állandó marad 10% és 100% terhelés között.'
      ],
      answer: 2,
      explanation: 'A Terhelesfelmeres.pdf 34–35. oldalának görbéi alapján alacsony terhelésnél (részterhelésen) a motor hatásfoka és a cos φ értéke is jelentősen csökken.',
      source: 'Terhelesfelmeres.pdf, 34–35. oldal'
    },
    {
      id: 't3-8',
      topicId: 3,
      type: 'match',
      question: 'Párosítsa a WS-CAD motoros mintaterv készülékjelöléseit a funkciójukkal!',
      pairs: [
        { left: '-Q1', right: 'Főkapcsoló (3f betáplálás leválasztása)' },
        { left: '-F1', right: 'Előtét olvadóbiztosító' },
        { left: '-S1', right: 'VÉSZ-KI nyomógomb a vezérlőkörben' },
        { left: '-M1', right: 'Háromfázisú villamos motor' }
      ],
      explanation: 'A WSCAD_SUITE_X_Elso_lepesek.pdf motorvezérlési mintájában -Q1 főkapcsoló, -F1 biztosító, -S1 VÉSZ-KI nyomógomb, -M1 motor.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 26–55. oldal'
    },
    {
      id: 't3-9',
      topicId: 3,
      type: 'mc',
      question: 'A lakáselosztó mintatervben milyen kismegszakító védi a világítási áramköröket, és milyen ÁVK védi a fürdőszobát?',
      options: [
        '6 A kismegszakító és 300 mA ÁVK',
        '10 A kismegszakító és 30 mA ÁVK',
        '25 A kismegszakító és 100 mA ÁVK',
        '32 A kismegszakító ÁVK nélkül'
      ],
      answer: 1,
      explanation: 'A lakáselosztó mintatervben a világítás 10 A-es, a dugaljak 16 A-es, a villanytűzhely 3p C16 A-es kismegszakítót kapnak, a fürdőszobát pedig 30 mA-es ÁVK védi.',
      source: 'szgterv_lakas.pdf, 5–14. oldal'
    },
    {
      id: 't3-10',
      topicId: 3,
      type: 'mc',
      question: 'Mekkora nagyságrendű egy 10–100 kVA-es villamos motor üresjárási árama a névleges áramhoz (I_n) képest?',
      options: ['0,01–0,05 I_n', '0,2–0,5 I_n', '0,8–1,0 I_n', '2,0–3,0 I_n'],
      answer: 1,
      explanation: 'A Terhelesfelmeres.pdf 33. oldala szerint az üresjárási áram: 0,1–1 kVA: 0,5–0,9 I_n; 1–10 kVA: 0,3–0,6 I_n; 10–100 kVA: 0,2–0,5 I_n; >100 kVA: 0,15–0,4 I_n.',
      source: 'Terhelesfelmeres.pdf, 33. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 4 — 10 ÚJ KÉRDÉS (Rajzkészítési szabályok, ábrázolás, 61346)
    // =========================================================================
    {
      id: 't4-1',
      topicId: 4,
      type: 'mc',
      question: 'Az MSZ EN ISO 5457 szabvány szerint mely rajzlapméretek helyezhetők el CSAK fekvő, illetve CSAK álló helyzetben?',
      options: [
        'Minden A-sorozatú rajzlap szabadon forgatható',
        'A0–A3 csak fekvő, A4 csak álló',
        'A0–A2 csak álló, A3–A4 csak fekvő',
        'A4 csak fekvő, A3 csak álló'
      ],
      answer: 1,
      explanation: 'Az MSZ EN ISO 5457 előírása szerint az A0, A1, A2 és A3 rajzlapok kizárólag fekvő, míg az A4 rajzlap kizárólag álló formátumban használható.',
      source: 'szgterv_tervrajzok_alapjai.pdf, 13. oldal'
    },
    {
      id: 't4-2',
      topicId: 4,
      type: 'mc',
      question: 'Melyik két betű NEM használható a műszaki rajzlapok referenciahálójának jelölésében?',
      options: ['A és Z', 'I és O', 'Q és X', 'J és U'],
      answer: 1,
      explanation: 'A referenciaháló függőleges betűjelölésében az I és az O betűk nem használhatók (az 1-es és 0-s számjegyekkel való összetéveszthetőség miatt).',
      source: 'szgterv_tervrajzok_alapjai.pdf, 19. oldal'
    },
    {
      id: 't4-3',
      topicId: 4,
      type: 'mc',
      question: 'Hányféle vonalvastagság alkalmazható egy műszaki rajzon, és mi a minimális arányuk?',
      options: [
        'Háromféle, arányuk 1:1,5',
        'Kétféle, arányuk nem lehet 1:2-nél kisebb',
        'Négyféle, arányuk szabadon választott',
        'Csak egyféle vastagság engedélyezett'
      ],
      answer: 1,
      explanation: 'Egy rajzon kétféle vonalvastagság alkalmazható, és ezek aránya nem lehet 1:2-nél kisebb (pl. 0,25 mm és 0,5 mm, vagy 0,35 mm és 0,7 mm).',
      source: 'szgterv_tervrajzok_alapjai.pdf, 8. oldal'
    },
    {
      id: 't4-4',
      topicId: 4,
      type: 'diagram',
      diagramId: 'quiz_diag_titleblock',
      question: 'Az MSZ EN ISO 5457 szabvány szerinti rajzlapon mekkora a keret távolsága a bal szélétől (befűzési margó), illetve a többi szélétől, és milyen vastag a keret vonala?',
      options: [
        'Balról 10 mm, többi 10 mm; vonalvastagság 0,35 mm',
        'Balról 20 mm, többi 10 mm; vonalvastagság 0,7 mm',
        'Balról 25 mm, többi 15 mm; vonalvastagság 1,0 mm',
        'Balról 20 mm, többi 5 mm; vonalvastagság 0,25 mm'
      ],
      answer: 1,
      explanation: 'A rajzkeret a bal széltől 20 mm (befűzéshez), a felső, jobb és alsó széltől 10 mm távolságra van, 0,7 mm vastag folytonos vonallal húzva.',
      source: 'szgterv_tervrajzok_alapjai.pdf, 16. oldal'
    },
    {
      id: 't4-5',
      topicId: 4,
      type: 'diagram',
      diagramId: 'quiz_diag_connected',
      question: 'Melyik ábrázolási módot mutatja az alábbi mágneskapcsoló rajz?',
      options: ['összekapcsolt', 'félig összekapcsolt', 'különválasztott', 'ismételt'],
      answer: 0,
      explanation: 'A tekercs és mindhárom főérintkező közvetlenül egymás mellett, egyenes szaggatott hatásvonallal van összekötve — ez az összekapcsolt ábrázolási mód.',
      source: 'szgterv_Rendszerrajz.pdf, 9. oldal'
    },
    {
      id: 't4-6',
      topicId: 4,
      type: 'diagram',
      diagramId: 'quiz_diag_detached',
      question: 'Melyik ábrázolási módot mutatja az alábbi rajz (ahol a tekercset és az érintkezőket nem köti össze szaggatott vonal)?',
      options: ['összekapcsolt', 'félig összekapcsolt', 'különválasztott', 'csoportosított'],
      answer: 2,
      explanation: 'Különválasztott ábrázolásnál a készülék elemei külön áramutakba kerülnek, nincs köztük mechanikai szaggatott vonal; összetartozásukat a közös tételmegjelölés (-K1) és kereszthivatkozás mutatja.',
      source: 'szgterv_Rendszerrajz.pdf, 10. oldal'
    },
    {
      id: 't4-7',
      topicId: 4,
      type: 'match',
      question: 'Párosítsa az MSZ EN 61346:2001 készülékjelölési betűkódokat a jelentésükkel!',
      pairs: [
        { left: 'F', right: 'Védelmi készülékek (biztosító, túlfesz. levezető)' },
        { left: 'K', right: 'Kontaktorok, relék' },
        { left: 'Q', right: 'Erősáramú kapcsolókészülékek (megszakító, szakaszoló)' },
        { left: 'X', right: 'Sorkapcsok, csatlakozók, dugaszolóaljzatok' }
      ],
      explanation: 'MSZ EN 61346: F = védelem, K = kontaktor/relé, Q = erősáramú kapcsoló, X = sorkapocs/csatlakozó/dugalj.',
      source: 'szgterv_Keszulekjelolesek.pdf, 8., 11., 18., 29. oldal'
    },
    {
      id: 't4-8',
      topicId: 4,
      type: 'match',
      question: 'Párosítsa a további MSZ EN 61346:2001 betűkódokat az elemekkel!',
      pairs: [
        { left: 'B', right: 'Villamos és nem villamos mennyiségek átalakítói (hőelem, érzékelő)' },
        { left: 'H', right: 'Jelzőkészülékek (optikai, akusztikus)' },
        { left: 'U', right: 'Modulátorok, inverterek, frekvenciaváltók' },
        { left: 'W', right: 'Átviteli vonalak, kábelek, huzalok, gyűjtősínek' }
      ],
      explanation: 'B = átalakító/érzékelő, H = jelzőkészülék, U = modulátor/inverter, W = kábel/átviteli vonal.',
      source: 'szgterv_Keszulekjelolesek.pdf, 3., 10., 23., 26. oldal'
    },
    {
      id: 't4-9',
      topicId: 4,
      type: 'mc',
      question: 'Mi a lényegi különbség a BONTÓ és az ÖSSZERAKÓ rajzszámozási rendszer között?',
      options: [
        'A bontó rendszer a készterméktől bont lefelé (rajzszám utal az összeállításra), az összerakó rendszer meglévő önálló alkatrészrajzokból építkezik.',
        'A bontó rendszer csak villamos, az összerakó csak gépészeti rajzokhoz használható.',
        'Az összerakó rendszerben nincs feliratmező.',
        'A bontó rendszer csak A4-es lapokra érvényes.'
      ],
      answer: 0,
      explanation: 'A bontó rendszer felülről lefelé bont (pl. 1 → 11, 12 → 12.1), míg az összerakó rendszerben 1 alkatrészhez 1 önálló rajz tartozik, és ezekből épül fel az összeállítás.',
      source: 'szgterv_tervrajzok_alapjai.pdf, 3–6. oldal'
    },
    {
      id: 't4-10',
      topicId: 4,
      type: 'mc',
      question: 'Mire kell ügyelni nagy méretű műszaki rajzlapok (pl. A0–A3) A4 méretre történő hajtogatásakor?',
      options: [
        'A feliratmező legyen teljesen elrejtve belül a kopás ellen.',
        'A feliratmező mindig kifelé nézzen (legyen olvasható összehajtva is).',
        'Csak hosszanti irányban szabad hajtogatni.',
        'A bal oldali 20 mm-es margót le kell vágni.'
      ],
      answer: 1,
      explanation: 'A hajtogatás alapszabálya, hogy az A4 modulméretre hajtott rajzlap feliratmezője mindig kifelé nézzen, így kinyitás nélkül is azonosítható.',
      source: 'szgterv_tervrajzok_alapjai.pdf, 23–24. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 5 — 10 ÚJ KÉRDÉS (WS-CAD áttekintés)
    // =========================================================================
    {
      id: 't5-1',
      topicId: 5,
      type: 'match',
      question: 'Párosítsa a WSCAD SUITE X moduljainak rövidítéseit a megfelelő tervfajtával!',
      pairs: [
        { left: 'EE (Electrical Engineering)', right: 'Áramútterv és áttekintő kapcsolási rajz' },
        { left: 'CE (Cabinet Engineering)', right: '2D/3D Elosztószekrény-terv' },
        { left: 'EI (Electrical Installation)', right: 'Épület alaprajzi installációs és nyomvonalterv' },
        { left: 'BA (Building Automation)', right: 'Épületautomatizálási terv' }
      ],
      explanation: 'A WSCAD SUITE X 6 modulja: EE (áramút), CE (szekrény), EI (installáció), BA (épületautomatizálás), PI (P+I diagram), FE (fluid).',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 68. oldal'
    },
    {
      id: 't5-2',
      topicId: 5,
      type: 'mc',
      question: 'Mi a WS-CAD legfontosabb előnye egy hagyományos, pusztán grafikus 2D CAD rajzolóprogramhoz képest?',
      options: [
        'Csak fekete-fehér rajzokat készít, így gyorsabb a nyomtatás.',
        'A szimbólumok mögött cikkszámmal, fizikai méretekkel és 3D modellel rendelkező objektumok állnak, így automatikus a kereszthivatkozás és a listagenerálás.',
        'Nincs szükség szabványos készülékjelölésekre.',
        'Kizárólag kézzel kell megírni a kábel- és anyaglistákat.'
      ],
      answer: 1,
      explanation: 'A WS-CAD adatbázis-alapú mérnöki rendszer: minden szimbólum valós fizikai paraméterekkel és cikkszámmal rendelkező objektum, amelyből automatikusan generálhatók a szekrény-, kábel-, sorkapocs- és anyaglisták.',
      source: 'Szekrényterv készítése.pdf, 2. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 56–62. oldal'
    },
    {
      id: 't5-3',
      topicId: 5,
      type: 'mc',
      question: 'Melyik funkciót kapcsolja be/ki az F10 billentyű a WS-CAD szerkesztőjében?',
      options: ['Súgó', 'Teljes lap nézet', 'Automatikus összekötés (huzalozás)', 'Raszter'],
      answer: 2,
      explanation: 'WS-CAD gyorsbillentyűk: F1 súgó, F4 teljes lap, F5 pontbefogás, F6 orto, F7 raszter, F10 automatikus összekötés, F11 frissítés, F12 keret.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 15–16. oldal'
    },
    {
      id: 't5-4',
      topicId: 5,
      type: 'mc',
      question: 'Melyik terv/lista NEM a WS-CAD automatikusan generálható kiértékelései közé tartozik?',
      options: [
        'Grafikus sorkapocsterv és grafikus kábelterv',
        'Anyaglista és készüléklista',
        'PLC-terv és huzalozási terv',
        'Környezeti talaj-fajlagosellenállás mérési jegyzőkönyv'
      ],
      answer: 3,
      explanation: 'A WS-CAD a projekt adatbázisából automatikusan generálja a tartalomjegyzéket, készülék-, anyag-, PLC-, sorkapocs-, csatlakozó-, kábel- és huzalozási terveket; a helyszíni talajmérési jegyzőkönyv nem generálható belőle.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 56–62. oldal'
    },
    {
      id: 't5-5',
      topicId: 5,
      type: 'mc',
      question: 'Mire használja a WS-CAD Installációs terv (EI) modulja a szerelvények (kapcsoló, dugalj, lámpatest) beépítési magasságát?',
      options: [
        'Csak díszítő feliratként jeleníti meg',
        'A pontos függőleges + vízszintes kábelhossz automatikus kiszámításához',
        'A kismegszakító névleges áramának kiszámításához',
        'A szekrény IP-védettségének megállapításához'
      ],
      answer: 1,
      explanation: 'Az installációs tervben a szerelvények beépítési magasságából (pl. dugalj 300 mm, kapcsoló 1050 mm, doboz 2200 mm, lámpa 2500 mm) és a 2D nyomvonalból a WS-CAD kiszámítja a valódi 3D kábelhosszat.',
      source: 'installacios_terv.pdf, 2., 7–13. oldal'
    },
    {
      id: 't5-6',
      topicId: 5,
      type: 'mc',
      question: 'Mit jelöl a WS-CAD áramúttervében egy érintkező vagy tekercs mellett megjelenő „/2.4” formátumú kereszthivatkozás?',
      options: [
        'A vezeték 2,4 mm²-es keresztmetszetét',
        'A kapcsolódó fő- vagy mellékelem helyét: 2. lap, 4. áramútsáv',
        'A 2,4 A névleges áramot',
        'A 24 V-os vezérlőfeszültséget'
      ],
      answer: 1,
      explanation: 'A /lap.sáv jelölés (pl. /2.4) a különválasztott ábrázolásban a kapcsolódó elem (érintkező vagy tekercs) pontos helyét adja meg: 2. rajzlap, 4. áramútsáv.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 49., 53., 55. oldal'
    },
    {
      id: 't5-7',
      topicId: 5,
      type: 'match',
      question: 'Párosítsa a WS-CAD struktúrajelölési előtagjait a jelentésükkel!',
      pairs: [
        { left: '==', right: 'Funkcionális hozzárendelés' },
        { left: '=', right: 'Létesítmény (Anlage)' },
        { left: '+', right: 'Beépítési hely (Einbauort)' },
        { left: '-', right: 'Termék / készülék (Produkt)' }
      ],
      explanation: 'A referenciajelölés struktúra-előtagjai: == funkcionális hozzárendelés, = létesítmény, ++ felállítási hely, + beépítési hely, - termék/készülék.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 29., 65. oldal'
    },
    {
      id: 't5-8',
      topicId: 5,
      type: 'mc',
      question: 'A WSCAD SUITE X moduljai közül melyik szolgál hidraulikai és pneumatikai kapcsolási rajzok készítésére?',
      options: ['PI (P&I Diagram)', 'FE (Fluid Engineering)', 'CE (Cabinet Engineering)', 'EI (Electrical Installation)'],
      answer: 1,
      explanation: 'FE = Fluid Engineering (hidraulika és pneumatika), míg PI = P&I Diagram (csővezeték- és műszerezési diagram).',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 68. oldal'
    },
    {
      id: 't5-9',
      topicId: 5,
      type: 'mc',
      question: 'Melyik installációs beépítési magasság szerepel a WS-CAD installációs terv mintapéldájában a fali dugalj és a villanykapcsoló számára?',
      options: [
        'Dugalj 1500 mm, kapcsoló 300 mm',
        'Dugalj 300 mm, kapcsoló 1050 mm',
        'Dugalj 2200 mm, kapcsoló 2500 mm',
        'Mindkettő 800 mm'
      ],
      answer: 1,
      explanation: 'A mintapéldában a tipikus installációs zónák: dugalj 300 mm, kapcsoló 1050 mm, elágazódoboz 2200 mm, mennyezeti lámpa 2500 mm.',
      source: 'installacios_terv.pdf, 8–12. oldal'
    },
    {
      id: 't5-10',
      topicId: 5,
      type: 'mc',
      question: 'Melyik állítás IGAZ a WS-CAD-ben használt megszakítási nyilakra (potenciálnyilakra)?',
      options: [
        'Csak dekorációs célúak, nem visznek át potenciált.',
        'Az azonos nevű megszakítási nyilak összekötik a különböző áramutakon vagy lapokon folytatódó potenciálokat, és automatikus kereszthivatkozást adnak.',
        'Kizárólag földelés jelölésére használhatók.',
        'Megakadályozzák a kábellista generálását.'
      ],
      answer: 1,
      explanation: 'Az azonos nevű megszakítási nyilak (pl. L1, L2, L3, +24V, 0V) logikailag összekötik a lapok közötti vezetékeket és automatikus kereszthivatkozást hoznak létre.',
      source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 70–71. oldal'
    },

    // =========================================================================
    // TÉMAKÖR 6 — 10 ÚJ KÉRDÉS (Dokumentáció részei)
    // =========================================================================
    {
      id: 't6-1',
      topicId: 6,
      type: 'match',
      question: 'Párosítsa a műszaki dokumentumok 4 fő osztályát a jellemző dokumentumokkal!',
      pairs: [
        { left: 'Funkcionális dokumentumok', right: 'Tömbvázlat, logikai vázlat, idősorrend-diagram' },
        { left: 'Elhelyezési dokumentumok', right: 'Helyszínrajz, szerelési rajz, elrendezési rajz' },
        { left: 'Kapcsolási dokumentumok', right: 'Kapcsolási vázlat, összekapcsolási vázlat, kábelvázlat' },
        { left: 'Műszaki kiegészítő dokumentumok', right: 'Darabjegyzék, létesítményleírás, karbantartási útmutató' }
      ],
      explanation: 'A szgterv_Rendszerrajz.pdf 13–21. oldalai a műszaki dokumentumokat e négy fő osztályba sorolják.',
      source: 'szgterv_Rendszerrajz.pdf, 13–21. oldal'
    },
    {
      id: 't6-2',
      topicId: 6,
      type: 'mc',
      question: 'Az MSZ EN ISO 5457 szerint mely három kötelező adat tartozik a feliratmező AZONOSÍTÓ MEZŐJÉBE?',
      options: [
        'Dátum, aláírás, példányszám',
        'Rajzszám, cím, törvényes tulajdonos',
        'Méretarány, vetítési mód, mértékegység',
        'Kábelhossz, kismegszakító típusa, ÁVK érzékenysége'
      ],
      answer: 1,
      explanation: 'A feliratmező azonosító mezőjének három eleme: (a) rajzszám, (b) cím, (c) törvényes tulajdonos. A többi adat (méretarány, dátum, aláírás, szabványok) a kiegészítő információk közé tartozik.',
      source: 'szgterv_tervrajzok_alapjai.pdf, 25–26. oldal'
    },
    {
      id: 't6-3',
      topicId: 6,
      type: 'mc',
      question: 'Melyik három elem KÖTELEZŐ egy előre elkészített (nyomtatott) műszaki rajzlapon az MSZ EN ISO 5457 szerint?',
      options: [
        'Irányjelek, metrikus referencia beosztás, referenciaháló',
        'Feliratmező, keret, központjelek',
        'Darabjegyzék, vágási jelek, jelmagyarázat',
        'Csak a feliratmező kötelező'
      ],
      answer: 1,
      explanation: 'Előre elkészített rajzlapon KELL: feliratmező, keret, központjelek. Opcionális (LEHET): irányjelek, metrikus referencia beosztás, referenciaháló.',
      source: 'szgterv_tervrajzok_alapjai.pdf, 21. oldal'
    },
    {
      id: 't6-4',
      topicId: 6,
      type: 'mc',
      question: 'Melyik összefüggéssel számítható a hurokellenállás (R_h) a terheléses feszültségeséses ellenőrző mérés során?',
      options: [
        'R_h = R_t · (U_0 − U_t) / U_t',
        'R_h = R_t · U_t / (U_0 − U_t)',
        'R_h = (U_0 + U_t) / R_t',
        'R_h = U_0 · U_t · R_t'
      ],
      answer: 0,
      explanation: 'A feszültségosztó egyenletéből U_t = U_0 · R_t / (R_h + R_t), amiből R_h = R_t · (U_0 − U_t) / U_t.',
      source: 'autv.pdf, 69. oldal'
    },
    {
      id: 't6-5',
      topicId: 6,
      type: 'mc',
      question: 'Hány formáját különbözteti meg a tananyag a műszaki információábrázolásnak?',
      options: ['3 forma', '5 forma', '7 forma', '11 forma'],
      answer: 2,
      explanation: 'Az információábrázolás 7 formája: 1. Képi forma, 2. Tervrajz, 3. Funkcionális vázlat, 4. Térkép, 5. Diagram, 6. Táblázat/jegyzék, 7. Szöveges forma.',
      source: 'szgterv_Rendszerrajz.pdf, 7. oldal'
    },
    {
      id: 't6-6',
      topicId: 6,
      type: 'mc',
      question: 'Melyik dokumentum rögzíti a ténylegesen megépült, a kivitelezés során esetlegesen módosított végleges villamos állapotot?',
      options: ['Elvi blokkvázlat', 'Megvalósulási terv', 'Ajánlati árlista', 'Üzembehelyezési táblázat'],
      answer: 1,
      explanation: 'A megvalósulási terv a kivitelezés befejezésekor a ténylegesen megvalósult állapotot dokumentálja (pl. a szgterv_lakas.pdf címlapján: „Családi ház villamos hálózatának megvalósulási terve”).',
      source: 'szgterv_lakas.pdf, 1. oldal'
    },
    {
      id: 't6-7',
      topicId: 6,
      type: 'mc',
      question: 'A műszaki kiegészítő dokumentumok közé tartozó darabjegyzék hány jellemző oszlopot/adatmezőt tartalmaz a tananyag szerint?',
      options: ['4 adatmező', '7 adatmező', '11 adatmező', '20 adatmező'],
      answer: 2,
      explanation: 'A darabjegyzék 11 eleme: Tétel, Elhelyezés, Megnevezés, Hivatkozás, Típus, Műszaki adatok, Tömeg, Alkatrész szám, Mennyiség, CD, Megjegyzés.',
      source: 'szgterv_Rendszerrajz.pdf, 21. oldal'
    },
    {
      id: 't6-8',
      topicId: 6,
      type: 'mc',
      question: 'Melyik szabványrész foglalkozik az épületek villamos berendezéseinek első ellenőrzésével (mérésekkel)?',
      options: ['MSZ 2364-610:2003', 'MSZ EN 60617-2', 'MSZ ISO 3098', 'MSZ EN 13201'],
      answer: 0,
      explanation: 'Az MSZ 2364-610:2003 (és a 60364-6 rész) vonatkozik az első ellenőrzésre és a mérési jegyzőkönyvekre.',
      source: 'szgterv_Bevezetes.pdf, 24. oldal'
    },
    {
      id: 't6-9',
      topicId: 6,
      type: 'mc',
      question: 'Melyik NEM tartozik a tervdokumentáció információ szerinti négy alapvető elkülönülési kategóriájába?',
      options: ['Funkció', 'Elhelyezés', 'Műszaki adatok és Csatlakozások', 'Gyártási árképzés'],
      answer: 3,
      explanation: 'A tervdokumentáció információ tartalma szerint négy részre különül el: Funkció, Elhelyezés, Műszaki adatok és Csatlakozások.',
      source: 'szgterv_Rendszerrajz.pdf, 6. oldal'
    },
    {
      id: 't6-10',
      topicId: 6,
      type: 'mc',
      question: 'Melyik osztályba tartozik a létesítményleírás, az üzembehelyezési útmutató és a karbantartási útmutató?',
      options: ['Funkcionális dokumentumok', 'Elhelyezési dokumentumok', 'Kapcsolási dokumentumok', 'Műszaki kiegészítő dokumentumok'],
      answer: 3,
      explanation: 'A darabjegyzék, a létesítményleírás, az üzembehelyezési és a karbantartási útmutató a Műszaki kiegészítő dokumentumok osztályába tartozik.',
      source: 'szgterv_Rendszerrajz.pdf, 20–21. oldal'
    }
  );
})();
