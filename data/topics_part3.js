(function () {
  'use strict';
  var T = window.EXAM_DATA.topics;

  T.push(
    // ==================== TÉMAKÖR 10 ====================
    {
      id: 10,
      title: '10. Villamos, mágneses és elektromágneses ellenőrző számítások.',
      shortTitle: 'Fázisjavítás, Felharmonikusok & EM',
      summary: 'Meddőteljesítmény-kompenzálás (egyedi, csoportos, központi), nemlineáris fogyasztók és felharmonikusok hatásai (nullavezető túlterhelés, THD, PF), földelési és elektromágneses csatolási számítások.',
      sources: [
        'kerdessor.pdf (2. o.)',
        'fazisjav.pdf (1–17. o.)',
        'Felharm.pdf (1–14. o.)',
        'villved2.pdf (27–33., 41–45., 50–51., 87–88. o.)',
        'dxf_alapok.pdf (16–19. o.)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'Fázisjavítás (meddőteljesítmény-kompenzálás)',
          source: 'fazisjav.pdf, 1–17. oldal',
          html:
            '<p><strong>Miért szükséges a fázisjavítás?</strong> Az induktív fogyasztók meddőárama növeli a hálózati veszteséget és a feszültségesést, rontja a transzformátor kihasználását, és az áramszolgáltató cos φ előírásának elmulasztása meddőenergia-felárat okoz. Kapacitív túlkompenzálás (pl. "csodakütyü" 5,6 μF kondenzátor kis terhelésnél) azonban növeli az áramot és feszültségemelkedést okozhat!</p>' +
            '<div class="formula-box">' +
              '<span class="formula-label">Fázisjavítás alapösszefüggései:</span>' +
              '<span class="math"><i>P</i> = áll.: &nbsp; <i>Q</i><sub>C</sub> = <i>P</i> · (tg φ<sub>1</sub> − tg φ<sub>2</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; <i>S</i> = áll.: &nbsp; Δ<i>P</i> = <i>P</i><sub>1</sub> · (<span class="frac"><span class="num">cos φ<sub>2</sub></span><span class="den">cos φ<sub>1</sub></span></span> − 1), &nbsp; <i>Q</i><sub>C</sub> = <i>P</i><sub>1</sub> tg φ<sub>1</sub> − <i>P</i><sub>2</sub> tg φ<sub>2</sub></span>' +
            '</div>' +
            '<table class="data-table">' +
              '<thead><tr><th>Módszer</th><th>Elhelyezés és működés</th><th>Hatása a BELSŐ hálózatra</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Egyedi</strong></td><td>Közvetlenül egy nagy induktív fogyasztó mellett (pl. gázkisüléses lámpa, motor — öngerjedés elkerülésére a motor üresjárási meddőjének max. 90%-áig!).</td><td><strong>A legjobban csökkenti a belső hálózat feszültségesését és veszteségét!</strong></td></tr>' +
                '<tr><td><strong>Csoportos</strong></td><td>Gépcsoport / üzemrész alelosztójánál elhelyezve.</td><td>A főtápkábel veszteségét csökkenti, az egyedi leágazásokét nem.</td></tr>' +
                '<tr><td><strong>Központi</strong></td><td>Főelosztó gyűjtősínjén, automatikával kapcsolt kondenzátorfokozatok (kisebb összkapacitás, tarifális optimum).</td><td>A belső elosztóhálózatot <strong>NEM</strong> mentesíti a meddőáramtól!</td></tr>' +
              '</tbody>' +
            '</table>',
          tip: 'Hivatalos 1. vizsgakérdés: az EGYEDI fázisjavítás csökkenti a legjobban a BELSŐ hálózat feszültségesését!'
        },
        {
          heading: 'Felharmonikusok és vezetékméretezés nemlineáris fogyasztókra',
          source: 'Felharm.pdf, 1–14. oldal',
          html:
            '<p><strong>Tipikus nemlineáris fogyasztók:</strong> hegesztők, ívkemencék, egyenirányítók, szünetmentes tápegységek (UPS), szabályozott hajtások, számítógépek/irodagépek, TV-k, fénycsövek, mikrohullámú sütők, telített vasmagú transzformátorok.</p>' +
            '<div class="formula-box">' +
              '<span class="formula-label">Nem szinuszos hálózatok jellemzői (Felharm.pdf, 8–9. o.):</span>' +
              '<span class="math"><i>PF</i> = <span class="frac"><span class="num"><i>P</i></span><span class="den"><i>S</i></span></span> &nbsp;|&nbsp; <i>D</i> = √(<i>S</i>² − <i>P</i>² − <i>Q</i>²) &nbsp;|&nbsp; <i>I</i><sub>rms</sub> = √(<i>I</i><sub>0</sub>² + <i>I</i><sub>1</sub>² + <i>I</i><sub>2</sub>² + …) &nbsp;|&nbsp; <i>THD</i><sub>y</sub> = <span class="frac"><span class="num">√(<i>y</i><sub>2</sub>² + <i>y</i><sub>3</sub>² + …)</span><span class="den"><i>y</i><sub>1</sub></span></span> = √[(<i>y</i><sub>rms</sub>/<i>y</i><sub>1</sub>)² − 1]</span>' +
            '</div>' +
            '<ul>' +
              '<li><strong>Káros hatások:</strong> valódi effektív érték (<i>I</i><sub>rms</sub>) növekedése → kábel/transzformátor túlterhelés; <strong>kondenzátorok túlterhelődése</strong> (<i>X</i><sub>C</sub> = 1/(ω<i>C</i>), nagyobb frekvencián csökken a reaktancia → nő a kondenzátoráram!); feszültségtorzulás; <strong>nullavezető túlterhelése</strong> (a 3. és 3-mal osztható felharmonikusok szimmetrikus 3f terhelésnél is <em>fázisban összeadódnak</em> a nullavezetőben: <i>I</i><sub>N</sub> = 3 · <i>I</i><sub>3.harm</sub>!).</li>' +
              '<li><strong>Teljesítménytényező vs. cos φ:</strong> <i>PF</i> = <i>P/S</i> csak tiszta szinuszos jel esetén egyenlő cos φ-vel; felharmonikusoknál megjelenik a <em>torzítási teljesítmény</em> (<i>D</i>), csúcstényező = csúcs/effektív (szinusznál √2).</li>' +
              '<li><strong>Csökkentési módok:</strong> nemlineáris fogyasztók a tápponthoz közel és az érzékenyektől elkülönítve; megfelelő földelés és speciális transzformátorok; <strong>szűrés</strong> (passzív hangolt LC kör, aktív teljesítményelektronikai kompenzátor, hibrid); hálózatbarát tápegységek.</li>' +
              '<li><strong>Ökölszabály vezetékméretezéshez (10. o.):</strong> erős felharmonikus terhelésnél <strong>+50% fázisvezető-keresztmetszet</strong> és <strong>2× nullavezető-keresztmetszet</strong>!</li>' +
            '</ul>'
        },
        {
          heading: 'Földelési, mágneses és elektromágneses csatolási ellenőrző számítások',
          source: 'villved2.pdf, 27–33., 41–45., 50–51., 87–88. oldal; dxf_alapok.pdf, 16–19. oldal',
          html:
            '<div class="formula-box">' +
              '<span class="formula-label">Félgömb földelő és elektromágneses csatolások:</span>' +
              '<span class="math"><i>J</i> = <span class="frac"><span class="num"><i>i</i></span><span class="den">2π<i>x</i>²</span></span> &nbsp;|&nbsp; <i>E</i> = <i>J</i>ρ = <span class="frac"><span class="num"><i>i</i>ρ</span><span class="den">2π<i>x</i>²</span></span> &nbsp;|&nbsp; <i>R</i><sub>F</sub> = <span class="frac"><span class="num">ρ</span><span class="den">2π<i>r</i></span></span> &nbsp;|&nbsp; <i>R</i><sub>imp</sub> = <span class="frac"><span class="num"><i>u</i><sub>max</sub></span><span class="den"><i>i</i><sub>max</sub></span></span></span><br>' +
              '<span class="math"><i>B</i> = <span class="frac"><span class="num">μ<sub>0</sub></span><span class="den">2π</span></span> · <span class="frac"><span class="num"><i>i</i></span><span class="den"><i>x</i></span></span> &nbsp;|&nbsp; <i>u</i><sub>ind</sub> = <i>M</i> · <span class="frac"><span class="num">d<i>i</i><sub>v</sub></span><span class="den">d<i>t</i></span></span> &nbsp;|&nbsp; <i>u</i><sub>vez</sub> = <i>i</i> · <i>R</i><sub>F</sub> &nbsp;|&nbsp; <i>u</i><sub>kap</sub> = <span class="frac"><span class="num"><i>C</i><sub>v</sub></span><span class="den"><i>C</i><sub>F</sub></span></span> <i>u</i><sub>v</sub> &nbsp;|&nbsp; <i>d</i> = <span class="frac"><span class="num"><i>l</i></span><span class="den"><i>K</i></span></span> <i>k</i><sub>m</sub> <i>k</i><sub>g</sub></span>' +
            '</div>' +
            '<ul>' +
              '<li><strong>Impulzus-földelési ellenállás (<i>R</i><sub>imp</sub> = <i>u</i><sub>max</sub>/<i>i</i><sub>max</sub>):</strong> nagy villámáramnál a talajban kisülési csatornák (akár fulgurit) alakulnak ki, ami csökkenti a tényleges ellenállást.</li>' +
              '<li><strong>Háromféle zavar-csatolás villámcsapáskor:</strong> <em>vezetéses</em> (<i>u</i> = <i>i·R</i><sub>F</sub>), <em>induktív</em> (mágneses fluxusváltozás, <i>u</i> = <i>M</i>·d<i>i</i>/d<i>t</i> — veszélyes megközelítés <i>s</i> &lt; <i>d</i>, ahol <i>K</i> = 10..20) és <em>kapacitív</em> (<i>u</i> = (<i>C</i><sub>v</sub>/<i>C</i><sub>F</sub>)<i>u</i><sub>v</sub>).</li>' +
              '<li><strong>Villamos térszámítás (dxf_alapok.pdf, 19. o.):</strong> numerikus elektromágneses térszámítás és ekvipotenciális felületek (pl. feszültség alatt lévő környezetben álló ember körül) 3D CAD/DXF geometrián.</li>' +
            '</ul>',
          tip: 'A kerdessor.pdf a 10. témakörhöz NEM sorol fel külön kék kifejtős kérdést, de a fázisjavítás (Q1!) és a felharmonikusok (nullavezető 3. harmonikusa, kondenzátor túlterhelés, ökölszabály) kedvelt tesztkérdés-források!'
        }
      ],
      blueQuestions: []
    },

    // ==================== TÉMAKÖR 11 ====================
    {
      id: 11,
      title: '11. Túlfeszültségvédelmi és zavarvédelmi számítógépes tervezés.',
      shortTitle: '3 lépcsős SPD & Zavarvédelem',
      summary: 'A belső (szekunder) villám- és zavarvédelem négy pillére, a koordinált 3 lépcsős túlfeszültség-védelem működése, leválasztó impedancia, hullámalakok és EPH hálózati topológiák.',
      sources: [
        'kerdessor.pdf (2. o.)',
        'villved2.pdf (40–105. o.)',
        'Villved1-62305_risk.pdf (22., 24–25. o.)',
        'Ecodialhoz.pdf (17. o.)'
      ],
      diagrams: ['spd_lpz'],
      sections: [
        {
          heading: 'Szekunder (belső) villámvédelem (LEMP elleni védelem) 4 pillére',
          source: 'Villved1-62305_risk.pdf, 22. oldal; villved2.pdf, 49., 80–82., 93. oldal',
          html:
            '<p>A villám elektromágneses impulzusa (<strong>LEMP</strong>) elleni belső védelem négy, egymást kiegészítő elemre épül:</p>' +
            '<ol>' +
              '<li><strong>Földelés és egyenpotenciálú összekötés (EPH):</strong> <em>sugaras</em> (S / S<sub>S</sub> — csillagpontos ERP referenciaponttal) vagy <em>hurkolt</em> (M / M<sub>M</sub> — hálós EPH nagyfrekvenciás zavarok ellen) illetve vegyes kialakítás.</li>' +
              '<li><strong>Mágneses / térbeli árnyékolás:</strong> épületszerkezet, fémburkolat, rács; figyelni kell a <em>Faraday-lyuk</em> (árnyékolást áttörő, be nem kötött vezeték!) elkerülésére (<code>villved2.pdf</code>, 49. o.).</li>' +
              '<li><strong>Nyomvonalvezetés:</strong> az <em>indukciós hurkok területének minimalizálása</em> (energia- és jelkábelek közös, szorosan párhuzamos vezetése az árnyékoló szerkezetek mentén).</li>' +
              '<li><strong>Koordinált túlfeszültség-védelem (SPD):</strong> fokozatosan csökkenti a zónahatárokon belépő túlfeszültséget és vezeti le a túláramot.</li>' +
            '</ol>'
        },
        {
          heading: 'Koordinált 3 lépcsős túlfeszültség-védelem (T1, T2, T3) és a leválasztó impedancia szerepe',
          source: 'villved2.pdf, 52–66., 77–78., 101–104. oldal',
          html:
            '<table class="data-table">' +
              '<thead><tr><th>Fokozat</th><th>Készüléktípus / Elem</th><th>Zónahatár</th><th>Vizsgálati hullám</th><th>Jellemző szerep és szint</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>1. fokozat (Durva, T1)</strong></td><td>Villámáram-levezető — <strong>Szikraköz</strong></td><td>LPZ 0 → LPZ 1</td><td><strong>10/350 μs</strong></td><td><strong>Ez vezeti le a legnagyobb áramot!</strong> Magasabb átütési/maradékfeszültség (~1000 V).</td></tr>' +
                '<tr><td><strong>2. fokozat (Közepes, T2)</strong></td><td>Túlfeszültség-korlátozó — <strong>Varisztor</strong></td><td>LPZ 1 → LPZ 2</td><td><strong>8/20 μs</strong></td><td>Közepes energiabírás, gyorsabb, ~300–500 V korlátozási szint.</td></tr>' +
                '<tr><td><strong>3. fokozat (Finom, T3)</strong></td><td>Finomvédelem — <strong>Szuppresszor dióda</strong></td><td>LPZ 2 → készülék</td><td>kombinált / 8/20 μs</td><td>Legkisebb energiabírás, leggyorsabb, ~100–150 V maradékfeszültség.</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>A koordináció fizikai működése (52–65., 101. o.):</strong></p>' +
            '<ul>' +
              '<li>A fokozatok közé <strong>leválasztó impedancia</strong> (induktivitás <i>L</i> vagy megfelelő vezetékhossz) szükséges!</li>' +
              '<li>Túlfeszültség-impulzus érkezésekor először a legalacsonyabb feszültségszintű <em>dióda</em>, majd a <em>varisztor</em> kezd vezetni.</li>' +
              '<li>A rajtuk folyó áram a leválasztó impedancián (<i>i·R</i> vagy <i>L</i> · d<i>i</i>/d<i>t</i>) akkora feszültségesést hoz létre, amely a szikraköz kapcsain a feszültséget az átütési szint fölé emeli.</li>' +
              '<li>Amint a <strong>szikraköz átüt</strong>, összezárja a bemenetet, így a varisztor és a dióda árama nullára esik vissza — a hatalmas fő villámáramot a szikraköz vezeti le!</li>' +
              '<li><strong>Mi történik, ha a távolság (leválasztó impedancia) TÚL KICSI?</strong> A szikraköz nem kap elég feszültséget az átütéshez, így a varisztor/dióda megkapja a teljes villámáramot és <em>tönkremegy</em> (63–65. o.)! (Ezt kerülik ki a gyárilag összehangolt <em>kombinált készülékek</em>, pl. DEHNventil, 66. o.)</li>' +
              '<li><strong>Hálózati bekötések (77–78. o.):</strong> TT rendszerben az N és PE közé <em>összegző szikraközt</em> alkalmaznak (3+1 kapcsolás). Immunitás-vizsgálat (surge test, 102. o.): vezetett zavaroknál 1,2/50 μs és 8/20 μs (0,5 / 1 / 2 kV), sugárzottnál <i>H</i> = 300–1000 A/m.</li>' +
            '</ul>',
          tip: 'Hivatalos 6. vizsgakérdés: a 3 lépcsős túlfeszültség-védelemben a SZIKRAKÖZ vezeti a legnagyobb áramot! És szóbelin mindig magyarázd el a leválasztó impedancia működését!'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-11',
          question: 'Koordinált 3 lépcsős védelem, villámvédelmi zónák',
          source: 'kerdessor.pdf, 2. oldal; villved2.pdf, 47–48., 52–66., 101–104. oldal; Villved1-62305_risk.pdf, 24–25. oldal',
          checklist: [
            'LPZ zónák meghatározása: LPZ 0A (közvetlen csapás + teljes EM tér), LPZ 0B (külső LPS alatt, teljes LEMP), LPZ 1 (épület belseje, árnyékolt), LPZ 2 (érzékeny belső terek)',
            'Zónahatári követelmények: EPH összekötés (csövek, fémek), térbeli árnyékolás, koordinált SPD-k',
            '1. fokozat (T1): szikraköz / villámáram-levezető, LPZ 0→1, 10/350 μs, legnagyobb áramlevezetés (~1000 V)',
            '2. fokozat (T2): varisztor / túlfeszültség-korlátozó, LPZ 1→2, 8/20 μs (~300–500 V)',
            '3. fokozat (T3): szuppresszor dióda / finomvédelem, LPZ 2→készülék, leggyorsabb, legkisebb maradékfeszültség (~100–150 V)',
            'Koordináció fizikai működése: leválasztó impedancia (L vagy vezetékhossz) → varisztor/dióda árama feszültséget ejt rajta → szikraköz átüt → átveszi a fő áramot (túl kis távolság = varisztor tönkremenetele!)'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Villámvédelmi zónák (LPZ — Lightning Protection Zones):</strong>' +
                '<ul>' +
                  '<li><strong>LPZ 0<sub>A</sub>:</strong> közvetlen villámcsapásnak és csillapítatlan elektromágneses térnek (teljes villámáramnak) kitett külső tér.</li>' +
                  '<li><strong>LPZ 0<sub>B</sub>:</strong> közvetlen becsapástól külső felfogóval védett, de a csillapítatlan LEMP térnek kitett tér (részleges/indukált áramok).</li>' +
                  '<li><strong>LPZ 1:</strong> az épület belseje; nincs közvetlen csapás, a vezetett áramokat az EPH és a T1/T2 SPD-k korlátozzák, az EM teret az épület árnyékolása csillapítja.</li>' +
                  '<li><strong>LPZ 2 (és további zónák):</strong> további árnyékolással és SPD fokozattal védett belső terek (érzékeny elektronika).</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Koordinált 3 lépcsős túlfeszültség-védelem:</strong>' +
                '<ul>' +
                  '<li><em>1. fokozat (Durva, T1 — Szikraköz):</em> LPZ 0 → 1 határon, <strong>10/350 μs</strong> villámáram-hullámra méretezve; ez vezeti le a <strong>legnagyobb áramot</strong>, magasabb gyújtási/maradékfeszültséggel (~1000 V).</li>' +
                  '<li><em>2. fokozat (Közepes, T2 — Varisztor):</em> LPZ 1 → 2 határon, <strong>8/20 μs</strong> hullámra; gyorsabb és alacsonyabb korlátozási szinttel (~300–500 V).</li>' +
                  '<li><em>3. fokozat (Finom, T3 — Szuppresszor dióda):</em> LPZ 2 → készülék határon; a leggyorsabb, legkisebb energiabírású, ~100–150 V maradékfeszültségű elem.</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Koordináció és leválasztó impedancia:</strong> A fokozatok közé <strong>leválasztó impedancia</strong> (tekercs <i>L</i> vagy elegendő vezetékhossz) kell. Túlfeszültségkor először a dióda és a varisztor indul meg; áramuk a leválasztó impedancián feszültségesést (<i>L</i>·d<i>i</i>/d<i>t</i>) okoz, ami megemeli a szikraközre jutó feszültséget az átütésig. A szikraköz átütésekor átveszi a fő villámáramot, tehermentesítve a finomabb elemeket. Túl kicsi távolság esetén a szikraköz nem gyújt be és a varisztor/dióda megsemmisül!</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 12 ====================
    {
      id: 12,
      title: '12. Villámvédelmi tervezőprogramok. (pl. DEHN)',
      shortTitle: 'Villámvédelem (62305, 274 & DEHN)',
      summary: 'Az MSZ EN 62305 felépítése és kockázatelemzése (S1–S4, D1–D3, L1–L4, R_T), LPL I–IV paraméterek, a külső villámvédelem geometriai szerkesztési módszerei, az MSZ 274 alapjai és a zónahatárok.',
      sources: [
        'kerdessor.pdf (2. o.)',
        'Villved1-62305_risk.pdf (1–49. o.)',
        'villved2.pdf (1–39., 46–49., 79., 90–101., 105. o.)'
      ],
      diagrams: ['lps_methods'],
      sections: [
        {
          heading: 'MSZ EN 62305 felépítése és a kockázatelemzés alapjai',
          source: 'Villved1-62305_risk.pdf, 2–48. oldal',
          html:
            '<p>A norma szerinti villámvédelem szabványsorozata (<strong>MSZ EN 62305</strong>) négy részből áll: <strong>1. rész:</strong> Általános elvek; <strong>2. rész:</strong> Kockázatelemzés; <strong>3. rész:</strong> Létesítmények fizikai károsodása és életveszély; <strong>4. rész:</strong> Villamos és elektronikus rendszerek létesítményekben.</p>' +
            '<div class="formula-box">' +
              '<span class="formula-label">Kockázatelemzés alapösszefüggései:</span>' +
              '<span class="math"><i>R</i><sub>X</sub> = <i>N</i><sub>X</sub> · <i>P</i><sub>X</sub> · <i>L</i><sub>X</sub> &nbsp;|&nbsp; <i>N</i><sub>D</sub> = <i>N</i><sub>g</sub> · <i>A</i><sub>d</sub> · <i>C</i><sub>d</sub> · 10<sup>−6</sup> &nbsp;|&nbsp; Védelem kell, ha <i>R</i> &gt; <i>R</i><sub>T</sub> (cél: <i>R</i> ≤ <i>R</i><sub>T</sub>)</span>' +
            '</div>' +
            '<ul>' +
              '<li><strong>Kárforrások:</strong> <strong>S1</strong> építménybe csapás, <strong>S2</strong> építmény környezetébe, <strong>S3</strong> csatlakozó szolgáltatásba (kábel/cső), <strong>S4</strong> szolgáltatás környezetébe.</li>' +
              '<li><strong>Kárfajták:</strong> <strong>D1</strong> élőlények sérülése (érintési/lépésfeszültség), <strong>D2</strong> fizikai kár (tűz, robbanás, mechanikai/vegyi), <strong>D3</strong> belső villamos/elektronikus rendszerek meghibásodása (LEMP).</li>' +
              '<li><strong>Veszteségek és elviselhető kockázat (<i>R</i><sub>T</sub>):</strong> <strong>L1 / R1</strong> emberi élet (<strong><i>R</i><sub>T</sub> = 10<sup>−5</sup> 1/év</strong>), <strong>L2 / R2</strong> közszolgáltatás (<strong><i>R</i><sub>T</sub> = 10<sup>−3</sup> 1/év</strong>), <strong>L3 / R3</strong> kulturális örökség (<strong><i>R</i><sub>T</sub> = 10<sup>−3</sup> 1/év</strong>), <strong>L4 / R4</strong> gazdasági érték (gazdaságos a védelem, ha <i>C</i><sub>RL</sub> + <i>C</i><sub>PM</sub> &lt; <i>C</i><sub>L</sub>).</li>' +
              '<li><strong>Környezeti elhelyezkedési tényező (<i>C</i><sub>d</sub>):</strong> 0,25 (magasabb épületekkel/fákkal körülvéve), 0,5 (azonos magasságúakkal körülvéve), 1 (magában álló), 2 (magában álló hegytetőn/dombtetőn).</li>' +
            '</ul>'
        },
        {
          heading: 'LPL I–IV fokozatok, külső villámvédelem szerkesztési módszerei és MSZ 274',
          source: 'Villved1-62305_risk.pdf, 23., 26. oldal; villved2.pdf, 2–23., 34–38., 105. oldal',
          html:
            '<table class="data-table">' +
              '<thead><tr><th>Villámvédelmi szint (LPL / LPS)</th><th>Max. 1. csúcsáram (10/350 μs)</th><th>Min. csúcsáram</th><th>Gördülő gömb sugara (<i>r</i>)</th><th>Felfogóháló rácsmérete (<i>w</i><sub>m</sub>)</th><th>Levezetők távolsága</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>LPL I</strong> (legszigorúbb)</td><td>200 kA</td><td>3 kA</td><td><strong>20 m</strong></td><td><strong>5 × 5 m</strong></td><td>10 m</td></tr>' +
                '<tr><td><strong>LPL II</strong></td><td>150 kA</td><td>5 kA</td><td><strong>30 m</strong></td><td><strong>10 × 10 m</strong></td><td>10 m</td></tr>' +
                '<tr><td><strong>LPL III</strong></td><td>100 kA</td><td>10 kA</td><td><strong>45 m</strong></td><td><strong>15 × 15 m</strong></td><td>15 m</td></tr>' +
                '<tr><td><strong>LPL IV</strong></td><td>100 kA</td><td>16 kA</td><td><strong>60 m</strong></td><td><strong>20 × 20 m</strong></td><td>20 m</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>A külső villámvédelem geometriai szerkesztési módszerei (villved2.pdf, 12–20. o.):</strong></p>' +
            '<ol>' +
              '<li><strong>Védőszög módszer</strong> (MSZ EN 62305 és MSZ 274): tg(α) = <i>x/h</i>; az MSZ EN 62305-ben α a felfogó magasságától (<i>h</i>) és az LPS osztálytól függ. Egyszerű épületeknél jól használható (tetőperemnél vigyázni kell az α<sub>1</sub> vs. α<sub>2</sub> ellentmondásra!).</li>' +
              '<li><strong>Gördülő gömb módszer</strong> (MSZ EN 62305 és MSZ 274; Dr. Horváth Tibor ábrája): <i>r</i> sugarú képzeletbeli gömböt gördítünk az épületen és a felfogókon; ahová a gömb nem tud behatolni, az védett tér. Minél szigorúbb a fokozat, annál kisebb <i>r</i> (62305: 20/30/45/60 m; MSZ 274 V3–V6: 100/80/45/20 m). Ideális bonyolult 3D geometriákhoz és számítógépes tervezőprogramokhoz (pl. <strong>DEHN</strong>).</li>' +
              '<li><strong>Felfogóháló rácsméretének megadása (hálós módszer)</strong> (<em>csak MSZ EN 62305</em>): nagy, sík tetőfelületeken <i>w</i><sub>m</sub> rácsméretű (5×5 .. 20×20 m) felfogóháló létesítése.</li>' +
              '<li><strong>(Beírt) körlapos módszer</strong> (<em>csak a régi MSZ 274-ben</em>): tetőfelületre beírt <i>d</i> átmérőjű körlap (V3: 20 m, V4: 15 m).</li>' +
            '</ol>' +
            '<p><strong>MSZ 274 (nem norma szerinti villámvédelem, 2–9., 22., 34–38. o.):</strong> besorolás R1–R5 (rendeltetés), M1–M5 (magasság/környezet), T1–T5 (tető), K (körítőfal), S (szennyezettség) → fokozatok: felfogó V0–V6, levezető L0–L5, földelő F0–F4r (rúdföldelő &gt;2 m, vízszintes &gt;4 m, lemez/alapozás &gt;5 m²; F3r/F4r: <i>R</i><sub>E</sub> &lt; 3ρ/√<i>A</i> vagy &lt;2 Ω). Eredő áramút közelítése: 1/<i>l</i><sub>E</sub> = ∑(1/<i>l</i><sub>i</sub>).</p>'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-12',
          question: 'Milyen geometriai szerkesztési módszereket használnak a külső villámvédelem tervezéséhez? Mi a zónás villámvédelem, mi jellemző a zónahatárokra? (Milyen eszközöket telepítünk a zónahatárokra?)',
          source: 'kerdessor.pdf, 2. oldal; villved2.pdf, 12–20., 47–48., 79., 90–101. oldal; Villved1-62305_risk.pdf, 24–25. oldal',
          checklist: [
            '1. Védőszög módszer (tg α = x/h; egyszerű épületek; MSZ EN 62305-ben α függ h-tól és LPL-től)',
            '2. Gördülő gömb módszer (r = 20 / 30 / 45 / 60 m LPL I–IV-hez; bonyolult 3D geometriák, DEHN szoftver)',
            '3. Hálós módszer / felfogóháló rácsmérete (csak MSZ EN 62305: 5×5 / 10×10 / 15×15 / 20×20 m; lapostetők) — említve a régi MSZ 274 körlapos módszerét is',
            'Zónás villámvédelem (LPZ): az épület koncentrikus, befelé egyre csökkenő villám- és LEMP-terhelésű terekre bontása (LPZ 0A, 0B, 1, 2…)',
            'Zónahatárok jellemzői: térbeli elektromágneses árnyékolás + minden belépő fém/kábel kezelése + biztonsági távolságok (s)',
            'Zónahatárokra telepített eszközök: EPH összekötő sínek (fémes csövek, árnyékolások) és koordinált túlfeszültség-védelmi eszközök (SPD: 0A/1→T1 szikraköz, 1/2→T2 varisztor, 2/készülék→T3 dióda)'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Külső villámvédelem geometriai szerkesztési módszerei (MSZ EN 62305):</strong>' +
                '<ul>' +
                  '<li><strong>Védőszög módszer:</strong> tg(α) = <i>x/h</i>; a felfogó alatti védett teret az α védőszögű kúp/ék határolja (α a felfogó magasságától és az LPS fokozattól függ). Egyszerű geometriájú épületeknél használatos.</li>' +
                  '<li><strong>Gördülő gömb módszer:</strong> <i>r</i> sugarú képzeletbeli gömböt gördítünk az épületen és a felfogókon (LPL I–IV: <strong>20 / 30 / 45 / 60 m</strong>); a gömb által nem érintett tér a védett tér. Bonyolult 3D szerkezetekhez és tervezőprogramokhoz (pl. <strong>DEHN</strong>) ideális.</li>' +
                  '<li><strong>Felfogóháló rácsméretének megadása (hálós módszer):</strong> nagy, sík tetőfelületek védelme <i>w</i><sub>m</sub> rácsméretű hálóval (LPL I–IV: <strong>5×5 / 10×10 / 15×15 / 20×20 m</strong>). <em>(A régi MSZ 274 ehelyett a beírt körlapos módszert használta.)</em></li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Zónás villámvédelem (LPZ):</strong> Az épületet egymásba ágyazott villámvédelmi zónákra (LPZ 0<sub>A</sub> → LPZ 0<sub>B</sub> → LPZ 1 → LPZ 2…) osztjuk, amelyekben a villámáram és az elektromágneses tér (LEMP) befelé haladva lépcsőzetesen csökken.</li>' +
              '<li><strong>Zónahatárok jellemzői és a telepített eszközök:</strong>' +
                '<ul>' +
                  '<li>A zónahatár <em>térbeli árnyékolást</em> biztosít (épület vasalása, fémburkolat, szekrényház) — Faraday-lyuk nélkül.</li>' +
                  '<li>Minden zónahatáron átlépő fémes csövet és kábelárnyékolást be kell kötni a <strong>zónahatári egyenpotenciálú összekötésbe (EPH)</strong>.</li>' +
                  '<li>Minden átlépő aktív (energia- és távközlési) vezetéken koordinált <strong>túlfeszültség-védelmi eszközt (SPD)</strong> telepítünk: 0<sub>A</sub>→1 határon T1 villámáram-levezetőt (szikraköz, 10/350 μs), 0<sub>B</sub>/1 ill. 1→2 határon T2 túlfeszültség-korlátozót (varisztor, 8/20 μs), 2→készülék határon T3 finomvédelmet (szuppresszor dióda).</li>' +
                '</ul>' +
              '</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 13 ====================
    {
      id: 13,
      title: '13. Adatcsere az egyes tervezőrendszerek között. A DXF formátum alkalmazása.',
      shortTitle: 'Adatcsere, DXF & WS-CAD alaprajz',
      summary: 'Szakági adatcsere módjai, a DXF (Drawing Exchange Format) szöveges felépítése, szekciói és csoportkódjai, valamint AutoCAD alaprajzok importálása és kezelése WS-CAD-ben.',
      sources: [
        'kerdessor.pdf (2. o.)',
        'dxf_alapok.pdf (1–15. o.)',
        'szgterv_gyak_dimensions.pdf (2. o.)',
        'installacios_terv.pdf (2. o.)',
        'WSCAD_SUITE_X_Elso_lepesek.pdf (6., 9., 18. o.)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'Szakági adatcsere és a DXF (Drawing Exchange Format) felépítése',
          source: 'dxf_alapok.pdf, 1–15. oldal; szgterv_gyak_dimensions.pdf, 2. oldal',
          html:
            '<p>A tervezési láncban eltérő szakági programok működnek együtt: építész (ArchiCAD, ArCAD), épületgépész (AutoCAD), villamos tervező (WS-CAD, EPLAN), kivitelező és üzemeltető. Az átadás módjai: vágólap (<code>COPY</code> → Ctrl+V, pl. Wordbe, de a teljes képernyőterületet viszi át), grafikus/vektoros <code>EXPORT</code> (WMF, PS), illetve szabványos CAD adatcsere-fájl, elsősorban <strong>DXF</strong> (AutoCAD <code>SAVE</code> paranccsal DXF formátumban).</p>' +
            '<ul>' +
              '<li><strong>A DXF lényege:</strong> egyszerű <strong>ASCII szövegfájl</strong> → <em>előnye</em>, hogy közvetlenül megtekinthető, szerkeszthető és saját programból is generálható; <em>hátránya</em> a nagy viszonylagos fájlméret.</li>' +
              '<li><strong>Szerkezete:</strong> egymást követő <strong>csoportkód – érték</strong> sorpárokból áll (érték lehet szöveg, egész, decimális vagy hexadecimális). Szekciók kerete: <code>0 / SECTION</code> … <code>0 / ENDSEC</code>, fájl vége: <code>0 / EOF</code>.</li>' +
            '</ul>' +
            '<table class="data-table">' +
              '<thead><tr><th>DXF szekció</th><th>Tartalma és szerepe</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>HEADER</strong></td><td>Rajz globális változói (<code>$ACADVER</code>, <code>$INSBASE</code>, <code>$EXTMIN/$EXTMAX</code>, <code>$LIMMIN/$LIMMAX</code>, <code>$ORTHOMODE</code>, <code>$REGENMODE</code>, <code>$FILLMODE</code>, <code>$TEXTSIZE</code>).</td></tr>' +
                '<tr><td><strong>TABLES</strong></td><td>Vonaltípusok (<code>LTYPE</code>, pl. <code>CONTINUOUS</code>), fóliák (<code>LAYER</code>), <code>UCS</code>, méretstílusok (<code>DIMSTYLE</code>).</td></tr>' +
                '<tr><td><strong>BLOCKS</strong></td><td>Blokkdefiníciók (<code>0 / BLOCK</code> … <code>0 / ENDBLK</code>). <em>Fontos:</em> több fogadó program kéri a blokkok felrobbantását (<code>EXPLODE</code>), ekkor az <code>INSERT</code> helyett a konkrét entitások kerülnek kiírásra!</td></tr>' +
                '<tr><td><strong>ENTITIES</strong></td><td><strong>A megjelenítendő grafikus objektumok — önmagában is szükséges és elégséges szekció!</strong> (<code>dxf_alapok.pdf</code>, 5. o.)</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>Legfontosabb DXF csoportkódok:</strong> <code>0</code> entitás/szekció típusa (<code>LINE</code>, <code>CIRCLE</code>, <code>ARC</code>, <code>3DFACE</code>, <code>INSERT</code>); <code>2</code> név; <code>5</code> hexadecimális handle (elhagyható); <strong><code>8</code> fólia (layer) neve</strong> (kötelező, a <code>"0"</code> mindig létezik); <strong><code>62</code> színkód</strong> (1=piros, 2=sárga, 3=zöld, 4=világoskék, 250–255 szürke); <code>10, 20, 30</code> kezdőpont/középpont (X,Y,Z); <code>11, 21, 31</code> végpont (vagy 3DFACE 2. csúcsa; 12/22/32 és 13/23/33 a 3–4. csúcs); <code>40</code> sugár; <code>50, 51</code> kezdő- és végszög (<code>ARC</code>); <code>70</code> él-láthatósági bitmező (<code>3DFACE</code>: 0 = minden él látszik, <i>i</i>. él láthatatlan → +2<sup><i>i</i></sup>).</p>',
          tip: 'Vizsgabuktató: a négy DXF szekció közül az ENTITIES szekció önmagában is szükséges és elégséges! A 8-as kód a fólia (layer) neve, a 62-es a színkód!'
        },
        {
          heading: 'AutoCAD alaprajzok importálása és kezelése WS-CAD-ben',
          source: 'installacios_terv.pdf, 2. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 6., 9., 18. oldal; dxf_alapok.pdf, 13. oldal',
          html:
            '<ul>' +
              '<li><strong>Munkafolyamat:</strong> a gyakorlatban az építészeti alaprajz előbb készül el (pl. AutoCAD / ArchiCAD DWG vagy DXF formátumban). A WS-CAD <strong>Installációs terv (EI)</strong> modulja lehetővé teszi az AutoCAD-ben készült alaprajz <strong>betöltését / importálását</strong> (DXF/DWG interfészen át; megjegyzés: demó verzióban az export/import korlátozott lehet).</li>' +
              '<li><strong>Háttérfólia kezelése:</strong> az importált építészeti alaprajz <strong>háttérfóliára</strong> kerül. A nézetet vezérlő eszköztár <strong>„Háttérfólia letiltása / engedélyezése”</strong> gombjával (<code>WSCAD_SUITE_X_Elso_lepesek.pdf</code>, 9. o.) zárolható az alaprajz, így szerkesztés közben nem mozdítható el és nem törölhető véletlenül, miközben a villamos szerelvényeket (cikkszámmal, beépítési magassággal) és kábelnyomvonalakat fölé helyezzük.</li>' +
              '<li><strong>Önálló szerkesztés és blokk-kompatibilitás:</strong> igény esetén a WS-CAD maga is tud alaprajzot szerkeszteni (Fal, Ajtó, Ablak eszközök). Ha a forrás AutoCAD rajz összetett blokkokat tartalmaz, amelyeket az importáló program nem kezel helyesen, exportálás előtt célszerű a blokkokat szétbontani (<code>EXPLODE</code>).</li>' +
            '</ul>'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-13',
          question: 'Hogyan valósítható meg az adatcsere különböző tervezőprogramok között? Milyen lehetőséget biztosít a WS-CAD az AutoCAD-ben készített alaprajzok kezelésére?',
          source: 'kerdessor.pdf, 2. oldal; dxf_alapok.pdf, 2–15. oldal; installacios_terv.pdf, 2. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 6., 9., 18. oldal',
          checklist: [
            'Adatcsere szükségessége a szakágak között (építész ArchiCAD/ArCAD, gépész AutoCAD, villamos WS-CAD/EPLAN, kivitelező)',
            'Adatátviteli módok: vágólap (COPY/Ctrl+V), vektoros/grafikus export (WMF, PS), szabványos CAD csereformátum (DXF / DWG)',
            'DXF jellemzői: ASCII szövegfájl (olvasható, programból generálható, de nagyobb fájlméret), kód–érték párok',
            'DXF szekciók: HEADER, TABLES, BLOCKS (EXPLODE szerepe!), ENTITIES (önmagában szükséges és elégséges!) + fő kódok (0, 8 layer, 62 szín, 10/20/30 koordináták)',
            'WS-CAD alaprajz-kezelés: AutoCAD (DXF/DWG) alaprajz importálása az Installációs terv (EI) modulba háttérfóliaként',
            'Háttérfólia letiltása/engedélyezése a nézet eszköztáron (védelem véletlen módosítás ellen), villamos objektumok és magassági adatok elhelyezése fölötte (valamint saját Fal/Ajtó/Ablak szerkesztés lehetősége)'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Adatcsere különböző tervezőprogramok között:</strong>' +
                '<ul>' +
                  '<li><em>Szakági együttműködés:</em> az építész (ArchiCAD, ArCAD), épületgépész (AutoCAD) és villamos tervező (WS-CAD, EPLAN) közötti átjáráshoz szabványos csereformátum szükséges.</li>' +
                  '<li><em>Módjai:</em> egyszerű vágólapos másolás (dokumentumokba, pl. Wordbe), grafikus/vektoros export (WMF, PS), valamint a legfontosabb CAD csereformátum, a <strong>DXF (Drawing Exchange Format)</strong> (ill. DWG).</li>' +
                  '<li><em>A DXF formátum:</em> ASCII szöveges fájl (előnye: közvetlenül olvasható és programból generálható; hátránya: nagyobb méret), amely <strong>csoportkód–érték</strong> párokból és négy fő szekcióból áll: <code>HEADER</code> (globális változók), <code>TABLES</code> (fóliák, vonaltípusok), <code>BLOCKS</code> (blokkok — idegen szoftverhez sokszor érdemes <code>EXPLODE</code> paranccsal szétbontani!), és <code>ENTITIES</code> (grafikus elemek — <em>önmagában is szükséges és elégséges</em>). Fő kódok: <code>0</code> típus, <code>8</code> fólia, <code>62</code> szín, <code>10/20/30</code> koordináták.</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>AutoCAD alaprajzok kezelése WS-CAD-ben:</strong>' +
                '<ul>' +
                  '<li>A WS-CAD <strong>Installációs terv (EI)</strong> modulja képes a meglévő (AutoCAD-ben készített DWG/DXF) építészeti alaprajz <strong>betöltésére / importálására</strong>.</li>' +
                  '<li>A betöltött alaprajz <strong>háttérfóliára</strong> kerül, amely a nézet eszköztár <em>„Háttérfólia letiltása/engedélyezése”</em> gombjával zárolható, így a villamos tervezés során nem módosítható vagy mozdítható el véletlenül.</li>' +
                  '<li>A zárolt alaprajz fölé helyezzük el a valós fizikai méretekkel és beépítési magassággal rendelkező villamos objektumokat (dugaljak, kapcsolók, lámpatestek) és kábelnyomvonalakat (amiből a program automatikusan számolja a kábelhosszat), szükség esetén pedig a WS-CAD saját alaprajz-szerkesztő (Fal, Ajtó, Ablak) eszközei is használhatók.</li>' +
                '</ul>' +
              '</li>' +
            '</ol>'
        }
      ]
    }
  );
})();
