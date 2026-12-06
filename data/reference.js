(function () {
  'use strict';

  window.EXAM_DATA.reference = {
    formulas: [
      {
        topicId: 3,
        name: 'Motor villamos teljesítménye és 3f árama',
        html: '<i>P</i><sub>vill</sub> = <span class="frac"><span class="num"><i>P</i><sub>m</sub></span><span class="den">η</span></span> &nbsp;;&nbsp; <i>I</i> = <span class="frac"><span class="num"><i>P</i><sub>vill</sub></span><span class="den">√3 · <i>U</i><sub>v</sub> · cos φ</span></span>',
        desc: 'P_m: adattáblai mechanikai tengelyteljesítmény, η: hatásfok, U_v: vonali feszültség.',
        source: 'Terhelesfelmeres.pdf, 9., 15. o.'
      },
      {
        topicId: 8,
        name: 'Beépített teljesítmény és csúcskihasználási óraszám',
        html: '<i>P</i><sub>be</sub> = ∑ <i>P</i><sub>i</sub> &nbsp;;&nbsp; <i>S</i><sub>be</sub> = ∑ <span class="frac"><span class="num"><i>P</i><sub>i</sub></span><span class="den">cos φ<sub>i</sub></span></span> &nbsp;;&nbsp; <i>h</i> = <span class="frac"><span class="num"><i>W</i></span><span class="den"><i>P</i><sub>m</sub></span></span>',
        desc: 'W: felhasznált energia [kWh], P_m: mértékadó (10/15 perces) csúcsteljesítmény.',
        source: 'Terhelesfelmeres.pdf, 7., 10., 16. o.'
      },
      {
        topicId: 8,
        name: 'Világítástechnika: Hatásfok módszer',
        html: 'Φ<sub>n</sub> = <span class="frac"><span class="num"><i>A</i> · <i>p</i> · <i>E</i><sub>n</sub></span><span class="den">η<sub>v</sub></span></span> &nbsp;;&nbsp; <i>n</i> = <span class="frac"><span class="num"><i>p</i> · <i>E</i><sub>n</sub> · <i>A</i></span><span class="den">η<sub>R</sub> · η<sub>L</sub> · Φ<sub>L</sub></span></span> &nbsp;;&nbsp; <i>k</i> = <span class="frac"><span class="num"><i>a</i> · <i>b</i></span><span class="den"><i>h</i><sub>v</sub>(<i>a</i> + <i>b</i>)</span></span>',
        desc: 'η_v = η_L · η_R; p = E_0/E_m = 1/MF (beltér CIE 97: MF = RSMF·LLMF·LMF·LSF).',
        source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 6., 13., 15. dia'
      },
      {
        topicId: 8,
        name: 'Világítástechnika: Pontmódszer',
        html: '<i>E</i> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub> cos α</span><span class="den"><i>r</i>²</span></span> &nbsp;;&nbsp; <i>E</i><sub>⊥</sub> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub></span><span class="den"><i>h</i>²</span></span> cos²ϑ &nbsp;;&nbsp; <i>E</i><sub>h</sub> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub></span><span class="den"><i>h</i>²</span></span> cos³ϑ &nbsp;;&nbsp; <i>E</i><sub>v</sub> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub></span><span class="den"><i>h</i>²</span></span> cos²ϑ sin ϑ',
        desc: 'r = h / cos ϑ; szuperpozíció: E_h = ∑ E_hi. Közvilágítás: L = ρE/π = qE; M = 6 − VWS.',
        source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 20–23. dia; vilagtas_12_ea_Tervezesi_alapok_1_handout.pdf, 12., 17–23. dia'
      },
      {
        topicId: 9,
        name: 'Keresztmetszet megengedett feszültségesésre (ε%)',
        html: '<i>e</i> = <i>U</i><sub>T</sub> · <span class="frac"><span class="num">ε</span><span class="den">100</span></span> &nbsp;;&nbsp; <i>A</i><sub>1f</sub> = <span class="frac"><span class="num">ρ · 2<i>l</i> · <i>I</i> cos φ</span><span class="den"><i>e</i></span></span> &nbsp;;&nbsp; <i>A</i><sub>több</sub> = <span class="frac"><span class="num">ρ</span><span class="den"><i>e</i>\'</span></span> ∑ <i>I</i><sub>k</sub> <i>l</i><sub>k</sub> cos φ<sub>k</sub>',
        desc: '1f-nél e\' = e/2 (oda-vissza), 3f szimmetrikusnál e\' = e (fele keresztmetszet!).',
        source: 'egyoldalrol_taplalt.pdf, 3–6. o.'
      },
      {
        topicId: 9,
        name: 'Keresztmetszet megengedett teljesítményveszteségre (α%)',
        html: '<i>A</i><sub>1f</sub> ≈ ρ · 2<i>l</i> · <span class="frac"><span class="num"><i>P</i><sub>F</sub></span><span class="den"><i>U</i><sub>F</sub>² cos²φ</span></span> · <span class="frac"><span class="num">100</span><span class="den">α</span></span> &nbsp;&nbsp;(3f esetén a fele!)',
        desc: 'p = P·α/100; 1f: p\' = p/2, 3f: p\' = p. Vektoros áramösszegzés: I_0 = √[(Σ I_w)² + (Σ I_q)²].',
        source: 'egyoldalrol_taplalt.pdf, 7–8. o.; sugaras_szgterv.pdf, 10., 14. o.'
      },
      {
        topicId: 9,
        name: 'Sugaras hálózat ekvivalens vezetékhossza (λ)',
        html: 'λ = <span class="frac"><span class="num">∑ <i>I</i><sub>k</sub> <i>l</i><sub>k</sub></span><span class="den">∑ <i>I</i><sub>k</sub></span></span> = <span class="frac"><span class="num"><i>I</i><sub>1</sub> <i>L</i><sub>1</sub> + <i>I</i><sub>2</sub> <i>L</i><sub>2</sub></span><span class="den"><i>I</i><sub>1</sub> + <i>I</i><sub>2</sub></span></span>',
        desc: 'Végigfutó keresztmetszet elve (A_0 = A_1 + A_2) és azonos végponti feszültségek (U_1 = U_2) mellett. (Hivatalos 4. vizsgakérdés!)',
        source: 'sugaras_szgterv.pdf, 6. o.; szgterv_vizsgaminta.pdf, 1. o.'
      },
      {
        topicId: 9,
        name: 'Melegedési ellenőrzés és ÁÜTV kioldási feltételek',
        html: '<i>I</i><sub>m</sub> = <i>k</i><sub>1</sub> <i>k</i><sub>2</sub> <i>k</i><sub>3</sub> <i>I</i><sub>A</sub> ≥ <i>I</i><sub>üzemi</sub> &nbsp;;&nbsp; TN: <i>Z</i><sub>H</sub> ≤ <span class="frac"><span class="num"><i>U</i><sub>f</sub></span><span class="den"><i>I</i><sub>α</sub></span></span> &nbsp;;&nbsp; TT (ÁVK): <i>R</i><sub>A</sub> · Δ<i>I</i><sub>n</sub> ≤ 50 V',
        desc: 'I_α = α·I_n (B:5, C:10, D:20 0,4 s-hez; ÁVK: ΔI_n). Hurokmérés: R_h = R_t·(U_0 − U_t)/U_t.',
        source: 'sugaras_szgterv.pdf, 11. o.; szgterv_lakas.pdf, 15–22. o.; autv.pdf, 62–69. o.'
      },
      {
        topicId: 10,
        name: 'Fázisjavítás (P = áll. és S = áll.)',
        html: '<i>P</i> = áll.: <i>Q</i><sub>C</sub> = <i>P</i>(tg φ<sub>1</sub> − tg φ<sub>2</sub>) &nbsp;;&nbsp; <i>S</i> = áll.: Δ<i>P</i> = <i>P</i><sub>1</sub>(<span class="frac"><span class="num">cos φ<sub>2</sub></span><span class="den">cos φ<sub>1</sub></span></span> − 1)',
        desc: 'Egyedi fázisjavítás csökkenti legjobban a belső feszültségesést (motor max. 90% üresjárási meddő).',
        source: 'fazisjav.pdf, 13–17. o.'
      },
      {
        topicId: 10,
        name: 'Felharmonikusok: PF, torzítási teljesítmény és THD',
        html: '<i>PF</i> = <span class="frac"><span class="num"><i>P</i></span><span class="den"><i>S</i></span></span> &nbsp;;&nbsp; <i>D</i> = √(<i>S</i>² − <i>P</i>² − <i>Q</i>²) &nbsp;;&nbsp; <i>THD</i><sub>y</sub> = <span class="frac"><span class="num">√(<i>y</i><sub>2</sub>² + <i>y</i><sub>3</sub>² + …)</span><span class="den"><i>y</i><sub>1</sub></span></span>',
        desc: 'Nullavezetőben 3. harmonikus összeadódik (I_N = 3·I_3.harm). Ökölszabály: +50% fázis, 2× N.',
        source: 'Felharm.pdf, 4., 8–10., 13–14. o.'
      },
      {
        topicId: 10,
        name: 'Földelés és villám-csatolások',
        html: '<i>R</i><sub>F</sub> = <span class="frac"><span class="num">ρ</span><span class="den">2π<i>r</i></span></span> &nbsp;;&nbsp; <i>u</i><sub>vez</sub> = <i>i R</i><sub>F</sub> &nbsp;;&nbsp; <i>u</i><sub>ind</sub> = <i>M</i> <span class="frac"><span class="num">d<i>i</i><sub>v</sub></span><span class="den">d<i>t</i></span></span> &nbsp;;&nbsp; <i>u</i><sub>kap</sub> = <span class="frac"><span class="num"><i>C</i><sub>v</sub></span><span class="den"><i>C</i><sub>F</sub></span></span> <i>u</i><sub>v</sub>',
        desc: 'Félgömb földelő: J = i/(2πx²), E = Jρ; impulzus-ellenállás: R_imp = u_max/i_max.',
        source: 'villved2.pdf, 28–33., 41–45. o.'
      },
      {
        topicId: 12,
        name: 'Villámvédelmi kockázatelemzés (MSZ EN 62305-2) és védőszög',
        html: '<i>R</i><sub>X</sub> = <i>N</i><sub>X</sub> · <i>P</i><sub>X</sub> · <i>L</i><sub>X</sub> &nbsp;;&nbsp; <i>N</i><sub>D</sub> = <i>N</i><sub>g</sub> · <i>A</i><sub>d</sub> · <i>C</i><sub>d</sub> · 10<sup>−6</sup> &nbsp;;&nbsp; tg α = <span class="frac"><span class="num"><i>x</i></span><span class="den"><i>h</i></span></span>',
        desc: 'Védelem kell, ha R > R_T (R1: 10⁻⁵, R2/R3: 10⁻³ 1/év). MSZ 274 eredő áramút: 1/l_E = Σ(1/l_i).',
        source: 'Villved1-62305_risk.pdf, 18–19., 41., 43., 46. o.; villved2.pdf, 13., 22. o.'
      }
    ],

    acronyms: [
      { abbr: 'CIM', full: 'Computer Integrated Manufacturing', hu: 'Számítógéppel integrált gyártás', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'CAE', full: 'Computer Aided Engineering', hu: 'Számítógéppel segített mérnöki munka', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'CAD', full: 'Computer Aided Design', hu: 'Számítógéppel segített tervezés', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'CAM', full: 'Computer Aided Manufacturing', hu: 'Számítógéppel segített gyártás', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'CAPP', full: 'Computer Aided Process Planning', hu: 'Számítógéppel segített folyamattervezés', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'CAT', full: 'Computer Aided Testing', hu: 'Számítógéppel segített mérés / ellenőrzés', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'CAS', full: 'Computer Aided Scheduling', hu: 'Számítógéppel segített ütemezés', source: 'szgterv_Bevezetes.pdf, 6. o.' },
      { abbr: 'ÁVK / RCD / FI', full: 'Residual Current Device', hu: 'Áram-védőkapcsoló (hibavédelem, alapvédelemben csak kiegészítő)', source: 'autv.pdf, 38., 44. o.' },
      { abbr: 'EPH', full: 'Egyenpotenciálra hozó hálózat', hu: 'Fémtestek, csövek, PE összekötése potenciálkülönbség ellen', source: 'autv.pdf, 45., 60. o.' },
      { abbr: 'TN / TT / IT', full: 'Terre–Neutre / Terre–Terre / Isolé–Terre', hu: 'Hálózati földelési rendszerek (testzárlati áram: TN > TT > IT)', source: 'autv.pdf, 48–72. o.' },
      { abbr: 'SELV / PELV / FELV', full: 'Safety / Protective / Functional Extra Low Voltage', hu: 'Törpefeszültségű rendszerek (SELV földeletlen, PELV földelt)', source: 'autv.pdf, 45., 77. o.' },
      { abbr: 'UPS', full: 'Uninterruptible Power Supply', hu: 'Szünetmentes tápegység (I. kategória, elektronikus + kézi bypass)', source: 'Betaplalas.pdf, 9–10. o.' },
      { abbr: 'PF / THD', full: 'Power Factor / Total Harmonic Distortion', hu: 'Teljesítménytényező (P/S) / Teljes harmonikus torzítás', source: 'Felharm.pdf, 8–9. o.' },
      { abbr: 'LPS / LPL / LPZ', full: 'Lightning Protection System / Level / Zone', hu: 'Villámvédelmi rendszer / szint (I–IV) / zóna (0A, 0B, 1, 2)', source: 'Villved1-62305_risk.pdf, 22–26. o.' },
      { abbr: 'LEMP', full: 'Lightning Electromagnetic Impulse', hu: 'Villám elektromágneses impulzusa (belső rendszerek zavarforrása)', source: 'Villved1-62305_risk.pdf, 12., 22. o.' },
      { abbr: 'SPD', full: 'Surge Protective Device', hu: 'Túlfeszültség-védelmi eszköz (T1 szikraköz, T2 varisztor, T3 dióda)', source: 'villved2.pdf, 52–66. o.' },
      { abbr: 'MF', full: 'Maintenance Factor', hu: 'Világítási karbantartási tényező (p = 1/MF avulási tényező)', source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 15., 26. dia' },
      { abbr: 'DXF', full: 'Drawing Exchange Format', hu: 'ASCII szöveges CAD adatcsere-formátum (HEADER, TABLES, BLOCKS, ENTITIES)', source: 'dxf_alapok.pdf, 3–5., 12., 14–15. o.' },
      { abbr: 'EE / CE / EI / BA / PI / FE', full: 'WSCAD SUITE X modulok', hu: 'Áramút / Szekrény / Installáció / Épületautomatika / P+I / Fluid', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 68. o.' }
    ],

    deviceCodes: [
      { code: 'A', name: 'Egységek, részegységek', examples: 'Erősítők, lézerek, PLC modulok, összetett elektronikai egységek', source: 'szgterv_Keszulekjelolesek.pdf, 2. o.' },
      { code: 'B', name: 'Villamos és nem villamos mennyiségek átalakítói', examples: 'Hőelem, fotocella, tachométer, közelítéskapcsoló, mikrofon, hangszóró, PTC', source: 'szgterv_Keszulekjelolesek.pdf, 3. o.' },
      { code: 'C', name: 'Kondenzátorok', examples: 'Fázisjavító, szűrő, csatoló kondenzátorok', source: 'szgterv_Keszulekjelolesek.pdf, 4. o.' },
      { code: 'D', name: 'Digitális technika (bináris elemek)', examples: 'Kombinatív kapuk, késleltetők, tárolók, regiszterek, bistabil/monostabil elemek', source: 'szgterv_Keszulekjelolesek.pdf, 5–6. o.' },
      { code: 'E', name: 'Különböző készülékek és egységek', examples: 'Világítóberendezések (lámpatestek E1–E3), fűtőberendezések, egyéb', source: 'szgterv_Keszulekjelolesek.pdf, 7. o.; szgterv_vizsgaminta.pdf, 2. o.' },
      { code: 'F', name: 'Védelmi készülékek', examples: 'Olvadóbiztosítók, túlfeszültség-levezetők/korlátozók, hőkioldók (WS-CAD: kismegszakító/ÁVK)', source: 'szgterv_Keszulekjelolesek.pdf, 8. o.' },
      { code: 'G', name: 'Generátorok, áramellátó berendezések', examples: 'Forgó generátor, akkumulátortelep, oszcillátor, tápegység', source: 'szgterv_Keszulekjelolesek.pdf, 9. o.' },
      { code: 'H', name: 'Jelzőkészülékek', examples: 'Optikai és akusztikus jelzők: jelzőlámpa, csengő, zümmögő, sziréna, kürt', source: 'szgterv_Keszulekjelolesek.pdf, 10. o.' },
      { code: 'K', name: 'Kontaktorok, relék', examples: 'Teljesítménykontaktor, mágneskapcsoló, segédrelé, időrelé, Reed-relé (WS-CAD: digitális áramkörök, PLC is)', source: 'szgterv_Keszulekjelolesek.pdf, 11. o.; WSCAD_SUITE_X_Elso_lepesek.pdf, 43–49. o.' },
      { code: 'L', name: 'Induktivitások', examples: 'Tekercsek, fojtótekercsek', source: 'szgterv_Keszulekjelolesek.pdf, 12. o.' },
      { code: 'M', name: 'Motorok', examples: 'Egy- és háromfázisú villamos motorok (-M1..-M3)', source: 'szgterv_Keszulekjelolesek.pdf, 13. o.; WSCAD_SUITE_X_Elso_lepesek.pdf, 35–39. o.' },
      { code: 'N', name: 'Erősítők, szabályozók', examples: 'Analóg vezérlők/szabályozók, számítástechnikai eszközök', source: 'szgterv_Keszulekjelolesek.pdf, 14. o.' },
      { code: 'O', name: 'Működtető, kiegészítő elemek', examples: 'Nyomógombos, kulcsos, forgókaros mechanikus működtetők', source: 'szgterv_Keszulekjelolesek.pdf, 15. o.' },
      { code: 'P', name: 'Mérőműszerek, vizsgálóberendezések', examples: 'Kijelzők, számlálók, impulzusadók, órák (WS-CAD: jelzőlámpa is)', source: 'szgterv_Keszulekjelolesek.pdf, 16–17. o.' },
      { code: 'Q', name: 'Erősáramú kapcsolókészülékek', examples: 'Megszakítók, főkapcsolók, szakaszolók, motorvédő megszakítók', source: 'szgterv_Keszulekjelolesek.pdf, 18. o.' },
      { code: 'R', name: 'Ellenállások', examples: 'Alapjel-, fűtő-, mérősönt ellenállások, potenciométerek', source: 'szgterv_Keszulekjelolesek.pdf, 19. o.' },
      { code: 'S', name: 'Kapcsolók, választókapcsolók', examples: 'Vezérlőkapcsoló, nyomógomb, VÉSZ-KI, határ- és végálláskapcsolók', source: 'szgterv_Keszulekjelolesek.pdf, 20–21. o.' },
      { code: 'T', name: 'Transzformátorok', examples: 'Teljesítménytranszformátorok, áram- és feszültségváltók', source: 'szgterv_Keszulekjelolesek.pdf, 22. o.' },
      { code: 'U', name: 'Modulátorok, átalakítók', examples: 'Inverter, frekvenciaváltó, mérőátalakító, demodulátor', source: 'szgterv_Keszulekjelolesek.pdf, 23. o.' },
      { code: 'V', name: 'Csövek, félvezetők', examples: 'Elektroncső, dióda, tranzisztor, tirisztor, egyenirányító híd', source: 'szgterv_Keszulekjelolesek.pdf, 24–25. o.' },
      { code: 'W', name: 'Átviteli vonalak, kábelek, antennák', examples: 'Huzalok, kábelek (-W1), gyűjtősínek, üreges vezetők, antennák', source: 'szgterv_Keszulekjelolesek.pdf, 26–28. o.; WSCAD_SUITE_X_Elso_lepesek.pdf, 41–42. o.' },
      { code: 'X', name: 'Sorkapcsok, csatlakozók, dugaljak', examples: 'Sorkapocslécek (-X1), dugaszolóaljzatok (X1–X6), UTP csatlakozók (Xu1–Xu4)', source: 'szgterv_Keszulekjelolesek.pdf, 29–30. o.; szgterv_vizsgaminta.pdf, 2. o.' },
      { code: 'Y', name: 'Villamosan működtetett mechanikus eszközök', examples: 'Fékek, kuplungok, mágnesszelepek (sűrített levegő)', source: 'szgterv_Keszulekjelolesek.pdf, 31–32. o.' },
      { code: 'Z', name: 'Lezárások, szűrők, kiegyenlítők', examples: 'Kábelkiegyenlítők, kristályszűrők, korlátozók', source: 'szgterv_Keszulekjelolesek.pdf, 33. o.' }
    ],

    standards: [
      { id: 'MSZ 2364 / MSZ HD 60364', area: 'Épületek villamos berendezéseinek létesítése (4-41 ÁÜTV, 430 túláram, 443 túlfesz., 520 kábelek, 540 földelés, 610 ellenőrzés, 7xx különleges helyiségek)', source: 'szgterv_Bevezetes.pdf, 24. o.; autv.pdf, 45. o.' },
      { id: 'MSZ EN 60617-2..12:2000', area: 'Villamos rajzjelek', source: 'szgterv_Bevezetes.pdf, 34. o.' },
      { id: 'MSZ EN 61346-1..2:2000/:2001', area: 'Strukturálási alapelvek és referenciajelölések (készülékjelölések A–Z)', source: 'szgterv_Bevezetes.pdf, 35. o.; szgterv_Keszulekjelolesek.pdf, 1. o.' },
      { id: 'MSZ EN ISO 5457:2000 (+A1:2010)', area: 'Műszaki rajzlapok méretei, kerete (20/10 mm), feliratmező, referenciaháló', source: 'szgterv_tervrajzok_alapjai.pdf, 12. o.' },
      { id: 'MSZ ISO 3098', area: 'Műszaki rajzok szabványbetűi (h = 2,5 .. 20 mm)', source: 'szgterv_tervrajzok_alapjai.pdf, 28. o.' },
      { id: 'MSZ EN 60529:2001', area: 'Burkolatok védettségi fokozatai (IP-kód)', source: 'szgterv_Bevezetes.pdf, 26. o.' },
      { id: 'MSZ EN 60446:2000', area: 'Vezetők azonosítása színekkel és számokkal', source: 'szgterv_Bevezetes.pdf, 26. o.' },
      { id: 'MSZ EN 60898-1 / 60947', area: 'Háztartási kismegszakítók (60898) / Ipari kapcsolókészülékek, kontaktorok, motorvédők (60947)', source: 'szgterv_Bevezetes.pdf, 26. o.' },
      { id: 'MSZ EN 61000', area: 'Elektromágneses összeférhetőség (EMC)', source: 'szgterv_Bevezetes.pdf, 26. o.' },
      { id: 'MSZ EN 61140 / IEC 60479', area: 'Áramütés elleni védelem közös szempontjai / Villamos áram élettani hatásai', source: 'szgterv_Bevezetes.pdf, 26. o.; autv.pdf, 4–12. o.' },
      { id: 'IEC 60038', area: 'Névleges feszültségek', source: 'szgterv_Bevezetes.pdf, 24. o.' },
      { id: 'MSZ EN 62305-1..4', area: 'Norma szerinti villámvédelem (1: elvek, 2: kockázat, 3: fizikai kár, 4: elektronika)', source: 'Villved1-62305_risk.pdf, 2. o.' },
      { id: 'MSZ 274', area: 'Nem norma szerinti villámvédelem (R/M/T/K/S → V/L/F fokozatok, rendeletbe emelve)', source: 'szgterv_Bevezetes.pdf, 29. o.; villved2.pdf, 2–9. o.' },
      { id: 'MSZ EN 13201-1..5:2015', area: 'Szabadtéri és közvilágítás (M1–M6, C osztályok)', source: 'vilagtas_12_ea_Tervezesi_alapok_1_handout.pdf, 1., 15., 17–23. dia' },
      { id: 'CIE 97:2005 / CIE 154:2003', area: 'Világítási karbantartási tényező (MF) beltéren (97) és kültéren (154)', source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 15., 26. dia' }
    ],

    docParts: [
      {
        group: 'Alapfogalom',
        item: 'Rajzdokumentáció és az információábrázolás 7 formája',
        detail: 'Valamely létesítmény vagy termék rajzainak és jegyzékeinek összessége. 4 információterület: Funkció, Elhelyezés, Műszaki adatok, Csatlakozások (megjelenési mód: vázlat, táblázat, képi alak; papíron vagy adathordozón). 7 ábrázolási forma: 1. Képi forma, 2. Tervrajz, 3. Funkcionális vázlat, 4. Térkép, 5. Diagram, 6. Táblázat/jegyzék, 7. Szöveges forma.',
        source: 'szgterv_tervrajzok_alapjai.pdf, 2. o.; szgterv_Rendszerrajz.pdf, 6–8. o.'
      },
      {
        group: 'Tervrajzok',
        item: '3 fő rajztípus és az 5 vázlatfajta',
        detail: '3 fő rajztípus: Elvi vázlat (blokkvázlat, folyamatábra), Kapcsolási rajz (egyvonalas, többvonalas, áramút terv), Elrendezési rajz (térbeli elrendezés). 5 vázlatfajta: 1. Blokkvázlat (strukturális), 2. Működési vázlat („állapotábra”), 3. Elvi vázlat (elemek és kapcsolataik, működés), 4. Kapcsolási rajz (alkatrészek csatlakozásai és összekötései), 5. Bekötési rajz (gyártmány külső csatlakozásai).',
        source: 'szgterv_Rendszerrajz.pdf, 3–4. o.'
      },
      {
        group: '4 dokumentumosztály (1.)',
        item: 'Funkcionális dokumentumok',
        detail: 'Áttekintő vázlat, tömbvázlat, hálózattérkép, működési vázlat, logikai vázlat, egyenértékű áramköri vázlat (Norton/Thevenin), működési / sorrendi / idősorrend diagram, áramköri vázlat, csatlakozó kapcsok vázlata, programvázlat.',
        source: 'szgterv_Rendszerrajz.pdf, 13–14. o.'
      },
      {
        group: '4 dokumentumosztály (2.)',
        item: 'Elhelyezési dokumentumok',
        detail: 'Helyszínrajz, szerelési rajz (hol kell szerelni), szerelési vázlat (alkatrészek összeköttetései), részegységrajz (térbeli helyzet), elrendezési rajz (pl. RACK szekrény elrendezés).',
        source: 'szgterv_Rendszerrajz.pdf, 13., 16. o.'
      },
      {
        group: '4 dokumentumosztály (3.)',
        item: 'Kapcsolási dokumentumok',
        detail: 'Kapcsolási vázlat, egység kapcsolási vázlata, összekapcsolási vázlat, csatlakozókapcsok vázlata, kábelvázlat.',
        source: 'szgterv_Rendszerrajz.pdf, 13., 18. o.'
      },
      {
        group: '4 dokumentumosztály (4.)',
        item: 'Műszaki kiegészítő dokumentáció',
        detail: 'Darabjegyzék, létesítményleírás, üzembehelyezési útmutató, üzembehelyezési leírás, karbantartási útmutató.',
        source: 'szgterv_Rendszerrajz.pdf, 13., 20. o.'
      },
      {
        group: 'Jegyzék',
        item: 'Darabjegyzék (11 adatmező)',
        detail: 'A műszaki kiegészítő dokumentáció alapvető jegyzéke; 11 eleme: Tétel, Elhelyezés, Megnevezés, Hivatkozás, Típus, Műszaki adatok, Tömeg, Alkatrész szám, Mennyiség, CD, Megjegyzés.',
        source: 'szgterv_Rendszerrajz.pdf, 20–21. o.'
      },
      {
        group: 'Rajzlap és azonosítás',
        item: 'Feliratmező és rajzlap-követelmények (MSZ EN ISO 5457)',
        detail: 'Kötelező rajzlapelemek: feliratmező (A4 hajtogatáskor kifelé nézzen), rajzkeret (bal 20 mm, többi 10 mm; 0,7 mm folytonos vonal), központjelek; opcionális: irányjelek, vágási jelek, metrikus referencia beosztás, referenciaháló (d = 50 mm; I és O tilos). Feliratmező részei: Azonosító mező (a: nyilvántartási/rajzszám, b: rajz megnevezése/címe, c: törvényes tulajdonos neve) + Kiegészítő információk (jel: méretarány/mértékegység/vetítés; műszaki: kapcsolódó szabványok; adminisztrációs: dátum, aláírás, példány).',
        source: 'szgterv_tervrajzok_alapjai.pdf, 12., 16–26. o.'
      },
      {
        group: 'Írásbeli dokumentáció',
        item: 'Műszaki leírás',
        detail: 'A műszaki kommunikáció írásbeli nyelvi csatornájának része, a 6. témakör szerinti tervdokumentáció alapvető szöveges dokumentációrésze.',
        source: 'kerdessor.pdf, 1. o.; szgterv_Bevezetes.pdf, 3., 12. o.'
      },
      {
        group: 'Írásbeli dokumentáció',
        item: 'Tervezői nyilatkozat és műbizonylatok',
        detail: 'A 6. témakör (Tervdokumentáció részei) szerinti írásbeli dokumentációrészek a műszaki leírás, tervrajzok, mérési jegyzőkönyvek és a kiviteli terv mellett.',
        source: 'kerdessor.pdf, 1. o.; szgterv_Bevezetes.pdf, 3. o.'
      },
      {
        group: 'Ellenőrzés',
        item: 'Mérési jegyzőkönyvek (MSZ 2364-610:2003)',
        detail: 'A műszaki kommunikáció írásbeli csatornájához tartozó ellenőrző dokumentumok (MSZ 2364-610:2003 — Első ellenőrzés). Főbb ellenőrző mérések: hurokellenállás/hurokimpedancia mérés (R_h = R_t · (U_0 − U_t)/U_t; Z_H), földelési ellenállás mérés (R = U/I) és 4 szondás talaj fajlagos ellenállás mérés (ρ = (u/i) · 1/(2πa)).',
        source: 'szgterv_Bevezetes.pdf, 12., 24. o.; autv.pdf, 69–71. o.'
      },
      {
        group: 'Tervfázisok',
        item: 'Kiviteli terv és Megvalósulási terv',
        detail: 'Kiviteli terv: a 6. témakör szerinti tervdokumentáció része. Megvalósulási terv: a ténylegesen elkészült villamos berendezés állapotát rögzítő dokumentáció (pl. lakás esettanulmány: elosztótábla, sínkiosztás, kötődobozok, kapcsolási rajz, nyomvonalrajz).',
        source: 'kerdessor.pdf, 1. o.; szgterv_Bevezetes.pdf, 3. o.; szgterv_lakas.pdf, 1–2., 7–14., 24–28. o.'
      }
    ],

    wscadPlans: [
      { group: 'Szakági modul (EE)', item: 'Áttekintő kapcsolási rajz és Áramútterv', detail: 'Több- és egyvonalas kapcsolások, automatikus kereszthivatkozás (/lap.sáv), érintkezőtükör, célhuzalozás, megszakítási nyilak.', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 22., 49–55., 67–68., 70–71. o.; Szekrényterv készítése.pdf, 2. o.' },
      { group: 'Szakági modul (CE)', item: 'Szekrényterv (2D és 3D)', detail: 'Szekrény (pl. Rittal AE 1060600), szerelőlap (Rittal AE 1060), kalapsín (DELTA 181-47200 / TS 35×15 mm), áramútterv készülékeinek cikkszámos 2D/3D elhelyezése az Anyagböngészőből (3D-ben Z-koordináta ellenőrzésével).', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 22., 68. o.; Szekrényterv készítése.pdf, 3–12. o.' },
      { group: 'Szakági modul (EI)', item: 'Installációs terv (alaprajzi nyomvonal)', detail: 'Meglévő (AutoCAD / DXF) alaprajz betöltése háttérfóliára (letiltható), szerelvények beépítési magassággal (300/1050/2200/2500 mm), kábelezés és kábelhossz-számítás.', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 9., 22., 68. o.; installacios_terv.pdf, 2., 8–13. o.; dxf_alapok.pdf, 2–3. o.' },
      { group: 'Szakági modul (BA / PI / FE)', item: 'Épületautomatika, P+I, Fluid terv', detail: 'Épületautomatizálási (BA), csővezeték-műszerezési (PI) és hidraulika/pneumatika (FE) tervlapok.', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 22., 67. o.; Szekrényterv készítése.pdf, 2. o.' },
      { group: 'Adminisztrációs lapok', item: 'Fedlap, Tartalomjegyzék, Változáslista, Grafika', detail: 'Automatikusan frissülő projekt-áttekintő és revíziós lapok.', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 22., 56–58. o.; Szekrényterv készítése.pdf, 2., 11. o.' },
      { group: 'Automatikus kiértékelés', item: 'Készüléklista, Készülékterv, Anyaglista', detail: 'Készüléklista (alkatrészek kivezetései és csatlakozásai), Készülékterv (egyszerű grafikus ábrázolás), Anyaglista (cikkszámok, gyártók és darabszámok automatikus kigyűjtése beszerzéshez).', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 56., 58–59. o.; szgterv_wscad_gyak_1.pdf, 2. o.' },
      { group: 'Automatikus kiértékelés', item: 'Sorkapocsterv és Grafikus sorkapocsterv', detail: 'Minden sorkapocsléc belső és külső bekötéseinek táblázatos és grafikus rajza.', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 56., 59., 61. o.; szgterv_wscad_gyak_1.pdf, 2. o.' },
      { group: 'Automatikus kiértékelés', item: 'Kábellista, Kábelterv, Grafikus kábelterv', detail: 'Kábeltípusok, érszámok, cél- és kiindulópontok, számított kábelhosszak.', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 56., 60., 62. o.; installacios_terv.pdf, 2. o.' },
      { group: 'Automatikus kiértékelés', item: 'PLC-terv, Csatlakozóterv, Huzalozási terv', detail: 'PLC-terv (tervjel, I/O csatornák, kommentár- és szimbólumszövegek), Csatlakozóterv (dugók és hüvelyek a csatlakoztatott komponensekkel), Huzalozási terv (összes vezeték 1. és 2. céllal, csatlakozásnévvel, keresztmetszettel, érszínnel és -hosszal).', source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 43–49., 56., 59–60. o.; szgterv_wscad_gyak_1.pdf, 2. o.' }
    ]
  };
})();
