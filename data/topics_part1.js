(function () {
  'use strict';
  var T = window.EXAM_DATA.topics;

  T.push(
    // ==================== TÉMAKÖR 1 ====================
    {
      id: 1,
      title: '1. Bevezetés. A tervezés, mint műszaki kommunikáció. Alapfogalmak, általános szabályok. A számítógépes tervezés területei.',
      shortTitle: 'Műszaki kommunikáció & CAXX',
      summary: 'A tervezés közvetett ember–ember kommunikációs modellje, a CAXX hierarchia, célszoftverek, kommunikációs csatornák és a négy kommunikációs probléma.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'szgterv_Bevezetes.pdf (1–22. o.)',
        'Ecodialhoz.pdf (1., 4. o.)',
        'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf (39. dia)',
        'dxf_alapok.pdf (2. o.)'
      ],
      diagrams: ['comm_flow'],
      sections: [
        {
          heading: 'A számítógéppel segített mérnöki munka területei (CAXX hierarchia)',
          source: 'szgterv_Bevezetes.pdf, 6–7. oldal; dxf_alapok.pdf, 2. oldal; Ecodialhoz.pdf, 1. oldal',
          html:
            '<p>A számítógéppel segített mérnöki tevékenységek a <strong>CIM</strong> (Computer Integrated Manufacturing) ernyője alatt a <strong>CAE</strong> (Computer Aided Engineering) területeire bomlanak:</p>' +
            '<table class="data-table">' +
              '<thead><tr><th>Rövidítés</th><th>Angol elnevezés</th><th>Magyar jelentés</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>CIM</strong></td><td>Computer Integrated Manufacturing</td><td>Számítógéppel integrált gyártás (legfelső szint)</td></tr>' +
                '<tr><td><strong>CAE</strong></td><td>Computer Aided Engineering</td><td>Számítógéppel segített mérnöki munka</td></tr>' +
                '<tr><td><strong>CAD</strong></td><td>Computer Aided Design</td><td>Számítógéppel segített tervezés</td></tr>' +
                '<tr><td><strong>CAM</strong></td><td>Computer Aided Manufacturing</td><td>Számítógéppel segített gyártás</td></tr>' +
                '<tr><td><strong>CAPP</strong></td><td>Computer Aided Process Planning</td><td>Számítógéppel segített folyamattervezés</td></tr>' +
                '<tr><td><strong>CAT</strong></td><td>Computer Aided Testing</td><td>Számítógéppel segített mérés / ellenőrzés</td></tr>' +
                '<tr><td><strong>CAS</strong></td><td>Computer Aided Scheduling</td><td>Számítógéppel segített ütemezés</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>Az épületvillamossági számítógépes tervezés fő feladatkörei és tipikus célszoftverei:</strong></p>' +
            '<ul>' +
              '<li><strong>Tervkészítés és villamos dokumentáció:</strong> <em>WS-CAD</em>, <em>EPLAN</em> (kapcsolási vázlat, szekrényterv, installációs terv, automatikus listák); <em>AutoCAD</em> (2D/3D általános CAD, épületgépészet, alaprajzok); <em>ArchiCAD / ArCAD</em> (építészeti alaprajzok).</li>' +
              '<li><strong>Méretezés és készülékkiválasztás:</strong> <em>EcoStruxure Power Design – Ecodial</em> (korábban MyEcodial: keresztmetszet, feszültségesés, zárlati áram, szelektivitás, áramütés elleni védelem).</li>' +
              '<li><strong>Modellezés és szimuláció:</strong> <em>DiaLUX / Relux</em> (világítástechnikai tervezés, 3D belső terek, interflexió), <em>DEHN / IEC kockázatszámító program</em> (villámvédelmi kockázatelemzés, gördülő gömb), <em>MAPLE</em> (matematikai/felharmonikus számítások).</li>' +
            '</ul>',
          tip: 'A hivatalos mintavizsga 8. kérdése pontosan a CAD / CAM / CAPP / CAT párosítását kéri számon! Figyelj rá: CAPP = folyamattervezés, CAT = mérés/ellenőrzés.'
        },
        {
          heading: 'Ember–ember interakció és az információátvitel folyamata',
          source: 'szgterv_Bevezetes.pdf, 8–10. oldal',
          html:
            '<p>A tervező munkája során háromféle ember–ember interakcióval találkozik:</p>' +
            '<ul>' +
              '<li><strong>Interperszonális (E ↔ E):</strong> közvetlen kétoldalú kapcsolat metakommunikációval (pl. tervező–megrendelő tárgyalás, specifikáció egyeztetése).</li>' +
              '<li><strong>Multiperszonális (E → több E):</strong> egy közlő több befogadóhoz szól (pl. műszaki előadás, kivitelezői eligazítás).</li>' +
              '<li><strong>Közvetett (E → T → E):</strong> a felek között egy tárgy/dokumentum (<strong>T = tervdokumentáció</strong>) közvetít, így <em>nincs közvetlen visszacsatolás és metakommunikáció</em>. A <strong>tervkészítés</strong> tipikusan közvetett kommunikáció!</li>' +
            '</ul>' +
            '<table class="data-table">' +
              '<thead><tr><th>Tér / Idő viszony</th><th>Egyidejű</th><th>Egymás utáni</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Egybeeső tér</strong></td><td>Előadás, beszélgetés</td><td>Tervtár, irattár</td></tr>' +
                '<tr><td><strong>Elkülönülő tér</strong></td><td>Televízió, telefon, INTERNET</td><td>Levél (és tervdokumentáció átadása)</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>A folyamatábra kulcsdefiníciói:</strong></p>' +
            '<ul>' +
              '<li><strong>Kommunikátor</strong> = <em>Információ-forrás + Adó (kódoló)</em>.</li>' +
              '<li><strong>Interpretátor</strong> = <em>Vevő (dekódoló) + Információ-befogadó</em>.</li>' +
              '<li>Az <em>Adó</em> az információt <strong>jellé</strong> kódolja, amely a <strong>csatornán</strong> (papír tervrajz vagy digitális fájl) halad át, miközben <strong>zajforrás</strong> (félreértés, nyomtatási hiba, elírás, konverziós veszteség) torzíthatja.</li>' +
            '</ul>',
          tip: 'Hivatalos 9. vizsgakérdés: „Mit nevezünk kommunikátornak?” Válasz: információ-forrás + adó! Ne keverd össze az interpretátorral (vevő + információ-befogadó).'
        },
        {
          heading: 'Műszaki kommunikáció csatornái, papír vs. digitális terv és a 4 kommunikációs probléma',
          source: 'szgterv_Bevezetes.pdf, 11–20. oldal',
          html:
            '<p>Sikeres műszaki kommunikációhoz <strong>közös kódkészlet</strong> (szabványos rajzjelek, fogalmak) szükséges. Három csatornát különböztetünk meg:</p>' +
            '<ul>' +
              '<li><strong>Nyelvi csatorna:</strong> írásbeli (műszaki leírás, mérési jegyzőkönyvek) és szóbeli (előadás, utasítás, tárgyalás).</li>' +
              '<li><strong>Rajzi csatorna:</strong> térbeli (modell, makett), síkbeli (axonometrikus/perspektív rajz, fénykép) és egyszerűsített (vázlatok, magyarázó ábrák, térképek). A képek értelmezésének pillérei: <em>Kód</em>, <em>Felirat</em> (pl. K1), <em>Kontextus</em>. A sík–tér ábrázolás konfliktusaira példák a Penrose-háromszög és Escher grafikái (Belvedere, Emelkedés és ereszkedés).</li>' +
              '<li><strong>Matematikai csatorna:</strong> elméleti (kommunikáció- és információelmélet, logika, algoritmusok, geometria) és gyakorlati (diagramok, folyamatábrák, matematikai modellek).</li>' +
            '</ul>' +
            '<table class="data-table">' +
              '<thead><tr><th>Hordozó</th><th>Előnyök</th><th>Hátrányok</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Papíralapú terv</strong></td><td>Az interpretátor maga az ember, nem igényel dekódoló technikai eszközt.</td><td>Nehézkes sokszorosítás, helyigényes tárolás, fizikai elhasználódás.</td></tr>' +
                '<tr><td><strong>Számítógépes terv</strong></td><td>Információtorzulás nélkül továbbadható, könnyen sokszorosítható és módosítható.</td><td>Technikai eszköz (hardver + kompatibilis szoftver) kell a dekódoláshoz.</td></tr>' +
              '</tbody>' +
            '</table>' +
            '<p><strong>A kommunikáció 4 alapproblémája (szgterv_Bevezetes.pdf, 20. o.):</strong></p>' +
            '<ol>' +
              '<li><strong>Ismeretelméleti probléma:</strong> van-e közlésre alkalmas információ, illetve fennáll-e ez iránti igény?</li>' +
              '<li><strong>Technikai probléma:</strong> milyen pontosan vihetők át a jelek (jel/zaj viszony javítása)?</li>' +
              '<li><strong>Szemantikai probléma:</strong> az átvitt információ <em>milyen pontosan hordozza a kívánt jelentést</em>?</li>' +
              '<li><strong>Hatékonysági probléma:</strong> az információ milyen hatékonysággal váltja ki a kívánt hatást (pl. hibátlan kivitelezést)?</li>' +
            '</ol>',
          tip: 'Hivatalos 3. vizsgakérdés: a kívánt jelentés pontos hordozása a SZEMANTIKAI probléma! A jelátvitel pontossága a technikai, a kívánt hatás kiváltása a hatékonysági.'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-1a',
          question: 'Ismertesse az épületvillamossági tervezést a műszaki kommunikáció szempontjából! (Kommunikáció általános folyamatábrája, megfeleltetés a tervkészítés esetére.)',
          source: 'kerdessor.pdf, 1. oldal; szgterv_Bevezetes.pdf, 8–20. oldal',
          checklist: [
            'Közvetett ember–ember interakció (E → T → E), nincs metakommunikáció és azonnali visszajelzés',
            'Folyamatábra elemei: Információforrás → Adó (kódoló) → [Jel] → Csatorna (← Zajforrás) → Vevő (dekódoló) → Információbefogadó',
            'Kommunikátor (forrás + adó) és Interpretátor (vevő + befogadó) pontos meghatározása',
            'Megfeleltetés tervkészítésre: tervező gondolata, szabványos rajzjelek/CAD kódolás, papír/DXF csatorna, zajok (elírás, szoftverkonverzió), kivitelező értelmezése',
            'Három csatorna (nyelvi, rajzi, matematikai) és közös kódkészlet szükségessége',
            'Négy kommunikációs probléma (ismeretelméleti, technikai, szemantikai, hatékonysági) és papír vs. digitális terv összevetése'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Kommunikációs típus:</strong> Az épületvillamossági tervkészítés <em>közvetett ember–ember kommunikáció</em> (E → T → E), ahol a közvetítő tárgy (T) maga a tervdokumentáció. Mivel a tervező és a kivitelező térben és időben elválik, nincs metakommunikáció, ezért elengedhetetlen az egyértelmű, szabványos <strong>közös kódkészlet</strong>.</li>' +
              '<li><strong>Általános folyamatábra és megfeleltetés:</strong>' +
                '<ul>' +
                  '<li><strong>Kommunikátor</strong> = <em>Információ-forrás</em> (tervező mérnök koncepciója, méretezési eredményei) + <em>Adó / kódoló</em> (a koncepció átírása szabványos rajzjelekre, MSZ EN 61346 azonosítókra, műszaki leírásra CAD/WS-CAD segítségével).</li>' +
                  '<li><strong>Csatorna és Jel:</strong> a rögzített papír tervrajz vagy digitális fájl (PDF, DWG/DXF).</li>' +
                  '<li><strong>Zajforrás és Zaj:</strong> nyomtatási elmosódás, nem szabványos jel, hiányos felirat, adatcsere (DXF) konverziós hibája, elírás.</li>' +
                  '<li><strong>Interpretátor</strong> = <em>Vevő / dekódoló</em> (tervolvasó ember vagy megjelenítő CAD szoftver) + <em>Információ-befogadó</em> (a kivitelező/üzemeltető szakember, aki a terv alapján megvalósítja a rendszert).</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Csatornák:</strong> nyelvi (műszaki leírás, mérési jegyzőkönyv, szóbeli egyeztetés), rajzi (tervrajzok, kapcsolási vázlatok; kód–felirat–kontextus egysége) és matematikai (számítások, diagramok, modellek).</li>' +
              '<li><strong>Négy probléma:</strong> ismeretelméleti (van-e közlendő/igény), technikai (jelátvitel pontossága, jel/zaj), szemantikai (jelentés egyértelműsége), hatékonysági (hibátlan megvalósítás kiváltása). Papíralapon nem kell dekódoló eszköz, de nehezebb sokszorosítani/tárolni; számítógépes formában torzulásmentesen sokszorosítható, de dekódoló eszköz kell hozzá.</li>' +
            '</ol>'
        },
        {
          id: 'bq-1b',
          question: 'Tekintse át, milyen területei vannak a számítógéppel segített mérnöki munkának! Ismertesse (néhány konkrét programot megnevezve), milyen tipikus feladatok megoldásához használnak számítógépes célszoftvert!',
          source: 'kerdessor.pdf, 1. oldal; szgterv_Bevezetes.pdf, 6–7. oldal; dxf_alapok.pdf, 2. oldal; Ecodialhoz.pdf, 1. oldal',
          checklist: [
            'CAXX hierarchia: CIM → CAE → CAD, CAM, CAT + CAPP, CAS rövidítések pontos feloldása',
            'Épületvillamossági 4 fő feladatcsoport: méretezés, készülékkiválasztás, modellezés, tervkészítés',
            'Tervkészítő/CAD szoftverek: WS-CAD, EPLAN, AutoCAD, ArchiCAD/ArCAD',
            'Hálózatméretező szoftver: EcoStruxure Power Design – Ecodial (keresztmetszet, zárlat, szelektivitás, ÁÜTV)',
            'Világítástechnikai tervezőprogramok: DiaLUX, Relux (3D tér, megvilágítás, energiaigény)',
            'Villámvédelmi és matematikai szoftverek: DEHN / IEC kockázatszámító program, MAPLE'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Számítógéppel segített mérnöki területek (CAXX):</strong> A legátfogóbb keret a <strong>CIM</strong> (Computer Integrated Manufacturing), ezen belül a <strong>CAE</strong> (Computer Aided Engineering) fogja össze a mérnöki munkát: <strong>CAD</strong> (tervezés), <strong>CAM</strong> (gyártás), <strong>CAT</strong> (mérés/ellenőrzés), kiegészülve a <strong>CAPP</strong> (folyamattervezés) és <strong>CAS</strong> (ütemezés) területekkel.</li>' +
              '<li><strong>Tipikus épületvillamossági feladatok és célszoftverek:</strong>' +
                '<ul>' +
                  '<li><em>Tervdokumentáció készítés (CAD):</em> <strong>WS-CAD</strong> és <strong>EPLAN</strong> (áramútterv, szekrényterv 2D/3D, installációs terv, automatikus kábel-, anyag- és sorkapocslisták); <strong>AutoCAD</strong> (2D/3D alaprajzok, nyomvonaltervek); <strong>ArchiCAD / ArCAD</strong> (építészeti alaprajzok).</li>' +
                  '<li><em>Hálózatméretezés és készülékkiválasztás:</em> <strong>EcoStruxure Power Design – Ecodial</strong> (korábban MyEcodial): egyvonalas hálózat összeállítása, vezetékkeresztmetszet- és feszültségesés-számítás, zárlati áramok, védelmi készülékek kiválasztása, szelektivitási görbék és áramütés elleni védelem ellenőrzése.</li>' +
                  '<li><em>Világítástechnikai modellezés:</em> <strong>DiaLUX</strong> és <strong>Relux</strong>: 3D helyiségmodell, lámpatest-adatbázisok, megvilágítási eloszlás és világítási energiaigény számítása.</li>' +
                  '<li><em>Villámvédelem és speciális számítások:</em> <strong>DEHN</strong> (gördülő gömb / kockázatelemzés, MSZ EN 62305), <strong>IEC kockázatszámító</strong> szoftver, valamint <strong>MAPLE</strong> (felharmonikus/analitikus ellenőrző számítások).</li>' +
                '</ul>' +
              '</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 2 ====================
    {
      id: 2,
      title: '2. Az épületvillamossági tervezés tipikus feladatai. Szabványok, rendeletek.',
      shortTitle: 'Tervezési folyamat & Szabványok',
      summary: 'A szabványosítás célja, története, jogállása és legfontosabb villamos szabványai; a tervezési folyamat fő lépései a terhelésbecsléstől a védelmi készülékek kiválasztásáig.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'szgterv_Bevezetes.pdf (21–35. o.)',
        'szgterv_lakas.pdf (2–5., 15–23. o.)',
        'Terhelesfelmeres.pdf (2–16. o.)',
        'Betaplalas.pdf (1–10. o.)',
        'Ecodialhoz.pdf (4–11. o.)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'Szabványosítás: célja, története, szintjei és jogállása',
          source: 'szgterv_Bevezetes.pdf, 21–33. oldal',
          html:
            '<p>A <strong>szabványosítás célja</strong> a rendszeresen ismétlődő műszaki-gazdasági feladatok <strong>egységes, gazdaságos, jó minőségű és biztonságos</strong> megoldása. Gyakorlati feltételei: megegyezés a jelrendszerben, ötletszerű jel tiltása (új jelhez mindig jelmagyarázat kell) és egységes alkalmazás.</p>' +
            '<ul>' +
              '<li><strong>Történeti mérföldkövek:</strong> őskor/ókor (Ménész fáraó pecsétje, római vízvezetékek, alexandriai arany); tudatos szabványosítás a XIX. sz. elején (Anglia, <em>Whitworth 1841</em> csavarmenet); Magyarországon: 1435 mm-es vasúti nyomtáv, 1868 fiumei vasút, 1910 MEE Elektrotechnika (DIN hatás), 1921 MISZB, 1933 MSZI, <strong>1948–1995 között KÖTELEZŐ</strong> (1948 Iparügyi Min., 1951 MSZH), <strong>1995-től önkéntes</strong> (MSZT).</li>' +
              '<li><strong>Jogállás ma:</strong> a szabványok alapvetően <strong>ajánlottak</strong> (a régi kötelező elv helyébe a <em>termékfelelősség</em> lépett), azonban néhányat jogszabályba / <strong>rendeletbe</strong> emeltek át (pl. MSZ 274 villámvédelem).</li>' +
              '<li><strong>Szabványfajták és jelölések:</strong> vállalati (<code>+SZ</code>), ágazati (<code>MSZ-ágazati</code>), nemzeti (<code>MSZ</code> ill. <code>MSZ EN szám:év</code>; <code>K</code> = kiegészítés, <code>T</code> = tervezet, <code>J</code> = javaslat), regionális (<code>EN</code> — CENELEC), nemzetközi (<code>ISO</code>, <code>IEC</code>).</li>' +
              '<li><strong>Információforrások:</strong> Szabványügyi Közlöny, <em>www.mszt.hu</em>, MSZT Szabványinformációs Központ olvasóterme (1082 Budapest, Horváth Mihály tér 1.).</li>' +
            '</ul>',
          tip: 'Gyakori tesztkérdés: 1948–1995 között kötelezőek voltak a szabványok, 1995-től önkéntesek (ajánlottak), kivéve ha rendelet teszi kötelezővé!'
        },
        {
          heading: 'Főbb épületvillamossági szabványok',
          source: 'szgterv_Bevezetes.pdf, 24., 26., 34–35. oldal; autv.pdf, 45. oldal; Villved1-62305_risk.pdf, 2. oldal',
          html:
            '<table class="data-table">' +
              '<thead><tr><th>Szabvány jele</th><th>Tárgyköre</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>MSZ 2364 / MSZ HD 60364</strong></td><td>Épületek villamos berendezéseinek létesítése (4-41 áramütés elleni védelem, 430 túláram, 443 túlfeszültség, 520 kábelek, 540 földelés, 610 első ellenőrzés, 7xx különleges helyiségek: 701 fürdő, 702 medence, 703 szauna, 704 felvonulási, 710 gyógyászati, 712 napelem)</td></tr>' +
                '<tr><td><strong>MSZ EN 60617-2..12:2000</strong></td><td>Villamos rajzjelek (2–12. rész)</td></tr>' +
                '<tr><td><strong>MSZ EN 61346-1..2:2000 / :2001</strong></td><td>Ipari rendszerek, berendezések strukturálási alapelvei és referenciajelölései (készülékjelölések A–Z)</td></tr>' +
                '<tr><td><strong>MSZ EN ISO 5457:2000 (+A1:2010)</strong></td><td>Műszaki rajzok rajzlapjainak méretei és kialakítása</td></tr>' +
                '<tr><td><strong>MSZ ISO 3098</strong></td><td>Műszaki rajzok szabványbetűi</td></tr>' +
                '<tr><td><strong>MSZ EN 60529:2001</strong></td><td>Villamos gyártmányok burkolatai által nyújtott védettségi fokozatok (IP-kód)</td></tr>' +
                '<tr><td><strong>MSZ EN 60446:2000</strong></td><td>Vezetők azonosítása színekkel és számokkal</td></tr>' +
                '<tr><td><strong>MSZ EN 60898-1:2004 / 60947</strong></td><td>Háztartási kismegszakítók (60898) ill. ipari kapcsolókészülékek, kontaktorok, motorvédők (60947)</td></tr>' +
                '<tr><td><strong>MSZ EN 62305-1..4 / MSZ 274</strong></td><td>Norma szerinti villámvédelem (62305) / nem norma szerinti villámvédelem (274)</td></tr>' +
                '<tr><td><strong>MSZ EN 61140 / IEC 60479</strong></td><td>Áramütés elleni védelem közös szempontjai / áram élettani hatásai</td></tr>' +
                '<tr><td><strong>MSZ EN 13201:2015</strong></td><td>Szabadtéri / közvilágítási követelmények</td></tr>' +
              '</tbody>' +
            '</table>'
        },
        {
          heading: 'Az épületvillamossági tervezés folyamata és főbb lépései',
          source: 'szgterv_lakas.pdf, 2–5., 15–23. oldal; Terhelesfelmeres.pdf, 2–16. oldal; Betaplalas.pdf, 1–10. oldal; Ecodialhoz.pdf, 4–11. oldal',
          html:
            '<p>A tervezés alapvetően <strong>top-down</strong> (áttekintéstől a részletekig) vagy <strong>bottom-up</strong> (részletekből összeépítve) megközelítéssel halad. A fő mérnöki lépések:</p>' +
            '<ol>' +
              '<li><strong>Igényfelmérés és terhelésbecslés:</strong> az épület rendeltetése alapján a beépített teljesítmény (<i>P</i><sub>be</sub>, <i>S</i><sub>be</sub>) és a kihasználási/egyidejűségi tényezőkkel a <em>mértékadó teljesítmény</em> (<i>P</i><sub>m</sub>) meghatározása (egyedi összegzéssel, alapterületi fajlagos értékekkel vagy 3D világítási számítással).</li>' +
              '<li><strong>Betáplálás és hálózati rendszer kialakítása:</strong> családi háznál szigetelt szabadvezeték (ML/-30) vagy földkábel (csupasz szabadvezeték új létesítésnél tilos!), mérőhely és főelosztó; társasháznál felszálló fővezeték, PEN szétválasztás, EPH; nagyépületnél 3 fokozatú ellátás: <strong>III. üzemi</strong>, <strong>II. szükség</strong> (dízelgenerátor), <strong>I. szünetmentes</strong> (UPS + bypass).</li>' +
              '<li><strong>Áramkörök tagolása:</strong> világítás, dugaszolóaljzatok, nagyteljesítményű/különleges fogyasztók (tűzhely, bojler, mosógép, motorok) és vizes helyiségek (ÁVK-val védett) szétválasztása.</li>' +
              '<li><strong>Vezetékrendszer és keresztmetszet-meghatározás:</strong> szerelési mód kiválasztása (52F/52G/52H táblázatok), minimális keresztmetszet (52J: rögzített erősáram/világítás Cu 1,5 mm², Al 16 mm², jelző/vezérlő Cu 0,5 mm², hajlékony Cu 0,75 mm²), méretezés feszültségesésre és teljesítményveszteségre, kerekítés szabványos értékre, majd <em>melegedési ellenőrzés</em> a telepítési mód és a <i>k</i><sub>1</sub>, <i>k</i><sub>2</sub>, <i>k</i><sub>3</sub> korrekciós tényezők figyelembevételével.</li>' +
              '<li><strong>Védelmi készülékek kiválasztása és ellenőrzése:</strong> túlterhelés elleni védelem, zárlati megszakítóképesség és kábel hőállóság ellenőrzése, <em>áramütés elleni védelem</em> (lekapcsolási idő, hurokimpedancia <i>Z</i><sub>H</sub> ≤ <i>U</i><sub>f</sub> / <i>I</i><sub>α</sub>, ÁVK), valamint <em>szelektivitás / kaszkádolás</em> biztosítása (pl. EcoDial).</li>' +
              '<li><strong>Kiegészítő rendszerek és dokumentáció:</strong> világítási (DiaLUX), fázisjavítási, túlfeszültség- és villámvédelmi (DEHN) tervek elkészítése, majd a teljes tervdokumentáció (rajzok, műszaki leírás, anyaglisták) összeállítása.</li>' +
            '</ol>'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-2',
          question: 'Ismertesse az épületvillamossági tervezés folyamatát és főbb lépéseit! (Térjen ki a terhelésbecslésre, a vezetékkeresztmetszet-meghatározás szempontjaira és a védelmi készülékek kiválasztására!)',
          source: 'kerdessor.pdf, 1. oldal; szgterv_lakas.pdf, 2–23. oldal; Terhelesfelmeres.pdf, 7–29. oldal; Ecodialhoz.pdf, 4–18. oldal',
          checklist: [
            'Terhelésbecslés: beépített vs. mértékadó teljesítmény, becslési módszerek (egyedi, alapterületi VA/m² vagy W/m², tipikus táblázat, 3D világítás), egyidejűségi és kihasználási tényező',
            'Betáplálás (1f/3f, TN-S / TN-C-S, nagyépületnél üzemi/szükség/UPS) és áramkörök logikus tagolása',
            'Vezetékkeresztmetszet szempontjai: megengedett feszültségesés, teljesítményveszteség, melegedés (szerelési mód + k1, k2, k3), szabványos minimális keresztmetszet (52J)',
            'Védelmi készülékek kiválasztása: túlterhelés, zárlati megszakítóképesség és hőállóság, áramütés elleni védelem (Z_H ≤ U_f / I_α, TN 0,4 s / TT 0,2 s, ÁVK 30 mA)',
            'Szelektivitás (áram-, idő-, logikai) és kaszkádolás ellenőrzése, dokumentáció elkészítése'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Terhelésbecslés és energiaigény meghatározása:</strong> Meghatározzuk a fogyasztók <em>beépített teljesítményét</em> (<i>P</i><sub>be</sub> = ∑ <i>P</i><sub>i</sub>, motoroknál <i>P</i><sub>vill</sub> = <i>P</i><sub>m</sub> / η), majd kihasználási és egyidejűségi tényezőkkel kiszámítjuk a <em>mértékadó teljesítményt</em> (<i>P</i><sub>m</sub>, 10/15 perces csúcsterhelés), amely a csatlakozási kismegszakító és a főbetáplálás alapja. Ismeretlen fogyasztók esetén alapterületi fajlagos értékekkel (VA/m², W/m²) vagy 3D világítási szoftverrel becsülünk.</li>' +
              '<li><strong>Betáplálás és áramkörök tagolása:</strong> Kiválasztjuk a betáplálás módját (földkábel/szigetelt szabadvezeték, nagyépületnél III. üzemi, II. dízelgenerátoros szükség, I. szünetmentes UPS), kialakítjuk a földelési rendszert (TN-S / TN-C-S, EPH), és szétválasztjuk a világítási, dugalj-, nagyteljesítményű (tűzhely, bojler, motor) és vizes helyiségbeli áramköröket.</li>' +
              '<li><strong>Vezetékkeresztmetszet meghatározása:</strong>' +
                '<ul>' +
                  '<li>Számítás a <em>megengedett feszültségesés</em> (ε%) és/vagy <em>teljesítményveszteség</em> (α%) alapján, majd kerekítés felfelé a következő szabványos értékre.</li>' +
                  '<li>Ellenőrzés a <em>szabványos minimális keresztmetszetre</em> (52J táblázat: pl. rögzített erősáram Cu ≥ 1,5 mm²).</li>' +
                  '<li><em>Melegedési (áramterhelhetőségi) ellenőrzés</em> a telepítési mód (52F/52G/52H) és a környezeti hőmérséklet (<i>k</i><sub>1</sub>), közös csőben halmozott erek (<i>k</i><sub>2</sub>), ill. szomszédos csövek/kábelek (<i>k</i><sub>3</sub>) korrekciós tényezői alapján: <i>I</i><sub>m</sub> = <i>k</i><sub>1</sub> · <i>k</i><sub>2</sub> · <i>k</i><sub>3</sub> · <i>I</i><sub>A</sub> ≥ <i>I</i><sub>üzemi</sub>. (Felharmonikus terhelésnél fázis +50%, N 2×.)</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Védelmi készülékek kiválasztása és ellenőrzése:</strong>' +
                '<ul>' +
                  '<li><em>Túlterhelés és zárlat:</em> a kismegszakító/biztosító névleges árama (<i>I</i><sub>n</sub>) és karakterisztikája (B, C, D, gG) illeszkedjen a vezeték terhelhetőségéhez és a fogyasztó (pl. motor) indulási áramához; a megszakítóképesség haladja meg a beépítési pont max. zárlati áramát, a kábel bírja el a zárlati hőterhelést.</li>' +
                  '<li><em>Áramütés elleni védelem:</em> hurokimpedancia ellenőrzése (<i>Z</i><sub>H</sub> ≤ <i>U</i><sub>f</sub> / <i>I</i><sub>α</sub>) a szabványos lekapcsolási időn belül (230 V végáramkör: TN 0,4 s, TT 0,2 s), valamint 30 mA-es ÁVK alkalmazása.</li>' +
                  '<li><em>Szelektivitás:</em> hiba esetén csak a hibahelyhez legközelebbi védelem oldjon le (áram-, idő-, logikai vagy RCD szelektivitás).</li>' +
                '</ul>' +
              '</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 3 ====================
    {
      id: 3,
      title: '3. Házi feladatok kiadása, a feladat megoldásához szükséges lépések áttekintése mintaterv elemzésével.',
      shortTitle: 'Mintaterv, motorvédelem & elosztó',
      summary: 'Lakás- és ipari mintatervek felépítése, villamos motorok sajátosságai (tengelyteljesítmény, indulási és üresjárási áram, részterhelés) és elosztóberendezés tervezési szempontjai.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'szgterv_lakas.pdf (2–14., 24–28. o.)',
        'Terhelesfelmeres.pdf (9., 15., 22., 33–36. o.)',
        'WSCAD_SUITE_X_Elso_lepesek.pdf (26–55. o.)',
        'szgterv_wscad_gyak_1.pdf (1–2. o.)',
        'Szekrényterv készítése.pdf (2–12. o.)'
      ],
      diagrams: [],
      sections: [
        {
          heading: 'Villamos motorok méretezési sajátosságai',
          source: 'Terhelesfelmeres.pdf, 9., 15., 33–36. oldal',
          html:
            '<p>Motoroknál több kritikus paraméter eltér az ohmos/világítási fogyasztóktól:</p>' +
            '<div class="formula-box">' +
              '<span class="formula-label">Felvett villamos teljesítmény és 3f üzemi áram:</span>' +
              '<span class="math"><i>P</i><sub>vill</sub> = <span class="frac"><span class="num"><i>P</i><sub>m</sub></span><span class="den">η</span></span> &nbsp;&nbsp; és &nbsp;&nbsp; <i>I</i> = <span class="frac"><span class="num"><i>P</i><sub>vill</sub></span><span class="den">√3 · <i>U</i><sub>v</sub> · cos φ</span></span></span>' +
            '</div>' +
            '<ul>' +
              '<li><strong>Adattáblai teljesítmény:</strong> a motor adattábláján a <em>mechanikai (tengely) teljesítmény</em> (<i>P</i><sub>m</sub>) szerepel, nem a felvett villamos teljesítmény!</li>' +
              '<li><strong>Indulási áramlökés:</strong> indításkor a motor árama a névleges áram többszöröse — a védelmi készülék (pl. C/D karakterisztikájú kismegszakító vagy motorvédő megszakító) nem oldhat le indításkor, de túlterheléskor és zárlatkor védenie kell.</li>' +
              '<li><strong>Üresjárási áram (Terhelesfelmeres.pdf, 33. o.):</strong> a teljesítménytől és pólusszámtól függ: 0,1–1 kVA-nél 0,5–0,9 <i>I</i><sub>n</sub>, 1–10 kVA-nél 0,3–0,6 <i>I</i><sub>n</sub>, 10–100 kVA-nél 0,2–0,5 <i>I</i><sub>n</sub>, 100 kVA felett 0,15–0,4 <i>I</i><sub>n</sub>.</li>' +
              '<li><strong>Részterhelés és környezeti hatások (34–36. o.):</strong> részterhelésen romlik a hatásfok (η) és a cos φ; 40 °C feletti környezeti hőmérsékleten és 1000 m tengerszint feletti magasság fölött a motor névleges terhelhetősége csökken.</li>' +
            '</ul>'
        },
        {
          heading: 'Motorvédelem és elosztóberendezés tervezésének szempontjai (mintatervek alapján)',
          source: 'WSCAD_SUITE_X_Elso_lepesek.pdf, 26–55. oldal; szgterv_lakas.pdf, 4–14., 26. oldal; szgterv_wscad_gyak_1.pdf, 1–2. oldal; Szekrényterv készítése.pdf, 2–12. oldal',
          html:
            '<p>A WS-CAD mintafeladat (3 db 3f motor fő- és vezérlőáramköre) és a lakáselosztó mintaterv alapján egy elosztóberendezés tervezésénél az alábbi műszaki szempontokat kell összehangolni:</p>' +
            '<ul>' +
              '<li><strong>Főáramkör és vezérlőáramkör szétválasztása:</strong>' +
                '<ul>' +
                  '<li><em>Főáramkör (3f 400 V):</em> főkapcsoló (<code>-Q1</code>), előtét olvadóbiztosító (<code>-F1</code>), <strong>motorvédő megszakító / hőkioldó</strong> (<code>-Q2..-Q4</code>, túlterhelés- és zárlatvédelem), <strong>kontaktor főérintkezők</strong> (<code>-Q5..-Q8</code>), kimenő sorkapcsok (<code>-X1..-X3</code>), motorok (<code>-M1..-M3</code>) 4G2,5 mm² kábellel (<code>-W1..-W3</code>).</li>' +
                  '<li><em>Vezérlőáramkör:</em> VÉSZ-KI nyomógomb (<code>-S1</code>), indító/leállító gombok, PLC be-/kimenetek (<code>-K2..-K4</code>), kontaktor tekercsek és <strong>reteszelő segédérintkezők</strong> (pl. <code>-Q5</code> és <code>-Q6</code> jobbra/balra forgásirány kizáró reteszelése zárlat elkerülésére!).</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Betáplálás, védelem és szelektivitás (lakáselosztó példa, szgterv_lakas.pdf, 5–14. o.):</strong> 3×25 A (C karakterisztika) mérő előtti kismegszakító, 3f TN-S betáplálás, fésűs gyűjtősín a fázisvezetők elosztására, 10 A (világítás), 16 A (dugaljak, mosógép, kazán), 3p C16 A (villanytűzhely), valamint <strong>30 mA-es ÁVK</strong> a fürdőszoba/vizes áramkörökre.</li>' +
              '<li><strong>Nulla (N) és védővezető (PE) szigorú elkülönítése:</strong> az ÁVK utáni nullavezetőket (<code>N_FI</code>) külön sínre kell kötni — ha az ÁVK előtti N vagy a PE sínnel összekeveredik, az ÁVK azonnal leold!</li>' +
              '<li><strong>Sorkapcsok és belső huzalozás:</strong> ha egy sorkapocsba két vezeték érkezik vagy nagyobb az áram, megfelelő keresztmetszetű (pl. 2,5 mm² helyett 6 mm²) kapcsot kell választani (<code>szgterv_wscad_gyak_1.pdf</code>, 2. o.).</li>' +
              '<li><strong>Fizikai elrendezés és 3D szekrényterv (Szekrényterv készítése.pdf, 2–12. o.):</strong> megfelelő méretű és IP-védettségű szekrény (pl. Rittal AE 1060600), szerelőlap, 35×15 mm-es kalapsínek (Z = 15 mm beépítési magasság), kábelcsatornák, hőelvezetési és bővítési tartalékhely, 3D ütközésvizsgálat és egyértelmű készülékjelölés.</li>' +
            '</ul>',
          tip: 'A szóbeli vizsgán a motorvédelem + elosztószekrény kérdésnél ne csak a biztosítót említsd: emeld ki a motorvédő hőkioldó + kontaktor szerepét, a forgásirány-reteszelést, a VÉSZ-KI kört, az ÁVK-s N sín elkülönítését és a fizikai/hőmérsékleti szekrénytervezési szempontokat!'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-3',
          question: 'Motorvédelem tervezése, mint példa kapcsán ismertesse, milyen szempontokat kell figyelembe venni elosztó berendezés tervezésekor!',
          source: 'kerdessor.pdf, 1. oldal; Terhelesfelmeres.pdf, 9., 33–36. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 26–55. oldal; szgterv_lakas.pdf, 5–14. oldal; Szekrényterv készítése.pdf, 2–12. oldal',
          checklist: [
            'Motor sajátosságai: P_vill = P_m / η, nagy indulási áramlökés, részterhelés (η, cos φ romlás), hőmérséklet/magasság miatti derating',
            'Főáramkör elemei: főkapcsoló (-Q1), előtét biztosító (-F1), motorvédő megszakító/hőkioldó, kontaktor főérintkezők, kimenő sorkapcsok (-X)',
            'Vezérlőáramkör elemei: VÉSZ-KI (-S1), kézi/PLC vezérlés, forgásirány-váltásnál villamos/mechanikai reteszelés',
            'Védelmi összhang: túlterhelés, zárlat, áramütés elleni védelem (ÁVK, elkülönített N és PE sínek), szelektivitás',
            'Kivitelezési és mechanikai szempontok: gyűjtősín, sorkapocs méretezés (vezetékszám/keresztmetszet), szekrény és szerelőlap, kalapsín (35×15 mm), hőelvezetés, tartalék helyek, IP-védettség, cikkszámos 3D elrendezés'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Motorüzemi alapadatok meghatározása:</strong> A motor adattáblája a mechanikai teljesítményt (<i>P</i><sub>m</sub>) adja meg, ezért a méretezéshez <i>P</i><sub>vill</sub> = <i>P</i><sub>m</sub> / η és <i>I</i> = <i>P</i><sub>vill</sub> / (√3 · <i>U</i><sub>v</sub> · cos φ) szükséges. Figyelembe kell venni a nagy indulási áramlökést, a környezeti hőmérsékletet (>40 °C) és magasságot (>1000 m).</li>' +
              '<li><strong>Főáramkör és védelmi lánc kialakítása:</strong> Leválasztó főkapcsoló (<code>-Q1</code>), zárlatvédelmi előtét biztosító/megszakító (<code>-F1</code>), állítható túlterhelés- és zárlatvédelmet nyújtó <strong>motorvédő megszakító</strong> (hőkioldó + gyors zárlati kioldó), valamint a kapcsolást végző <strong>kontaktor</strong>. A zárlati szelektivitást és a vezeték hőállóságát ellenőrizni kell.</li>' +
              '<li><strong>Vezérlő- és biztonsági kör:</strong> Elkülönített vezérlőáramkör <strong>VÉSZ-KI</strong> gombbal, indító/leállító elemekkel (vagy PLC-vel), továbbá kétirányú hajtásnál kötelező <strong>reteszeléssel</strong> (nyitó segédérintkezők) a fáziszárlat megelőzésére.</li>' +
              '<li><strong>Elosztószekrény villamos belső felépítése:</strong> Hálózati rendszerhez (TN-S / TN-C-S) illeszkedő gyűjtősínek (fázis fésűs sínek, külön PE sín, külön ÁVK előtti és ÁVK utáni N sínek), megfelelő áramterhelhetőségű és befogadóképességű sorkapcsok (pl. két vezeték csatlakozásánál nagyobb, 6 mm²-es kapocs), valamint 30 mA-es ÁVK az előírt körökön.</li>' +
              '<li><strong>Mechanikai és ergonómiai elrendezés (szekrényterv):</strong> Megfelelő méretű és IP-védettségű szekrény, szerelőlap, kalapsínek, huzalozási csatornák, megfelelő hőelvezetés, későbbi bővíthetőség (tartalék helyek), egyértelmű MSZ EN 61346 készülékjelölés és 2D/3D ütközésmentesség.</li>' +
            '</ol>'
        }
      ]
    },

    // ==================== TÉMAKÖR 4 ====================
    {
      id: 4,
      title: '4. Ábrázolási, rajzkészítési szabályok, rajzszámozási rendszerek',
      shortTitle: 'Rajzszabályok, ábrázolás & 61346',
      summary: 'Bontó/összerakó rajzszámozás, szabványos vonalak és rajzlapok (MSZ EN ISO 5457), kapcsolási vázlatok ábrázolási módjai és az MSZ EN 61346 készülékjelölési rendszer.',
      sources: [
        'kerdessor.pdf (1. o.)',
        'szgterv_tervrajzok_alapjai.pdf (2–28. o.)',
        'szgterv_Rendszerrajz.pdf (2–12., 22. o.)',
        'szgterv_Keszulekjelolesek.pdf (1–34. o.)',
        'WSCAD_SUITE_X_Elso_lepesek.pdf (29., 65. o.)'
      ],
      diagrams: ['repr_modes', 'quiz_diag_titleblock'],
      sections: [
        {
          heading: 'Rajzszámozási rendszerek, vonalak és szabványos rajzlapok',
          source: 'szgterv_tervrajzok_alapjai.pdf, 3–28. oldal',
          html:
            '<ul>' +
              '<li><strong>Rajzszámozási rendszerek:</strong>' +
                '<ul>' +
                  '<li><strong>Bontó rendszer:</strong> késztermékből/összeállításból bont lefelé, a rajzszám utal a hovatartozásra (pl. <code>1</code> → <code>11</code>, <code>12</code> → <code>12.1</code>).</li>' +
                  '<li><strong>Összerakó rendszer:</strong> meglévő alkatrészek önálló rajzaiból állítja össze a terméket (1 alkatrész = 1 rajz).</li>' +
                  '<li><em>Számozási módok:</em> <strong>folyószámos</strong> (nyilvántartási könyv szerint), <strong>bontó (utaló)</strong>, <strong>leszármaztatott</strong> (rajzszám + betűjel, pl. <code>12.1 SZ</code> szerelési rajz).</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Vonalak (8–10. o.):</strong> szabványos vonalvastagságok [mm]: <code>0,18; 0,25; 0,35; 0,5; 0,7; 1,0; 1,4; 2,0</code>. Egy rajzon <strong>kétféle</strong> vonalvastagság alkalmazható, arányuk <strong>nem lehet 1:2-nél kisebb</strong>! Folytonos vastag: látható élek, főáramkörök; folytonos vékony: méretvonalak, sraffozás, áramkörök; szaggatott vékony: nem villamos (mechanikai) kapcsolások, árnyékolás; pontvonal vékony: középvonalak, berendezések határvonala.</li>' +
              '<li><strong>Rajzlapok — MSZ EN ISO 5457:2000 (+A1:2010) (12–28. o.):</strong> az A0 lap területe ≈ 1 m², oldalaránya 1 : √2 (A0: 841×1189, A1: 594×841, A2: 420×594, A3: 297×420, A4: 210×297 mm). <strong>A0–A3 csak fekvő, A4 csak álló</strong> lehet!</li>' +
              '<li><strong>Keret, központjelek, referenciaháló, hajtogatás:</strong> keret <strong>0,7 mm</strong> vastag vonallal, bal széltől <strong>20 mm</strong> (befűzés), többi széltől <strong>10 mm</strong>. Kötelező elemek előre gyártott lapon: <em>feliratmező, keret, központjelek</em>; opcionális: irányjelek, metrikus beosztás, referenciaháló (<i>d</i> = 50 mm, balról jobbra számok, fentről lefelé betűk — <strong>I és O betű NEM használható!</strong>). Hajtogatás A4 modulméretre úgy, hogy a <strong>feliratmező mindig kifelé nézzen</strong>. Szabványbetűk (<code>MSZ ISO 3098</code>): <i>h</i> = 2,5; 3,5; 5; 7; 10; 14; 20 mm (kisbetű ≈ 7/10 · <i>h</i>).</li>' +
            '</ul>',
          tip: 'Nagyon gyakori apró beugratók: (1) A4 csak ÁLLÓ, A0–A3 csak FEKVŐ; (2) referenciahálóban az I és O betű tilos; (3) bal margó 20 mm, többi 10 mm; (4) két vonalvastagság aránya min. 1:2!'
        },
        {
          heading: 'Kapcsolási vázlatok ábrázolási módjai',
          source: 'szgterv_Rendszerrajz.pdf, 3–5., 9–12., 22. oldal',
          html:
            '<p>A kapcsolási rajz <strong>lépték nélküli</strong>, lehetőleg vízszintes/függőleges vonalakkal, minimális kereszteződéssel, szemből vagy jobbról olvasható feliratokkal készül. Elhelyezési elvei: <strong>funkcionális elv</strong> (működési összefüggés szerint) vagy <strong>tipográfiai elv</strong> (térbeli elhelyezkedés szerint).</p>' +
            '<table class="data-table">' +
              '<thead><tr><th>Ábrázolási mód</th><th>Lényege és felismerhetősége</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>Egyvonalas</strong></td><td>Több összetartozó vezetéket (pl. 3 fázis) egyetlen vonallal és a vezetékszámot jelölő ferde vonalkákkal ábrázol (áttekintő, főelosztó terv).</td></tr>' +
                '<tr><td><strong>Többvonalas (3 vonalas)</strong></td><td>Minden vezetőt (L1, L2, L3, N, PE) külön vonallal rajzol ki (részletes áramútterv).</td></tr>' +
                '<tr><td><strong>Összekapcsolt</strong></td><td>Egy összetett készülék (pl. mágneskapcsoló tekercs + érintkezők) minden eleme közvetlenül egymás mellett, egyenes szaggatott hatásvonallal összekötve.</td></tr>' +
                '<tr><td><strong>Félig összekapcsolt</strong></td><td>A készülék elemei térben távolabb, más-más áramágba kerülnek az áttekinthetőségért, de <strong>szaggatott mechanikai hatásvonal még összeköti</strong> őket!</td></tr>' +
                '<tr><td><strong>Különválasztott</strong></td><td>A tekercs és az érintkezők külön áramutakban, <strong>szaggatott összekötő vonal nélkül</strong> jelennek meg; összetartozásukat a közös tételmegjelölés (pl. <code>-K1</code>) és a kereszthivatkozás jelzi.</td></tr>' +
                '<tr><td><strong>Ismételt</strong></td><td>A teljes alkatrész több helyen újra megjelenik, csupán az azonos tételmegjelölés mutatja, hogy ugyanarról a fizikai elemről van szó.</td></tr>' +
                '<tr><td><strong>Csoportosított</strong></td><td>Több összetartozó készülék közös szaggatott/pontvonalas keretben (pl. egy szerkezeti egységen belül).</td></tr>' +
                '<tr><td><strong>Szétosztott</strong></td><td>Egy rajzjelet részeire bontva ábrázolnak az áttekinthetőség érdekében (pl. motor álló- és forgórésze).</td></tr>' +
              '</tbody>' +
            '</table>',
          tip: 'Hivatalos 7. vizsgakérdés: ha a tekercs és a 13–14, 23–24 érintkezők egymástól eltérő helyen vannak, DE megtört szaggatott vonal még összeköti őket, az FÉLIG ÖSSZEKAPCSOLT ábrázolás!'
        },
        {
          heading: 'Készülékjelölések (MSZ EN 61346:2001) és struktúra-előtagok',
          source: 'szgterv_Keszulekjelolesek.pdf, 1–34. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 29., 65. oldal',
          html:
            '<p>Az áramköri elemek egyértelmű azonosítására a szabvány <strong>betűkód + sorszám</strong> jelölést használ (pl. <code>-F1</code>, <code>-K2</code>, <code>-M1</code>). A teljes referenciajelölés struktúra-előtagjai: <code>==</code> funkcionális hozzárendelés, <code>=</code> létesítmény, <code>++</code> felállítási hely, <code>+</code> beépítési hely, <code>-</code> termék/készülék.</p>' +
            '<table class="data-table">' +
              '<thead><tr><th>Kód</th><th>Készülékfajta</th><th>Kód</th><th>Készülékfajta</th></tr></thead>' +
              '<tbody>' +
                '<tr><td><strong>A</strong></td><td>Egységek, részegységek (erősítő, PLC modul)</td><td><strong>N</strong></td><td>Erősítők, szabályozók (analóg, számítástechn.)</td></tr>' +
                '<tr><td><strong>B</strong></td><td>Villamos/nem villamos átalakítók (hőelem, érzékelő)</td><td><strong>O</strong></td><td>Működtető, kiegészítő elemek</td></tr>' +
                '<tr><td><strong>C</strong></td><td>Kondenzátorok</td><td><strong>P</strong></td><td>Mérőműszerek, számlálók, vizsgálóeszközök</td></tr>' +
                '<tr><td><strong>D</strong></td><td>Digitális bináris elemek, késleltetők, tárolók</td><td><strong>Q</strong></td><td>Erősáramú kapcsolókészülékek (megszakító, szakaszoló)</td></tr>' +
                '<tr><td><strong>E</strong></td><td>Különböző készülékek (világítás, fűtés)</td><td><strong>R</strong></td><td>Ellenállások (fűtő, sönt, potenciométer)</td></tr>' +
                '<tr><td><strong>F</strong></td><td>Védelmi készülékek (biztosító, túlfesz. levezető, hőkioldó)</td><td><strong>S</strong></td><td>Kapcsolók, választókapcsolók, nyomógombok</td></tr>' +
                '<tr><td><strong>G</strong></td><td>Generátorok, áramellátó berendezések, akku</td><td><strong>T</strong></td><td>Transzformátorok, áram- és feszültségváltók</td></tr>' +
                '<tr><td><strong>H</strong></td><td>Jelzőkészülékek (lámpa, csengő, sziréna)</td><td><strong>U</strong></td><td>Modulátorok, inverterek, frekvenciaváltók</td></tr>' +
                '<tr><td><strong>K</strong></td><td>Kontaktorok, relék (mágneskapcsoló, időrelé; WS-CAD: PLC is)</td><td><strong>V</strong></td><td>Csövek, félvezetők (dióda, tranzisztor, tirisztor)</td></tr>' +
                '<tr><td><strong>L</strong></td><td>Induktivitások (tekercsek)</td><td><strong>W</strong></td><td>Átviteli vonalak, kábelek, huzalok, gyűjtősínek</td></tr>' +
                '<tr><td><strong>M</strong></td><td>Motorok</td><td><strong>X</strong></td><td>Sorkapcsok, csatlakozók, dugaszolóaljzatok</td></tr>' +
                '<tr><td><strong>Y</strong></td><td>Villamosan működtetett mechanikus eszközök (fék, szelep)</td><td><strong>Z</strong></td><td>Lezárások, szűrők, kiegyenlítők</td></tr>' +
              '</tbody>' +
            '</table>'
        }
      ],
      blueQuestions: [
        {
          id: 'bq-4',
          question: 'Ismertesse a kapcsolási vázlatokban alkalmazott ábrázolási módokat! (egy. ill. 3 vonalas, összekapcsolt, félig összekapcsolt, megismételt, stb.) Hogyan utal a jelölés (azonosító) adott áramköri elem fajtájára?',
          source: 'kerdessor.pdf, 1. oldal; szgterv_Rendszerrajz.pdf, 3., 9–12. oldal; szgterv_Keszulekjelolesek.pdf, 1–34. oldal',
          checklist: [
            'Egyvonalas vs. többvonalas (3 vonalas) ábrázolás különbsége és alkalmazási köre',
            'Összekapcsolt ábrázolás: elemek közvetlenül együtt, szaggatott mechanikai kapcsolattal',
            'Félig összekapcsolt: elemek térben távolabb, de szaggatott hatásvonal még összeköti őket',
            'Különválasztott: elemek külön áramútban, szaggatott vonal nélkül, közös azonosítóval és kereszthivatkozással',
            'Ismételt, csoportosított (közös keret) és szétosztott (szétbontott rajzjel) módok',
            'MSZ EN 61346 betűkód + sorszám rendszer (pl. F védelem, K relé/kontaktor, Q erősáramú kapcsoló, M motor, S kapcsoló, X sorkapocs/dugalj, W kábel, E világítás, T trafó) + struktúra előtagok (=, +, -)'
          ],
          modelAnswerHtml:
            '<ol>' +
              '<li><strong>Vezetékszám szerinti ábrázolás:</strong>' +
                '<ul>' +
                  '<li><em>Egyvonalas:</em> több párhuzamos vezetőt (pl. 3 fázist) egy vonallal és a vezetők számát jelölő ferde vonalkákkal jelölünk — áttekintő és főelosztó rajzokhoz.</li>' +
                  '<li><em>Többvonalas (3 vonalas):</em> minden egyes vezetőt (L1, L2, L3, N, PE) külön rajzolunk meg — részletes áramúttervekhez.</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Összetett készülékek elemeinek ábrázolása:</strong>' +
                '<ul>' +
                  '<li><em>Összekapcsolt:</em> a készülék (pl. mágneskapcsoló tekercs és érintkezői) minden eleme egy helyen, közvetlen szaggatott mechanikai összeköttetéssel.</li>' +
                  '<li><em>Félig összekapcsolt:</em> az elemek távolabb kerülnek a jobb áttekinthetőségért, de megtört szaggatott hatásvonal még összeköti őket.</li>' +
                  '<li><em>Különválasztott:</em> az elemek teljesen külön áramutakba kerülnek szaggatott vonal nélkül; összetartozásukat az azonos tételmegjelölés (pl. <code>-K1</code>) és a kereszthivatkozások (pl. <code>/2.4</code>) mutatják.</li>' +
                  '<li><em>Ismételt:</em> ugyanazt a teljes rajzjelet többször megrajzolják, csak az azonos tételmegjelölés jelzi az azonosságot.</li>' +
                  '<li><em>Csoportosított:</em> több készülék közös szaggatott/pontvonalas keretben (egy szerkezeti egység).</li>' +
                  '<li><em>Szétosztott:</em> egy elem rajzjelét részekre bontva ábrázolják (pl. motor álló- és forgórész).</li>' +
                '</ul>' +
              '</li>' +
              '<li><strong>Azonosító (készülékjelölés) felépítése — MSZ EN 61346:2001:</strong> A jelölés első nagybetűje egyértelműen az elem fajtájára/funkciójára utal, ezt sorszám követi (pl. <code>-F1</code> olvadóbiztosító/védelem, <code>-K1</code> relé/kontaktor, <code>-Q1</code> erősáramú kapcsoló/megszakító, <code>-M1</code> motor, <code>-S1</code> nyomógomb/kapcsoló, <code>-X1</code> sorkapocs/dugalj, <code>-W1</code> kábel, <code>-E1</code> világítás/fűtés, <code>-T1</code> transzformátor, <code>-H1</code> jelzőkészülék). Struktúra-előtagokkal (<code>=</code> létesítmény, <code>+</code> beépítési hely, <code>-</code> termék) a pontos helye is egyértelműsíthető.</li>' +
            '</ol>'
        }
      ]
    }
  );
})();
