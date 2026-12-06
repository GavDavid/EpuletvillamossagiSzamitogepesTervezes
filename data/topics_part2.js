(function () {
  'use strict';
  var T = window.EXAM_DATA.topics;

  T.push(
    // ==================== TÉMAKÖR 5 ====================
    {
      id: 5,
      title: '5. Épületvillamossági tervdokumentáció számítógéppel segített készítése - áttekintés (WS-CAD).',
      shortTitle: 'WS-CAD modulok & tervfajták',
      summary: 'A WSCAD SUITE X 6 mérnöki modulja, az intelligens objektumalapú tervezés elve, az automatikusan generált kiértékelési listák és kezelési alapok.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'WSCAD_SUITE_X_Elso_lepesek.pdf (1., 8–71. o.)',
        'szgterv_wscad_gyak_1.pdf (1–2. o.)',
        'Szekrényterv készítése.pdf (1–12. o.)',
        'installacios_terv.pdf (1–14. o.)',
        'WSCAD_telepites.pdf (1–8. o.)',
        'Kapcsolási vázlat készítése WS-CAD-ben.pptx (1–11. dia)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'A WSCAD SUITE X hat modulja és objektumalapú működési elve',
          source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 15–16., 26–68. oldal; Szekrényterv készítése.pdf, 2. oldal; installacios_terv.pdf, 2. oldal',
          html:
            '<p>A WS-CAD <strong>nem puszta rajzolóprogram</strong>: a szimbólumok mögött valós <strong>cikkszámmal, fizikai méretekkel, 3D modellel és villamos adatokkal rendelkező objektumok</strong> állnak. Ez lehetővé teszi az automatikus számozást, kereszthivatkozásokat (<code>/lap.sáv</code>, érintkezőtükör), célhuzalozást, PLC fő-/mellékelem szinkronizálást és a listák automatikus generálását.</p>' +
            '<table class="data-table">' +
              '<thead><tr><th>Modul rövidítése</th><th>Teljes neve</th><th>Milyen terv készül vele?</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>EE</strong></td><td>Electrical Engineering</td><td>Áramútterv (kapcsolási vázlat), áttekintő kapcsolási rajz</td></tr>' +
                '<tr><td><strong>CE</strong></td><td>Cabinet Engineering</td><td>Elosztószekrény-terv (2D elrendezés és 3D szekrénynézet)</td></tr>' +
                '<tr><td><strong>EI</strong></td><td>Electrical Installation</td><td>Installációs terv (épület alaprajzi villamos nyomvonal- és szerelvényterv, kábelhossz-számítással)</td></tr>' +
                '<tr><td><strong>BA</strong></td><td>Building Automation</td><td>Épületautomatizálási terv</td></tr>' +
                '<tr><td><strong>PI</strong></td><td>P&amp;I Diagram</td><td>Csővezeték- és műszerezési folyamatábra</td></tr>' +
                '<tr><td><strong>FE</strong></td><td>Fluid Engineering</td><td>Fluidtechnikai (hidraulikai / pneumatikai) terv</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>Fontos WS-CAD kezelési billentyűk (15–16. o.):</strong> <code>F1</code> súgó, <code>F2/F3</code> zoom, <code>F4</code> teljes lap, <code>F5</code> pontbefogás, <code>F6</code> orto, <code>F7</code> raszter, <code>F10</code> automatikus összekötés, <code>F11</code> képernyő frissítés, <code>F12</code> keret. Installációs tervben a szerelvények <strong>beépítési magasságát</strong> (installációs zóna: kapcsoló 1050 mm, dugalj 300 mm, elágazódoboz 2200 mm, lámpa 2500 mm/mennyezet) a program a pontos <strong>kábelhossz-számításhoz</strong> használja fel (<code>installacios_terv.pdf</code>, 2., 7–13. o.).</p>'
        },
        {
          heading: 'WS-CAD projektstruktúra és automatikusan generált kiértékelési listák',
          source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 56–62. oldal',
          html:
            '<p>A Projektböngészőben a manuálisan szerkesztett tervlapok mellett a WS-CAD az adatbázisból <strong>automatikusan generálja</strong> a teljes kiviteli mellékletet:</p>' +
            '<ul>' +
              '<li><strong>Adminisztrációs és grafikus lapok:</strong> Fedlap, Tartalomjegyzék, Változáslista, Grafika.</li>' +
              '<li><strong>Műszaki tervlapok:</strong> Áttekintő kapcsolási rajz, Áramútterv, Fluid, P+I Diagram, Szekrényterv, Installációs terv, Automatizálási terv.</li>' +
              '<li><strong>Automatikus kiértékelési listák és tervek:</strong> <em>Készüléklista</em>, <em>Készülékterv</em>, <em>Anyaglista</em> (rendelési/cikkszámokkal), <em>PLC-terv</em>, <em>Sorkapocsterv</em> és <em>Grafikus sorkapocsterv</em>, <em>Csatlakozóterv</em>, <em>Kábellista</em>, <em>Kábelterv</em> és <em>Grafikus kábelterv</em>, valamint <em>Huzalozási terv</em>.</li>' +
            '</ul>',
          tip: 'Az 5. témakör kék kérdésénél külön sorold fel a 6 tervezési modult (EE, CE, EI, BA, PI, FE) ÉS az automatikusan generált kiértékeléseket (anyaglista, sorkapocsterv, kábelterv, PLC-terv, huzalozási terv, tartalomjegyzék)!'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-5',
          question: 'Tekintse át, milyen tervfajták készítése végezhető a WS-CAD segítségével!',
          source: 'kerdessor.pdf, 1. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 1., 56–68. oldal; Szekrényterv készítése.pdf, 2. oldal; installacios_terv.pdf, 2. oldal',
          checklist: [
            'Objektumalapú (cikkszámos, 3D paraméteres) adatbázis-tervezés elve — minden terv ugyanabból az adatmodellből táplálkozik',
            '6 szakági modul: EE (Áramútterv / kapcsolási rajz), CE (2D/3D Szekrényterv), EI (Installációs alaprajzi terv), BA (Épületautomatizálás), PI (P+I diagram), FE (Fluid: hidraulika/pneumatika)',
            'Adminisztrációs lapok: Fedlap, Tartalomjegyzék, Változáslista, Grafika',
            'Automatikusan generált listák és kiértékelések: Készüléklista/Készülékterv, Anyaglista, PLC-terv, (Grafikus) Sorkapocsterv, Csatlakozóterv, Kábellista / (Grafikus) Kábelterv, Huzalozási terv',
            'Automatikus funkciók: kereszthivatkozás (/lap.sáv), érintkezőtükör, célhuzalozás, beépítési magasságon alapuló kábelhossz-számítás'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Alapelv:</strong> A WSCAD SUITE X integrált adatbázis-alapú tervezőrendszer, amelyben a rajzelemekhez cikkszám, fizikai méret és 3D modell tartozik; így a kapcsolási rajzból az elrendezési és lista-dokumentumok automatikusan és konzisztensen generálhatók.</li>' +
              '<li><strong>Tervezési modulok (6 szakág):</strong>' +
                '<ul>' +
                  '<li><strong>EE (Electrical Engineering):</strong> Áttekintő kapcsolási rajz és részletes Áramútterv (automatikus kereszthivatkozással, érintkezőtükörrel, célhuzalozással).</li>' +
                  '<li><strong>CE (Cabinet Engineering):</strong> Elosztószekrény-terv 2D és 3D nézetben (szerelőlap, kalapsínek, készülékek ütközésmentes elhelyezése).</li>' +
                  '<li><strong>EI (Electrical Installation):</strong> Épület alaprajzi installációs és nyomvonalterv (meglévő AutoCAD háttérfólián vagy saját falakkal, beépítési magasságokkal és automatikus kábelhossz-számítással).</li>' +
                  '<li><strong>BA (Building Automation):</strong> Épületautomatizálási tervek.</li>' +
                  '<li><strong>PI (P&amp;I Diagram):</strong> Csővezeték- és műszerezési diagramok.</li>' +
                  '<li><strong>FE (Fluid Engineering):</strong> Hidraulikai és pneumatikai kapcsolási rajzok.</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Automatikusan generált kiértékelések és dokumentációs lapok:</strong> Fedlap, Tartalomjegyzék, Változáslista, Készüléklista és Készülékterv, Anyaglista, PLC-terv, Sorkapocsterv és Grafikus sorkapocsterv, Csatlakozóterv, Kábellista, Kábelterv és Grafikus kábelterv, valamint Huzalozási terv.</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 6 ====================
    {
      id: 6,
      title: '6. A dokumentáció részei: műszaki leírás, tervezői nyilatkozat, tervrajzok, műbizonylatok, mérési jegyzőkönyvek, kiviteli terv, stb.',
      shortTitle: 'Tervdokumentáció részei',
      summary: 'A műszaki dokumentáció osztályozása (funkcionális, elhelyezési, kapcsolási, műszaki kiegészítő), az információábrázolás 7 formája, darabjegyzék elemei és az ellenőrző mérési jegyzőkönyvek.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'szgterv_Rendszerrajz.pdf (6–8., 13–21. o.)',
        'szgterv_tervrajzok_alapjai.pdf (2., 25–26. o.)',
        'szgterv_Bevezetes.pdf (12., 24. o.)',
        'autv.pdf (69–71. o.)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'A tervdokumentáció felépítése és az információábrázolás 7 formája',
          source: 'szgterv_Rendszerrajz.pdf, 6–8., 13–21. oldal; szgterv_tervrajzok_alapjai.pdf, 2., 25–26. oldal',
          html:
            '<p>A <strong>rajzdokumentáció</strong> valamely létesítmény vagy termék rajzainak és jegyzékeinek összessége. A műszaki dokumentáció az átadott információ tartalma szerint négy területre különül el: <strong>Funkció</strong>, <strong>Elhelyezés</strong>, <strong>Műszaki adatok</strong> és <strong>Csatlakozások</strong>; megjelenési módja lehet <em>vázlat</em>, <em>táblázat</em> vagy <em>képi alak</em> (papíron vagy elektronikus adathordozón).</p>' +
            '<p><strong>Az információábrázolás 7 formája (szgterv_Rendszerrajz.pdf, 7. o.):</strong></p>' +
            '<ol>' +
              '<li>Képi forma</li><li>Tervrajz</li><li>Funkcionális vázlat</li><li>Térkép</li><li>Diagram</li><li>Táblázat / jegyzék</li><li>Szöveges forma</li>' +
            '</ol>' +
            '<p><strong>A műszaki dokumentumok 4 fő osztálya (13–21. o.):</strong></p>' +
            '<table class="data-table">' +
              '<thead><tr><th>Osztály</th><th>Tipikus dokumentumok</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1. Funkcionális</strong></td><td>Áttekintő vázlat, tömbvázlat, működési vázlat, logikai vázlat, egyenértékű áramköri vázlat, idősorrend-diagram, áramköri vázlat, programvázlat</td></tr>' +
                '<tr><td><strong>2. Elhelyezési</strong></td><td>Helyszínrajz, szerelési rajz, szerelési vázlat, részegységrajz, elrendezési rajz</td></tr>' +
                '<tr><td><strong>3. Kapcsolási</strong></td><td>Kapcsolási vázlat, egység kapcsolási vázlata, összekapcsolási vázlat, csatlakozókapcsok vázlata, kábelvázlat</td></tr>' +
                '<tr><td><strong>4. Műszaki kiegészítő</strong></td><td><strong>Darabjegyzék</strong> (11 adatmező: Tétel, Elhelyezés, Megnevezés, Hivatkozás, Típus, Műszaki adatok, Tömeg, Alkatrész szám, Mennyiség, CD, Megjegyzés), létesítményleírás, üzembehelyezési útmutató, karbantartási útmutató</td></tr>' +
              '</tbody>' +
            '</table>'
        },
        {
          heading: 'Feliratmező, műszaki leírás, megvalósulási terv és mérési jegyzőkönyvek',
          source: 'szgterv_tervrajzok_alapjai.pdf, 25–26. oldal; szgterv_Bevezetes.pdf, 12., 24. oldal; szgterv_lakas.pdf, 1. oldal; autv.pdf, 69–71. oldal',
          html:
            '<ul>' +
              '<li><strong>Feliratmező részei (MSZ EN ISO 5457):</strong> <em>Azonosító mező</em> (a: rajzszám, b: cím, c: törvényes tulajdonos) + <em>Kiegészítő információk</em> (jel: méretarány/mértékegység/vetítés; műszaki: hivatkozott szabványok; adminisztrációs: dátum, aláírás, példányszám).</li>' +
              '<li><strong>Írásbeli dokumentumok:</strong> műszaki leírás, tervezői nyilatkozat, műbizonylatok, kiviteli terv és megvalósulási terv (az elkészült állapotot rögzítő terv, <code>szgterv_lakas.pdf</code> 1. o.).</li>' +
              '<li><strong>Mérési jegyzőkönyvek (MSZ 2364-610:2003 — első ellenőrzés, autv.pdf 69–71. o.):</strong>' +
                '<div class="formula-box">' +
                  '<span class="formula-label">Ellenőrző mérések összefüggései (autv.pdf, 69–71. o.):</span>' +
                  '<span class="math"><i>R</i><sub>h</sub> = <i>R</i><sub>t</sub> · <span class="frac"><span class="num"><i>U</i><sub>0</sub> − <i>U</i><sub>t</sub></span><span class="den"><i>U</i><sub>t</sub></span></span> &nbsp;|&nbsp; <i>R</i> = <span class="frac"><span class="num"><i>U</i></span><span class="den"><i>I</i></span></span> &nbsp;|&nbsp; ρ = <span class="frac"><span class="num"><i>u</i></span><span class="den"><i>i</i></span></span> · <span class="frac"><span class="num">1</span><span class="den">2π<i>a</i></span></span> <i>(4 szondás mérés, autv.pdf 71. o.)</i></span>' +
                '</div>' +
              '</li>' +
            '</ul>',
          tip: 'A kerdessor.pdf ehhez a témakörhöz NEM jelöl külön kék kifejtős kérdést, de tesztkérdések (pl. 4 dokumentumosztály, feliratmező elemei, 7 ábrázolási forma, hurokellenállás mérése) várhatók belőle!'
        }
      ],
      blueQuestions: []
    },

    // ==================== TÉMAKÖR 7 ====================
    {
      id: 7,
      title: '7. Tervfajták: energiaellátási hálózat, világítási hálózat, gyengeáramú hálózat, túlfeszültség- és zavarvédelem, stb. Nyomvonaltervek, vonalas kapcsolási rajzok, elosztószekrény, homlokképrajz.',
      shortTitle: 'Tervfajták & Betáplálás',
      summary: 'Az 5 vázlatfajta, az elhelyezési és kapcsolási tervek részletei, a 3 fokozatú nagyépületi energiaellátás (üzemi, szükség, UPS), nyomvonal- és homlokképrajzok.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'szgterv_Rendszerrajz.pdf (3–4., 14–19. o.)',
        'Betaplalas.pdf (1–10. o.)',
        'szgterv_lakas.pdf (5–14., 26–28. o.)',
        'Szekrényterv készítése.pdf (2–12. o.)',
        'installacios_terv.pdf (2–13. o.)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'Az 5 vázlatfajta és a rajztípusok rendszere',
          source: 'szgterv_Rendszerrajz.pdf, 3–4., 14–19. oldal',
          html:
            '<p>A villamos tervrajzok három fő csoportja az <strong>elvi vázlat</strong>, a <strong>kapcsolási rajz</strong> és az <strong>elrendezési rajz</strong>. Részletezettség szerint <strong>5 vázlatfajtát</strong> különítünk el:</p>' +
            '<ol>' +
              '<li><strong>Blokkvázlat:</strong> strukturális felépítés (fő egységek és összeköttetéseik).</li>' +
              '<li><strong>Működési vázlat:</strong> folyamatok és állapotábrák.</li>' +
              '<li><strong>Elvi vázlat:</strong> működési elv bemutatása (részletes kapocsszámok nélkül).</li>' +
              '<li><strong>Kapcsolási rajz:</strong> egy- vagy többvonalas áramútterv a tényleges villamos kapcsolatokkal.</li>' +
              '<li><strong>Bekötési rajz:</strong> fizikai bekötési pontok, sorkapcsok, érszínek és kábelezési sorrend.</li>' +
            '</ol>' +
            '<p><strong>Elhelyezési és nyomvonaltervek:</strong> a <em>helyszínrajz</em> az épület környezetét (betáplálás, külső nyomvonalak), a <em>szerelési / installációs nyomvonalterv</em> az alaprajzon mutatja külön fóliákon az <strong>erőátviteli</strong> (dugaljak, elosztó), a <strong>világítási</strong> és a <strong>gyengeáramú</strong> (UTP, telefon, antenna) hálózatot. Az <em>elrendezési / homlokképrajz</em> az elosztószekrény (vagy RACK) fizikai kiosztását ábrázolja elölnézetben / 3D-ben.</p>'
        },
        {
          heading: 'Energiaellátási betáplálás: családi ház, társasház és nagyépület',
          source: 'Betaplalas.pdf, 1–10. oldal; szgterv_lakas.pdf, 26–28. oldal',
          html:
            '<table class="data-table">' +
              '<thead><tr><th>Épülettípus</th><th>Jellemző betáplálási kialakítás</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Családi ház</strong></td><td>Szigetelt szabadvezetékes csatlakozás (ML/-30 szigetelt vezeték) vagy földkábeles bekötés a fogyasztásmérőhöz, majd mért fővezeték a főelosztóba. <strong>Csupasz szabadvezeték új létesítésnél tilos!</strong></td></tr>' +
                '<tr><td><strong>Társasház</strong></td><td>Főelosztó / méretlen fővezeték → <em>felszálló fővezeték</em> → szinti mérőszekrények → lakáselosztók; PEN vezető szétválasztása és EPH bekötése a főelosztónál.</td></tr>' +
                '<tr><td><strong>Nagyépület (3 ellátási kategória)</strong></td><td><strong>III. Üzemi ellátás</strong> (10/0,4 kV üzemi + tartalék transzformátor); <strong>II. Szükségellátás</strong> (dízelgenerátor 0,4 kV betáplálással); <strong>I. Szünetmentes ellátás</strong> (UPS + akkumulátor + elektronikus és kézi bypass ág). Hierarchia: kapcsolótéri főelosztó → talpponti elosztó → szinti alelosztók → fogyasztói leágazások; túlfeszültség-védelem és fázisjavító berendezés a főelosztónál.</td></tr>' +
              '</tbody>' +
            '</table>',
          tip: 'Nagyépületnél jegyezd meg a 3 szintű ellátási rendet: III. üzemi → II. szükség (dízelgenerátor) → I. szünetmentes (UPS + elektronikus és kézi bypass)!'
        }
      ],
      blueQuestions: []
    },

    // ==================== TÉMAKÖR 8 ====================
    {
      id: 8,
      title: '8. Energiaigény meghatározását elősegítő eszközök. Világítástechnikai tervezőprogramok. (pl. DiaLUX)',
      shortTitle: 'Terhelésfelmérés & Világítás',
      summary: 'Beépített és mértékadó teljesítmény, becslési módszerek, egyidejűségi tényező; világítástechnikai tervezési módszerek (hatásfok módszer, pontmódszer, interflexió), avulás és közvilágítás (MSZ EN 13201).',
      sources: [
        'kerdessor.pdf (1–2. o.)',
        'Terhelesfelmeres.pdf (1–36. o.)',
        'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf (1–43. dia)',
        'vilagtas_12_ea_Tervezesi_alapok_1_handout.pdf (1–34. dia)'
      ],
      diagrams: ['quiz_diag_point_method'],
      sections: [
        {
          heading: 'Beépített és mértékadó teljesítmény, becslési módszerek és egyidejűségi tényező',
          source: 'Terhelesfelmeres.pdf, 7–29. oldal',
          html:
            '<div class="formula-box">' +
              '<span class="formula-label">Beépített teljesítmény, áram és csúcskihasználási óraszám:</span>' +
              '<span class="math"><i>P</i><sub>be</sub> = ∑ <i>P</i><sub>i</sub> &nbsp;|&nbsp; <i>S</i><sub>be</sub> = ∑ <span class="frac"><span class="num"><i>P</i><sub>i</sub></span><span class="den">cos φ<sub>i</sub></span></span> &nbsp;|&nbsp; <i>I</i><sub>1f</sub> = <span class="frac"><span class="num"><i>S</i><sub>be</sub></span><span class="den"><i>U</i><sub>f</sub></span></span> &nbsp;|&nbsp; <i>I</i><sub>3f</sub> = <span class="frac"><span class="num"><i>S</i><sub>be</sub></span><span class="den">√3 · <i>U</i><sub>v</sub></span></span> &nbsp;|&nbsp; <i>h</i> = <span class="frac"><span class="num"><i>W</i></span><span class="den"><i>P</i><sub>m</sub></span></span></span>' +
            '</div>' +
            '<ul>' +
              '<li><strong>Beépített teljesítmény (<i>P</i><sub>be</sub>, <i>S</i><sub>be</sub>):</strong> az összes csatlakoztatott fogyasztó névleges villamos teljesítményének összege.</li>' +
              '<li><strong>Mértékadó teljesítmény (<i>P</i><sub>m</sub>):</strong> egy meghatározott területre vagy fogyasztói berendezésre és időtartamra vonatkoztatott <strong>maximális egyidejű 10 vagy 15 perces csúcsidei hatásos teljesítmény</strong>. <em>Ez határozza meg a villanyóra előtti kismegszakító névleges áramát!</em></li>' +
              '<li><strong>Energiaigény becslésének 4 fő módszere:</strong>' +
                '<ol>' +
                  '<li><em>Egyedi (fogyasztónkénti) felmérés + egyidejűségi fa:</em> alelosztó → műhelyelosztó → főelosztó szinten szorozva az egyidejűségi (<i>e</i>) és kihasználási tényezőkkel.</li>' +
                  '<li><em>Alapterület alapú fajlagos becslés (11–12. o.):</em> épületszellőztetés 23 VA/m², hivatalok 25 VA/m², összeszerelő üzem 70 VA/m², festőüzem 350 VA/m²; ipartelepek: 1. csop. (textil/élelmiszer) 50–100 W/m² (cos φ = 0,6), 2. csop. (hegesztő 150–300, prés 130–280, mechanikai 170–250, szerszámgép 80–120 W/m²), 3. csop. (edzőkemence/hengermű) 200–500 W/m² (cos φ = 0,9).</li>' +
                  '<li><em>Tipikus háztartási/csatlakozási táblázatok (8., 22. o.):</em> pl. <i>P</i><sub>max</sub> = <i>U</i><sub>f</sub> · <i>I</i><sub>h</sub> · cos φ (16 A → 5,2/15,5 kW; 25 A → 8,1/24,2 kW; 35 A → 10,5/31,4 kW 1f/3f).</li>' +
                  '<li><em>3D világítástechnikai szoftveres modellezés (13. o.):</em> előírt megvilágítás + 3D belső tér + lámpatest-adatbázis → darabszám → teljesítményigény.</li>' +
                '</ol>' +
              '</li>' +
              '<li><strong>Egyidejűségi tényező (<i>e</i>, 23–25. o.):</strong> növekvő fogyasztószámmal <strong>csökken</strong> (<i>e</i><sub>5</sub> &lt; <i>e</i><sub>4</sub> &lt; <i>e</i><sub>3</sub> &lt; <i>e</i><sub>2</sub> &lt; <i>e</i><sub>1</sub>); egyetlen fogyasztónál a működési ideje határozza meg; <strong>nagyon nagy fogyasztószám esetén a kihasználási tényezőhöz (<i>e</i><sub>∞</sub>) tart!</strong> Társasházi példaértékek: 2–4 lakás: 1,00; 5–9: 0,78; 10–14: 0,63; 15–19: 0,53; 20–24: 0,49; 50+ lakás: 0,40.</li>' +
            '</ul>',
          tip: 'Két hivatalos mintavizsga-kérdés is innen van! (Q2: villanyóra előtti kismegszakítót a MÉRTÉKADÓ teljesítmény határozza meg; Q10: HAMIS, hogy nagy fogyasztószámnál az egyidejűségi tényező a beépített teljesítménnyel egyenlő — a kihasználási tényezőhöz tart!)'
        },
        {
          heading: 'Világítástechnikai számítási eljárások: Hatásfok módszer, Pontmódszer és Interflexió',
          source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 2–43. dia; vilagtas_12_ea_Tervezesi_alapok_1_handout.pdf, 1–34. dia',
          html:
            '<div class="formula-box">' +
              '<span class="formula-label">Hatásfok módszer (beltéri átlagos megvilágítás):</span>' +
              '<span class="math">Φ<sub>n</sub> = <span class="frac"><span class="num"><i>A</i> · <i>p</i> · <i>E</i><sub>n</sub></span><span class="den">η<sub>v</sub></span></span> &nbsp;|&nbsp; <i>n</i> = <span class="frac"><span class="num"><i>p</i> · <i>E</i><sub>n</sub> · <i>A</i></span><span class="den">η<sub>R</sub> · η<sub>L</sub> · Φ<sub>L</sub></span></span> &nbsp;|&nbsp; <i>k</i> = <span class="frac"><span class="num"><i>a</i> · <i>b</i></span><span class="den"><i>h</i><sub>v</sub> (<i>a</i> + <i>b</i>)</span></span> &nbsp;|&nbsp; <i>p</i> = <span class="frac"><span class="num"><i>E</i><sub>0</sub></span><span class="den"><i>E</i><sub>m</sub></span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>MF</i></span></span></span>' +
            '</div>' +
            '<div class="formula-box">' +
              '<span class="formula-label">Pontmódszer (távolságtörvény, pontszerű fényforrás):</span>' +
              '<span class="math"><i>E</i> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub> · cos α</span><span class="den"><i>r</i>²</span></span> &nbsp;|&nbsp; <i>E</i><sub>⊥</sub> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub></span><span class="den"><i>h</i>²</span></span> cos²ϑ &nbsp;|&nbsp; <i>E</i><sub>h</sub> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub></span><span class="den"><i>h</i>²</span></span> cos³ϑ &nbsp;|&nbsp; <i>E</i><sub>v</sub> = <span class="frac"><span class="num"><i>I</i><sub>ϑ</sub></span><span class="den"><i>h</i>²</span></span> cos²ϑ · sin ϑ</span>' +
            '</div>' +
            '<table class="data-table">' +
              '<thead><tr><th>Módszer</th><th>Fizikai alap</th><th>Mire alkalmas / Jellemzők</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1. Hatásfok módszer</strong></td><td><i>E</i> = dΦ / d<i>A</i>, világítási hatásfok η<sub>v</sub> = η<sub>L</sub> · η<sub>R</sub></td><td>Beltéri helyiségek átlagos megvilágításához, jellemző felületi reflexiókkal (CIE A–E módok: közvetlen η<sub>v</sub> ≈ 0,5 .. közvetett ≈ 0,1; többszörös reflexió miatt η<sub>R</sub> &gt; 1 is lehet!). Szükséges a helyiségtényező (<i>k</i>) és az avulási tényező (<i>p</i> = 1/<i>MF</i>).</td></tr>' +
                '<tr><td><strong>2. Pontmódszer</strong></td><td>Távolságtörvény (1/<i>r</i>²) és szuperpozíció (<i>E</i><sub>h</sub> = ∑ <i>E</i><sub>hi</sub>)</td><td>Reflexiómentes (kültéri, közvilágítási) terek és pontos raszterpontok megvilágításához. Nem pontszerű fényforrásnál a metodikai hiba <i>h/l</i>-től függ (<i>h/l</i> = 1 → 36%, <i>h/l</i> = 5 → 2,56%, <i>h/l</i> = 10 → 0,8%).</td></tr>' +
                '<tr><td><strong>Interflexiós módszer (gépi)</strong></td><td>Pontmódszer + felületi hálópontok közti reflexiók (DiaLUX, Relux)</td><td>Komplex 3D belső terek pontos fényeloszlás-számítására, a helyiség falait/mennyezetét elemekre bontva számolja az ismételt visszaverődéseket.</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>Avulási tényező (<i>p</i> = 1/<i>MF</i>):</strong> beltéren (<code>CIE 97:2005</code>): <i>MF</i> = <i>RSMF</i> · <i>LLMF</i> · <i>LMF</i> · <i>LSF</i>; kültéren (<code>CIE 154:2003</code>): <i>MF</i> = <i>LLMF</i> · <i>LSF</i> · <i>LMF</i> (· <i>SMF</i>). <strong>Közvilágítás (MSZ EN 13201):</strong> mennyiségi (megvilágítás <i>E</i>, fénysűrűség <i>L</i> = ρ<i>E</i>/π = <i>qE</i>) és minőségi (színvisszaadás, káprázáskorlátozás, árnyékosság, kontraszt, színhőmérséklet — Kruithof) jellemzők; út-osztályok <strong>M1–M6</strong> (<i>M</i> = 6 − <i>VWS</i>), konfliktus zónák <strong>C</strong> osztályok, útszél megvilágítási hányados <i>R</i><sub>EI</sub>.</p>'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-8a',
          question: 'Milyen módszerek alapján becsülhetők különböző típusú épületek, építmények energiaigénye? Mit értünk beépített teljesítmény, mértékadó teljesítmény alatt?',
          source: 'kerdessor.pdf, 1. oldal; Terhelesfelmeres.pdf, 7–29. oldal',
          checklist: [
            'Beépített teljesítmény: csatlakoztatott fogyasztók névleges villamos teljesítményeinek összege (P_be = Σ P_i, S_be = Σ P_i/cos φ_i; motoroknál P_m / η)',
            'Mértékadó teljesítmény (P_m): meghatározott területre és időtartamra vonatkozó max. egyidejű 10 vagy 15 perces csúcsidei hatásos teljesítmény (ez határozza meg a csatlakozási kismegszakítót!)',
            'Becslési módszer 1: egyedi fogyasztónkénti összegzés + többszintű egyidejűségi és kihasználási tényezők',
            'Becslési módszer 2: alapterületi fajlagos értékek (VA/m² hivatal/üzem, W/m² ipartelep 1–3. csoport)',
            'Becslési módszer 3: tipikus háztartási/csatlakozási kismegszakító táblázatok és lakásszám szerinti egyidejűségi tényező',
            'Becslési módszer 4: világítási teljesítmény becslése 3D modellező szoftverrel (DiaLUX/Relux)'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Beépített teljesítmény (<i>P</i><sub>be</sub>, <i>S</i><sub>be</sub>):</strong> A létesítménybe telepített összes fogyasztó névleges felvett villamos teljesítményének összege (<i>P</i><sub>be</sub> = ∑ <i>P</i><sub>i</sub>, motoroknál <i>P</i><sub>vill</sub> = <i>P</i><sub>m</sub> / η; látszólagos: <i>S</i><sub>be</sub> = ∑ <i>P</i><sub>i</sub> / cos φ<sub>i</sub>). A fogyasztók sosem üzemelnek egyszerre 100%-on, ezért önmagában túl nagy hálózatot eredményezne.</li>' +
              '<li><strong>Mértékadó teljesítmény (<i>P</i><sub>m</sub>):</strong> Egy adott vizsgált területre vagy fogyasztói berendezésre és meghatározott időtartamra vonatkoztatott <strong>maximális egyidejű 10 vagy 15 perces csúcsidei hatásos teljesítmény</strong>. Ez határozza meg a villanyóra előtti kismegszakító névleges áramát és a csatlakozási fővezeték méretezését (csúcskihasználási óraszám: <i>h</i> = <i>W</i> / <i>P</i><sub>m</sub>).</li>' +
              '<li><strong>Energiaigény becslési módszerei:</strong>' +
                '<ul>' +
                  '<li><em>Egyedi összegzés + egyidejűségi fa:</em> ismert fogyasztók teljesítményét elosztási szintenként (kapcsolószekrény → műhelyelosztó → főelosztó) csökkentjük a kihasználási és egyidejűségi tényezőkkel (az egyidejűségi tényező a fogyasztószámmal csökken és nagy számnál a kihasználási tényezőhöz tart).</li>' +
                  '<li><em>Alapterületi fajlagos becslés:</em> ha a pontos géppark még nem ismert, rendeltetés szerint VA/m² (pl. hivatal 25 VA/m², összeszerelő üzem 70 VA/m², festőüzem 350 VA/m²) vagy ipartelepi W/m² (1–3. csoport, 50–500 W/m²) értékekkel becsülünk.</li>' +
                  '<li><em>Tipikus háztartási/társasházi táblázatok:</em> lakásszám szerinti egyidejűségi tényező (2–4 lakás: 1; 50+: 0,40) és szabványos csatlakozási fokozatok.</li>' +
                  '<li><em>3D világítástechnikai szoftver:</em> előírt megvilágítás és 3D belső tér alapján a lámpatest-darabszámból pontosan kiszámítható a világítási teljesítményigény.</li>' +
                '</ul>' +
              '</li>' +
            '</ol>'
        },
        {
          id: 'bq-8b',
          question: 'Mi a két leggyakoribb tervezési módszer, amelyet a tervezőprogramok alkalmaznak? Mi a lényege a két eljárásnak?',
          source: 'kerdessor.pdf, 2. oldal; vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 2–33., 39–43. dia',
          checklist: [
            '1. Hatásfok módszer: alapja E = dΦ/dA; beltéri átlagos megvilágításra, felületi reflexiókkal',
            'Hatásfok módszer képlete és tényezői: n = (p · E_n · A) / (η_R · η_L · Φ_L), helyiségtényező k, avulási tényező p = 1/MF',
            '2. Pontmódszer: alapja a távolságtörvény (E = I_ϑ cos α / r²) és szuperpozíció; vízszintes E_h = (I_ϑ / h²) cos³ϑ',
            'Pontmódszer alkalmazása: reflexiómentes (kültéri) terek, pontos pontonkénti raszterszámítás; pontszerűségi feltétel (h/l ≥ 5..10)',
            'Kiegészítés gépi programoknál (DiaLUX, Relux): interflexiós módszer a beltéri reflexiók hálópontonkénti számítására'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Hatásfok módszer:</strong>' +
                '<ul>' +
                  '<li><em>Lényege:</em> Az <i>E</i> = dΦ / d<i>A</i> definícióra épül; jellemző felületi reflexiójú beltéri helyiségek <strong>átlagos megvilágításának</strong> és a szükséges lámpatest-darabszámnak gyors meghatározására szolgál.</li>' +
                  '<li><em>Összefüggése:</em> Φ<sub>n</sub> = (<i>A</i> · <i>p</i> · <i>E</i><sub>n</sub>) / η<sub>v</sub>, illetve <i>n</i> = (<i>p</i> · <i>E</i><sub>n</sub> · <i>A</i>) / (η<sub>R</sub> · η<sub>L</sub> · Φ<sub>L</sub>), ahol η<sub>v</sub> = η<sub>L</sub> · η<sub>R</sub> (lámpatest és helyiség hatásfok; utóbbi a helyiségtényező <i>k</i> = <i>a·b</i> / [<i>h</i><sub>v</sub>(<i>a</i>+<i>b</i>)], a fal/mennyezet/padló reflexiója és a CIE világítási mód függvénye), <i>p</i> = 1/<i>MF</i> az avulási tényező.</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Pontmódszer:</strong>' +
                '<ul>' +
                  '<li><em>Lényege:</em> A <strong>távolságtörvényre</strong> (<i>E</i> = <i>I</i><sub>ϑ</sub> · cos α / <i>r</i>²) és a szuperpozíció elvére épül; egy adott munkasík egyes <strong>konkrét raszterpontjaiban</strong> határozza meg a közvetlen megvilágítást (vízszintes síkon: <i>E</i><sub>h</sub> = (<i>I</i><sub>ϑ</sub> / <i>h</i>²) · cos³ϑ, függőlegesen: <i>E</i><sub>v</sub> = (<i>I</i><sub>ϑ</sub> / <i>h</i>²) · cos²ϑ · sin ϑ).</li>' +
                  '<li><em>Alkalmazása:</em> Reflexiómentes terekhez (kültér, közvilágítás), ill. egyenletesség vizsgálatához. Pontszerű fényforrást feltételez (<i>h/l</i> ≥ 5–10 esetén kicsi a metodikai hiba).</li>' +
                '</ul>' +
              '</li>' +
              '<li><em>Megjegyzés a korszerű programokhoz (DiaLUX, Relux):</em> a gépi tervezőprogramok a beltéri közvetett visszaverődések pontos számításához a pontmódszert az <strong>interflexiós módszerrel</strong> kombinálják (a felületeket hálóra bontva számítják az ismételt reflexiókat).</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 9 ====================
    {
      id: 9,
      title: '9. Méretezési és kiválasztási feladatokat segítő eszközök (keresztmetszet-kiválasztás, védelmi eszközök kiválasztása, ellenőrzés szelektivitás és áramütés elleni védelem szempontjából, pl. EcoDial)',
      shortTitle: 'Méretezés, ÁÜTV, Szelektivitás & EcoDial',
      summary: 'Keresztmetszet-méretezés feszültségesésre, teljesítményveszteségre és melegedésre, sugaras hálózat ekvivalens hossza, áramütés elleni védelem (TN/TT/IT, lekapcsolási idők), szelektivitás és az EcoDial használata.',
      sources: [
        'kerdessor.pdf (2. o.)',
        'egyoldalrol_taplalt.pdf (1–11. o.)',
        'sugaras_szgterv.pdf (1–16. o.)',
        'Ecodialhoz.pdf (1–18. o.)',
        'autv.pdf (1–83. o.)',
        'szgterv_lakas.pdf (15–23. o.)'
      ],
      diagrams: ['earthing_systems', 'quiz_diag_radial'],
      sections: [
        {
          heading: 'Vezetékkeresztmetszet meghatározása: feszültségesés, veszteség, ekvivalens hossz és melegedés',
          source: 'egyoldalrol_taplalt.pdf, 2–11. oldal; sugaras_szgterv.pdf, 2–15. oldal; szgterv_lakas.pdf, 15–23. oldal',
          html:
            '<div class="formula-box">' +
              '<span class="formula-label">Feszültségesésre és teljesítményveszteségre (1f; 3f szimmetrikusnál a keresztmetszet fele!):</span>' +
              '<span class="math"><i>A</i><sub>ΔU,1f</sub> = <span class="frac"><span class="num">ρ · 2<i>l</i> · <i>I</i> · cos φ</span><span class="den"><i>e</i></span></span> = <span class="frac"><span class="num">ρ · <i>l</i> · <i>I</i><sub>w</sub></span><span class="den"><i>e</i>\'</span></span> &nbsp;|&nbsp; <i>A</i><sub>ΔU,több</sub> = <span class="frac"><span class="num">ρ</span><span class="den"><i>e</i>\'</span></span> ∑ <i>I</i><sub>k</sub> <i>l</i><sub>k</sub> cos φ<sub>k</sub></span><br>' +
              '<span class="math"><i>A</i><sub>ΔP,1f</sub> ≈ ρ · 2<i>l</i> · <span class="frac"><span class="num"><i>P</i><sub>F</sub></span><span class="den"><i>U</i><sub>F</sub>² cos²φ</span></span> · <span class="frac"><span class="num">100</span><span class="den">α</span></span> &nbsp;|&nbsp; λ = <span class="frac"><span class="num">∑ <i>I</i><sub>k</sub> <i>l</i><sub>k</sub></span><span class="den">∑ <i>I</i><sub>k</sub></span></span> = <span class="frac"><span class="num"><i>I</i><sub>1</sub> <i>l</i><sub>1</sub> + <i>I</i><sub>2</sub> <i>l</i><sub>2</sub></span><span class="den"><i>I</i><sub>1</sub> + <i>I</i><sub>2</sub></span></span></span>' +
            '</div>' +
            '<ol>' +
              '<li><strong>Feszültségesés (ε%):</strong> <i>e</i> = <i>U</i><sub>T</sub> · ε / 100. <strong>1f esetén <i>e</i>\' = <i>I·R</i>·cos φ = <i>e</i> / 2</strong> (oda- és visszavezető!), <strong>3f szimmetrikusnál <i>e</i>\' = <i>e</i></strong> (nullavezetőben nincs áram). A meddő áram okozta feszültségesés-hiba elhanyagolható (<i>U</i><sub>T</sub> = 230 V, ε = 5% mellett még cos φ = 0-nál is csak 0,625%).</li>' +
              '<li><strong>Teljesítményveszteség (α%):</strong> <i>p</i> = <i>P</i> · α / 100; 1f: <i>p</i>\' = <i>I</i>²<i>R</i> = <i>p</i> / 2, 3f: <i>p</i>\' = <i>p</i>. A 3f keresztmetszet azonos <i>P</i>, <i>U</i> és α mellett az 1f érték <strong>fele</strong>. <em>Fontos:</em> melegedéshez és veszteséghez a különböző fázisszögű áramokat <strong>vektorosan</strong> kell összegezni: <i>I</i><sub>0</sub> = √[(∑ <i>I</i><sub>kw</sub>)² + (∑ <i>I</i><sub>kq</sub>)²]!</li>' +
              '<li><strong>Sugaras hálózat (végigfutó keresztmetszet elve):</strong> <i>A</i><sub>0</sub> = <i>A</i><sub>1</sub> + <i>A</i><sub>2</sub> és <i>U</i><sub>1</sub> = <i>U</i><sub>2</sub> mellett a leágazások a feszültségesés szempontjából egy λ = (<i>I</i><sub>1</sub><i>l</i><sub>1</sub> + <i>I</i><sub>2</sub><i>l</i><sub>2</sub>) / (<i>I</i><sub>1</sub> + <i>I</i><sub>2</sub>) <strong>ekvivalens vezetékhosszal</strong> helyettesíthetők (áramnyomatékok egyenlősége).</li>' +
              '<li><strong>Szabványosítás és melegedési ellenőrzés:</strong> a számított <i>A</i>-t felfelé kerekítjük a legközelebbi szabványos keresztmetszetre (és ellenőrizzük az 52J minimumot), majd a telepítési mód (52F/52G/52H táblázatok: falban, hőszigetelésben, védőcsőben, tálcán, földben) szerinti alapterhelhetőséget korrigáljuk: <strong><i>I</i><sub>m</sub> = <i>k</i><sub>1</sub> · <i>k</i><sub>2</sub> · <i>k</i><sub>3</sub> · <i>I</i><sub>A</sub> ≥ <i>I</i><sub>üzemi</sub></strong> (<i>k</i><sub>1</sub> környezeti hőmérséklet, <i>k</i><sub>2</sub> közös csőben lévő erek száma, <i>k</i><sub>3</sub> szomszédos csövek/kábelek halmozása).</li>' +
            '</ol>',
          tip: 'Hivatalos 4. vizsgakérdés: az ekvivalens vezető hossza λ = (L1·I1 + L2·I2) / (I1 + I2)! Ne keverd össze a felcserélt indexű (L1·I2 + L2·I1) csapdával!'
        },
        {
          heading: 'Áramütés elleni védelem (MSZ HD 60364-4-41), TN / TT / IT rendszerek és lekapcsolási feltételek',
          source: 'autv.pdf, 4–82. oldal',
          html:
            '<ul>' +
              '<li><strong>Élettani határértékek (IEC 60479):</strong> érzetküszöb 50 Hz: nők 0,7 mA, férfiak 1,1 mA (DC 5 mA); elengedési határ 50 Hz: nők 10,5 mA, férfiak 15,9 mA (DC 74 mA); testellenállás <i>R</i><sub>e</sub> ≈ 1 kΩ; megengedett limitfeszültség <strong><i>U</i><sub>L</sub> = 50 V (AC, <i>f</i> ≤ 100 Hz)</strong>, <strong><i>U</i><sub>L</sub> = 120 V (DC)</strong>; lépésfeszültség ~0,8 m lépésköz.</li>' +
              '<li><strong>Védelmi módok:</strong> <em>Alapvédelem</em> (normál üzem): elszigetelés, védőburkolat/védőfedés (csak szakképzett/kioktatottnak: védőakadály, elérhető tartományon kívüli elhelyezés; kiegészítő: Δ<i>I</i><sub>n</sub> ≤ 30 mA ÁVK). <em>Hibavédelem</em> (testzárlat): táplálás önműködő lekapcsolása (TN, TT, IT, FELV + EPH), kettős/megerősített szigetelés, villamos elválasztás (<i>U</i> ≤ 500 V, <i>L</i> ≤ 500 m, <i>U·L</i> &lt; 100 000, szekunder oldalon TILOS földelni!), SELV (földeletlen) / PELV (földelt) törpefeszültség (alap- és hibavédelem egyben).</li>' +
            '</ul>' +
            '<table class="data-table">' +
              '<thead><tr><th>Rendszer</th><th>230 V lekapcs. idő (≤32 A / &gt;32 A)</th><th>Kioldási feltétel</th><th>Testzárlati áram sorrend</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>TN</strong> (TN-S, TN-C, TN-C-S)</td><td><strong>0,4 s</strong> / <strong>5 s</strong></td><td><i>Z</i><sub>H</sub> ≤ <i>U</i><sub>f</sub> / <i>I</i><sub>α</sub> (<i>I</i><sub>α</sub> = α<i>I</i><sub>n</sub>; B: 5, C: 10/5, D: 20/5; ÁVK-val Δ<i>I</i><sub>n</sub>)</td><td><strong>1. Legnagyobb (<i>I</i><sub>Z</sub>)</strong></td></tr>' +
                '<tr><td><strong>TT</strong></td><td><strong>0,2 s</strong> / <strong>1 s</strong></td><td><i>Z</i><sub>S</sub> ≤ <i>U</i><sub>f</sub> / <i>I</i><sub>α</sub> (<i>Z</i><sub>S</sub> ≈ <i>R</i><sub>Ü</sub> + <i>R</i><sub>V</sub>); ÁVK-val: <i>R</i><sub>A</sub> · Δ<i>I</i><sub>n</sub> ≤ 50 V</td><td><strong>2. Közepes (<i>I</i><sub>F</sub>)</strong></td></tr>' +
                '<tr><td><strong>IT</strong></td><td>1. hiba: jelzés; 2. hiba: TN/TT szerint</td><td>Szigetelésfigyelő az 1. földzárlatra; 2. (kétsarkú) hibánál önműködő lekapcsolás</td><td><strong>3. Legkisebb (<i>I</i><sub>c</sub>)</strong></td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>TN-C-S alapszabály (autv.pdf, 59. o.):</strong> a bejövő PEN vezetőt mindig a <strong>PE sínre</strong> kell bekötni, onnan átkötni az N sínre, és a szétválasztás után N és PE soha többé nem egyesíthető!</p>',
          tip: 'Hivatalos 5. vizsgakérdés: testzárlati áram szerint CSÖKKENŐ sorrend: TN → TT → IT!'
        },
        {
          heading: 'Szelektivitás, kaszkádolás és az EcoStruxure Power Design – Ecodial',
          source: 'Ecodialhoz.pdf, 1–18. oldal',
          html:
            '<ul>' +
              '<li><strong>Szelektivitási módok:</strong> <em>áramlépcsőzés</em> (eltérő kioldási küszöbök), <em>időlépcsőzés</em> (felső védelem késleltetése), <em>logikai szelektivitás</em> (alsó megszakító jelzővezetéken reteszeli a felsőt), <em>RCD szelektivitás</em> (Δ<i>I</i><sub>n</sub> és Δ<i>t</i> lépcsőzés).</li>' +
              '<li><strong>Kaszkádolás (back-up védelem):</strong> a felső áramkorlátozó megszakító energiakorlátozó hatásának kihasználása, így alatta kisebb megszakítóképességű készülék is beépíthető.</li>' +
              '<li><strong>EcoDial munkamenet:</strong> egyvonalas rajz összeállítása (KÖF/KIF transzformátor, gyűjtősín, kábelek, fogyasztók <i>S</i><sub>r</sub>, PF, <i>K</i><sub>u</sub> és konzisztens TN-S/TN-C-S földelési rendszer megadása; kábelhossz, szerelési mód, max Δ<i>U</i>%, THDi3%, max CSA beállítása) → <em>Calculation</em> → automatikus keresztmetszet-, megszakító-, SPD (Type 2) méretezés, zárlati ellenőrzés és <em>Total discrimination</em> szelektivitási görbék vizsgálata.</li>' +
            '</ul>'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-9',
          question: 'Ismertesse a vezetékkeresztmetszet meghatározásának lépéseit! Hogyan kell figyelembe venni a megengedett feszültségesést és veszteségi tejesítményt? Hogyan befolyásolja a terhelhetőséget a telepítés módja? Milyen további feltételeknek kell megfelelni a kiválasztott vezetékeknek? (zárlat, áramütés elleni védelem)',
          source: 'kerdessor.pdf, 2. oldal; egyoldalrol_taplalt.pdf, 2–11. oldal; sugaras_szgterv.pdf, 2–15. oldal; szgterv_lakas.pdf, 15–23. oldal; Ecodialhoz.pdf, 11–18. oldal; autv.pdf, 61–68. oldal',
          checklist: [
            'Kiinduló adatok (U_T, P/I, cos φ, ρ, l) és 1f vs. 3f különbség (e\' = e/2 vs. e\' = e; p\' = p/2 vs. p\' = p; 3f keresztmetszet fele)',
            'Megengedett feszültségesés (ε%): A = (ρ/e\') Σ I_k l_k cos φ_k; sugaras hálózatnál ekvivalens hossz λ = (Σ I_k l_k)/(Σ I_k)',
            'Megengedett teljesítményveszteség (α%): A_1f ≈ ρ·2l·(P_F/(U_F² cos²φ))·(100/α); különböző cos φ-jű áramok vektoros összegzése!',
            'Szabványos felfelé kerekítés + 52J min. keresztmetszet + telepítési mód (52F/52G/52H) és korrekciós tényezők (I_m = k1·k2·k3·I_A ≥ I_üzemi)',
            'Zárlatvédelmi feltétel: megszakítóképesség és a vezeték/kábel zárlati hőállósága a kikapcsolásig',
            'Áramütés elleni védelem (Z_H ≤ U_f/I_α, TN 0,4 s / TT 0,2 s, ÁVK) és szelektivitás ellenőrzése'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Alapadatok és üzemi áram meghatározása:</strong> Ismert <i>U</i><sub>T</sub>, <i>P</i> (vagy <i>I</i>), cos φ, vezetékhossz <i>l</i> és fajlagos ellenállás ρ. Több eltérő cos φ-jű fogyasztónál a hatásos (<i>I</i><sub>w</sub> = <i>I</i> cos φ) és meddő (<i>I</i><sub>q</sub> = <i>I</i> sin φ) komponensekből a valódi eredő áramot vektorosan számoljuk: <i>I</i><sub>0</sub> = √[(∑ <i>I</i><sub>w</sub>)² + (∑ <i>I</i><sub>q</sub>)²].</li>' +
              '<li><strong>Méretezés megengedett feszültségesésre (ε%):</strong> <i>e</i> = <i>U</i><sub>T</sub> · ε / 100. 1f esetén oda-vissza vezető van (<i>e</i>\' = <i>e</i>/2), 3f szimmetrikusnál <i>e</i>\' = <i>e</i>. Állandó keresztmetszetű egyoldalról táplált vezetéknél: <i>A</i> = (ρ / <i>e</i>\') · ∑ <i>I</i><sub>k</sub> <i>l</i><sub>k</sub> cos φ<sub>k</sub>. Sugaras hálózatnál végigfutó keresztmetszettel és azonos végponti feszültséggel az ekvivalens hossz λ = (∑ <i>I</i><sub>k</sub> <i>l</i><sub>k</sub>) / (∑ <i>I</i><sub>k</sub>).</li>' +
              '<li><strong>Méretezés megengedett teljesítményveszteségre (α%):</strong> <i>p</i> = <i>P</i> · α / 100; 1f-nél <i>p</i>\' = <i>I</i>²<i>R</i> = <i>p</i>/2, 3f-nél <i>p</i>\' = <i>p</i>, így <i>A</i><sub>1f</sub> ≈ ρ · 2<i>l</i> · [<i>P</i><sub>F</sub> / (<i>U</i><sub>F</sub>² cos²φ)] · (100/α) (3f esetén ennek fele). Mindig a szigorúbb (nagyobb) keresztmetszetet választjuk, majd felfelé kerekítjük a legközelebbi szabványos méretre (figyelve az 52J minimumra is).</li>' +
              '<li><strong>Melegedés és telepítési mód hatása:</strong> A hőleadási viszonyoktól (hőszigetelt fal, védőcső, nyitott tálca, földben fektetés — 52F/52G/52H táblázatok) függ az alapterhelhetőség (<i>I</i><sub>A</sub>). Ezt korrigáljuk a környezeti hőmérséklet (<i>k</i><sub>1</sub>), a közös csőben lévő erek száma (<i>k</i><sub>2</sub>) és a szomszédos csövek/kábelek halmozása (<i>k</i><sub>3</sub>) tényezőivel: <strong><i>I</i><sub>m</sub> = <i>k</i><sub>1</sub> · <i>k</i><sub>2</sub> · <i>k</i><sub>3</sub> · <i>I</i><sub>A</sub> ≥ <i>I</i><sub>üzemi</sub></strong>. (Felharmonikusoknál fázis +50%, nullavezető 2×!)</li>' +
              '<li><strong>További kötelező ellenőrzések:</strong>' +
                '<ul>' +
                  '<li><em>Zárlatvédelem:</em> a védelmi készülék megszakítóképessége elegendő a max. zárlati áramhoz, és a vezeték elviseli a zárlati hőterhelést a kikapcsolásig.</li>' +
                  '<li><em>Áramütés elleni védelem:</em> teljesüljön a gyors önműködő lekapcsolás feltétele — TN-ben <i>Z</i><sub>H</sub> ≤ <i>U</i><sub>f</sub> / <i>I</i><sub>α</sub> (230 V végáramkörnél 0,4 s), TT-ben <i>Z</i><sub>S</sub> ≤ <i>U</i><sub>f</sub> / <i>I</i><sub>α</sub> (0,2 s) vagy ÁVK-val <i>R</i><sub>A</sub> · Δ<i>I</i><sub>n</sub> ≤ 50 V.</li>' +
                  '<li><em>Szelektivitás:</em> hiba esetén csak a legalsó érintett védelmi fokozat oldjon le (pl. EcoDial ellenőrzés).</li>' +
                '</ul>' +
              '</li>' +
            '</ol>'
        }
      ]
    }
  );
})();
