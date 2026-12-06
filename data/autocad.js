(function () {
  'use strict';

  window.EXAM_DATA.autocad = {
    officialTask: {
      title: 'Hivatalos AutoCAD gyakorlati vizsgafeladat (szgterv_vizsgaminta.pdf, 2. oldal)',
      subtitle: 'Lépésről lépésre pipálható munkamenet a pontos parancsokkal, OSNAP-okkal és fólia-szabályokkal.',
      source: 'szgterv_vizsgaminta.pdf, 2. oldal; szgterv_gyak_acad_alapok.pdf; szgterv_gyakorlat_acad_layerblokk.pdf; szgterv_gyak_dimensions.pdf; szgterv_gyakorlat_isoa4.pdf',
      diagramId: 'autocad_exam_plan',
      layersSpec: [
        { name: '0', color: 'Fehér / Fekete (alap)', linetype: 'Continuous', role: 'Alaprajz falak, ablakok, ajtók, méretezés ÉS minden blokk kiinduló elemei (ByLayer)!' },
        { name: 'eroatvitel', color: 'Piros (Red / 1)', linetype: 'Continuous', role: 'Elosztószekrény, hálózati dugaljak (X1–X6) és az erősáramú vezetékezés' },
        { name: 'vilagitas', color: 'Piros (Red / 1)', linetype: 'Continuous', role: 'Lámpatestek (E1–E3), kapcsoló (S1) és a világítási vezetékezés' },
        { name: 'butorok', color: 'Zöld (Green / 3)', linetype: 'Continuous', role: 'Munkaállomások (4 db: asztal, szék, monitor + felirat)' },
        { name: 'UTP', color: 'Világoskék (Cyan / 4)', linetype: 'Continuous', role: 'UTP switch (SW), UTP dugaljak (Xu1–Xu4) és a csillagpontos UTP vezetékezés' }
      ],
      phases: [
        {
          phaseId: 'p1',
          title: '1. fázis: Fóliák (Layerek) és rajzkörnyezet előkészítése',
          steps: [
            {
              id: 'ac-1',
              text: 'Nyisd meg a LAYER (LA) ablakot, és hozd létre a 4 előírt fóliát pontos névvel és színnel: eroatvitel (piros, Continuous), vilagitas (piros, Continuous), butorok (zöld, Continuous), UTP (világoskék/Cyan, Continuous).',
              commands: ['LAYER (LA)', 'New Layer', 'Color: Red / Green / Cyan', 'Linetype: Continuous']
            },
            {
              id: 'ac-2',
              text: 'Ellenőrizd a munkasegédeszközöket az alsó állapotsoron: kapcsold be az ORTHO (F8) és az OSNAP (F3) funkciókat (ajánlott tárgyraszterek: END, MID, QUAD, CEN, INT, PER).',
              commands: ['OSNAP (F3)', 'ORTHO (F8)', 'END / MID / QUAD']
            }
          ]
        },
        {
          phaseId: 'p2',
          title: '2. fázis: Alaprajz elkészítése a „0” rétegen',
          steps: [
            {
              id: 'ac-3',
              text: 'Állítsd aktuálissá a „0” réteget! Rajzold meg a lépcsős alaprajz külső kontúrját relatív koordinátákkal (@x,y): alsó fő fal 4 m + jobb alsó beugró 2 m (összesen 6 m széles), jobb oldal 2 m + 4 m (összesen 6 m magas), bal felső kivágás 2 m magas.',
              commands: ['LINE (L) / PLINE (PL)', '@4,0 · @0,2 · @2,0', 'OFFSET (falvastagság pl. 0.25)']
            },
            {
              id: 'ac-4',
              text: 'Készítsd el a falvastagságot (OFFSET), a sarkokat tisztítsd le TRIM / FILLET paranccsal, majd sraffozd ki a falak metszetét (HATCH — ANSI31 átlós minta)!',
              commands: ['OFFSET (O)', 'TRIM (TR)', 'HATCH (H) — ANSI31']
            },
            {
              id: 'ac-5',
              text: 'Vágd ki és rajzold meg a nyílászárókat: bal falon 1,5 m ablak, alsó falon két 1 m-es ablak (dupla vonal), jobb alsó beugró vízszintes falán 1 m-es ablak (dupla vonal), jobb falon 0,8 m befelé nyíló ajtó (LINE + ARC).',
              commands: ['TRIM (TR)', 'LINE (L)', 'ARC (A) / CIRCLE + TRIM']
            }
          ]
        },
        {
          phaseId: 'p3',
          title: '3. fázis: Méretezés feltüntetése',
          steps: [
            {
              id: 'ac-6',
              text: 'Tüntesd fel a megadott fő- és nyílásméreteket (2 m, 1,5 m, 1 m, 1 m, 4 m, 2 m, 4 m, 2 m, 0,8 m, 1 m) DIMLINEAR és DIMCONTINUE parancsokkal! Ha túl kicsi/nagy a szám vagy nyíl, állítsd globálisan a Dimension Style-ban.',
              commands: ['DIMLINEAR (DLI)', 'DIMCONTINUE (DCO)', 'DIMSTYLE (D) > Modify > Text / Symbols']
            }
          ]
        },
        {
          phaseId: 'p4',
          title: '4. fázis: Rajzjelek elkészítése és Jelmagyarázat (0 réteg + ByLayer!)',
          steps: [
            {
              id: 'ac-7',
              text: 'Maradj a „0” rétegen és ellenőrizd, hogy a szín és vonaltípus ByLayer! Rajzold meg az alaprajz mellé az összes rajzjelet: elosztó (RECTANG + átló + SOLID HATCH), switch (téglalap + SW felirat), UTP csatlakozó (U-villa + talp), dugalj (félkör + 2 tüske), kapcsoló (kör + 45° szár + horog), lámpa (SOLID HATCH téglalap), munkaállomás (asztal + monitor + szék).',
              commands: ['RECTANG (REC)', 'CIRCLE (C)', 'ARC', 'LINE', 'HATCH (SOLID)', 'TEXT / MTEXT']
            },
            {
              id: 'ac-8',
              text: 'Állítsd össze az alaprajz alá vagy mellé a rendezett JELMAGYARÁZATOT a megfelelő fóliaszínekkel és magyar megnevezésekkel (elosztó, switch, UTP csatlakozó, dugalj, kapcsoló, munkaállomás, lámpa).',
              commands: ['COPY (CO)', 'MTEXT (T)', 'MOVE (M)']
            }
          ]
        },
        {
          phaseId: 'p5',
          title: '5. fázis: Attribútumos blokkok definiálása (ATTDEF + BLOCK)',
          steps: [
            {
              id: 'ac-9',
              text: 'Minden blokk rajzjele mellé (a „0” rétegen!) hozz létre attribútumot ATTDEF paranccsal: add meg a Tag (pl. JEL), Prompt (pl. Azonosító?), Default Value (pl. X1) mezőket, pipáld ki a Verify opciót (vagy hagyd aktívan a rákérdezést), és állítsd be a megfelelő betűmagasságot és Pick Point helyét!',
              commands: ['ATTDEF (ATT)', 'Tag / Prompt / Default', 'Verify', 'Pick Point']
            },
            {
              id: 'ac-10',
              text: 'Definiáld a BLOCK (B) paranccsal mind az 5 előírt blokkot pontos névvel, értelmes bázisponttal (Base Point: pl. fali csatlakozási pont / középpont) és a rajzjel + attribútum kijelölésével: UTP_dugalj, Halozati_dugalj, Lampa, Kapcsoló, Munkaallomas.',
              commands: ['BLOCK (B)', 'UTP_dugalj', 'Halozati_dugalj', 'Lampa', 'Kapcsoló', 'Munkaallomas']
            }
          ]
        },
        {
          phaseId: 'p6',
          title: '6. fázis: Objektumok beillesztése a megfelelő fóliákra (INSERT)',
          steps: [
            {
              id: 'ac-11',
              text: 'Válts a „butorok” fóliára → INSERT paranccsal illeszd be a 4 db Munkaallomas blokkot (1 felső fal, 1 közép-bal fal, 2 alsó fal; szükség esetén ROTATE / MIRROR).',
              commands: ['Layer: butorok', 'INSERT (I)', 'ROTATE (RO)', 'MIRROR (MI)']
            },
            {
              id: 'ac-12',
              text: 'Válts a „vilagitas” fóliára → INSERT-tel helyezd el a 3 lámpatestet (E1, E2 lent, E3 fent középen) és a kapcsolót (S1 a jobb falon az ajtó alatt)!',
              commands: ['Layer: vilagitas', 'INSERT (I) → E1, E2, E3, S1']
            },
            {
              id: 'ac-13',
              text: 'Válts az „UTP” fóliára → helyezd el az SW switch-et a jobb felső sarokban és a 4 UTP dugaljat (Xu1, Xu2, Xu3, Xu4)!',
              commands: ['Layer: UTP', 'INSERT (I) → Xu1, Xu2, Xu3, Xu4', 'SW elhelyezés']
            },
            {
              id: 'ac-14',
              text: 'Válts az „eroatvitel” fóliára → helyezd el az elosztószekrényt a jobb falon (ajtó fölött), valamint a 6 hálózati dugaljat (X1 jobb alsó, X2–X3 felső fal, X4 közép, X5 bal alsó, X6 alsó közép)!',
              commands: ['Layer: eroatvitel', 'INSERT (I) → X1..X6', 'Elosztó elhelyezés']
            }
          ]
        },
        {
          phaseId: 'p7',
          title: '7. fázis: Vezetékezés és végső vizsgaellenőrzés',
          steps: [
            {
              id: 'ac-15',
              text: 'Vezetékezd be mindhárom rendszert a SAJÁT FÓLIÁJÁN! (1) UTP fólián: csillagpontos UTP vonalak SW-ből Xu1, Xu2, Xu3, Xu4-hez. (2) vilagitas fólián: elosztó → S1 → E3 → E2 → E1. (3) eroatvitel fólián: elosztó → X1..X6 dugaljak!',
              commands: ['LINE (L) / PLINE (PL)', 'Layer ellenőrzés minden áramkörnél!']
            },
            {
              id: 'ac-16',
              text: 'KRITIKUS VIZSGAELLENŐRZÉS: kapcsold ki (OFF) egyesével a 4 szakági fóliát (eroatvitel, vilagitas, butorok, UTP)! Minden fólia kikapcsolásakor az összes rá tartozó blokknak, feliratnak ÉS vezetéknek el kell tűnnie. Ha valami fent maradt, Properties-ben tedd át a helyes fóliára!',
              commands: ['LAYER → OFF próba', 'Properties (PR) → Layer javítás', 'ATTEDIT (elírt felirat javítása)', 'SAVE (Ctrl+S)']
            }
          ]
        }
      ]
    },

    pitfalls: [
      {
        title: 'Miért KÖTELEZŐ a „0” rétegen + ByLayer beállítással blokkot definiálni?',
        severity: 'Kritikus vizsgabuktató',
        content: 'Ha egy dugaljat pl. az eroatvitel rétegen vagy fix piros színnel rajzolsz meg blokk-definiálás előtt, akkor másik fóliára beillesztve sem fogja átvenni a célfólia tulajdonságait, és a célfólia kikapcsolásakor sem (vagy hibásan) tűnik el! Mindig a „0” rétegen, ByLayer színnel és vonaltípussal definiáld a blokkokat.',
        source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. oldal'
      },
      {
        title: 'OFF vs. FREEZE vs. LOCK különbsége fóliakezelésnél',
        severity: 'Gyakori kérdés',
        content: 'OFF (villanykörte): az objektumok láthatatlanok, de a parancsok (pl. REGEN) számolnak velük. FREEZE (hópehely): láthatatlanok ÉS a REGEN sem veszi őket figyelembe. LOCK (lakat): láthatók maradnak, de nem szerkeszthetők és nem mozgathatók (tökéletes az alaprajz védelmére vezetékezés közben!).',
        source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. oldal'
      },
      {
        title: 'Téves fóliára rajzolt objektum gyors javítása (nem kell újrarajzolni!)',
        severity: 'Időspóroló tipp',
        content: 'Jelöld ki a rossz fóliára került vonalat vagy blokkot → jobb egérgomb → Properties (vagy Ctrl+1) → Layer sorban válaszd ki a helyes fóliát → ESC, ESC.',
        source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. oldal'
      },
      {
        title: 'Attribútum (ATTDEF) beállítása: Tag, Prompt, Default Value + Verify',
        severity: 'Blokk-buktató',
        content: 'A Tag mezőben NE legyen szóköz (pl. JEL vagy AZON)! A Prompt a beillesztéskor feltett kérdés, a Default Value az alapértelmezett érték. Mindig használd a Pick Point gombot, hogy az attribútum a szimbólum mellé kerüljön, és ne felejtsd el az attribútumot IS kijelölni a BLOCK parancsban! Utólagos elírást ATTEDIT-tel (vagy dupla kattintással) javíthatsz.',
        source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. oldal'
      },
      {
        title: 'Méretezési számok méretarány-korrekciója (ISO A4 / skálázott rajz)',
        severity: 'Méretezési tipp',
        content: 'Ha a rajzot kicsinyítetted (pl. 1:20 arányban), a DIMLINEAR nem a valós méretet mutatná. Javítás: DIMENSION > STYLE > MODIFY > Primary Units > Measurement scale (pl. 20 vagy 0.05 a skálától függően), majd DIMENSION > Update! Egyedi szövegfelülírás: Properties > TEXT > TEXT OVERRIDE.',
        source: 'szgterv_gyak_dimensions.pdf, 1–2. oldal; szgterv_gyakorlat_isoa4.pdf, 2. oldal'
      },
      {
        title: 'Kétféle piros fólia (eroatvitel és vilagitas) összekeverése!',
        severity: 'Vizsgacsapda',
        content: 'A mintavizsgán MINDKÉT erősáramú fólia (eroatvitel és vilagitas) piros színű! Szemre nem látszik, melyik fólián rajzolsz — ezért vezetékezés előtt mindig ellenőrizd a Layer sávot, és a végén teszteld külön-külön OFF-fal mindkettőt!',
        source: 'szgterv_vizsgaminta.pdf, 2. oldal'
      }
    ],

    commands: [
      { cmd: 'LAYER (LA)', category: 'Fóliák', desc: 'Fóliák létrehozása, szín, vonaltípus, OFF / FREEZE / LOCK kezelés.', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. o.' },
      { cmd: 'LINE (L)', category: 'Rajzolás', desc: 'Egyenes szakasz rajzolása. Relatív koordináta: @x,y; polár: @hossz<szög.', source: 'szgterv_gyak_acad_alapok.pdf, 1–2. o.' },
      { cmd: 'PLINE (PL)', category: 'Rajzolás', desc: 'Összefüggő vonallánc (Polyline) — falakhoz és vezetéknyomvonalakhoz ideális.', source: 'szgterv_gyak_acad_alapok.pdf, 1. o.' },
      { cmd: 'RECTANG (REC)', category: 'Rajzolás', desc: 'Téglalap rajzolása két átellenes sarokponttal (pl. @0.6,0.4) — elosztóhoz, asztalhoz, lámpához.', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. o.' },
      { cmd: 'CIRCLE (C) / ARC (A)', category: 'Rajzolás', desc: 'Kör és körív rajzolása (kapcsoló, dugalj, ajtónyitási ív).', source: 'szgterv_gyak_acad_alapok.pdf, 1. o.' },
      { cmd: 'HATCH (H)', category: 'Kitöltés', desc: 'Sraffozás: ANSI31 falmetszethez, SOLID minta elosztószekrényhez és tömör fénycső lámpatesthez (Pick Points).', source: 'szgterv_gyak_dimensions.pdf, 1. o.' },
      { cmd: 'OFFSET (O)', category: 'Szerkesztés', desc: 'Párhuzamos másolás adott távolsággal (falvastagság elkészítése).', source: 'szgterv_gyak_dimensions.pdf, 1. o.; szgterv_gyakorlat_isoa4.pdf, 1. o.' },
      { cmd: 'TRIM (TR)', category: 'Szerkesztés', desc: 'Túllógó vonalak levágása határoló élek között (ablak/ajtó kivágás, saroktisztítás).', source: 'szgterv_gyak_acad_alapok.pdf, 2. o.' },
      { cmd: 'MOVE (M) / COPY (CO)', category: 'Szerkesztés', desc: 'Kijelölt objektumok eltolása vagy másolása bázisponttal.', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. o.; szgterv_gyak_acad_alapok.pdf, 2. o.' },
      { cmd: 'ROTATE (RO) / MIRROR (MI)', category: 'Szerkesztés', desc: 'Elforgatás adott szöggel, illetve tükrözés tengelyre (szimmetrikus falak, bútorok, ajtók).', source: 'szgterv_gyak_acad_alapok.pdf, 2. o.; szgterv_gyakorlat_acad_layerblokk.pdf, 1. o.' },
      { cmd: 'ARRAY (AR)', category: 'Szerkesztés', desc: 'Sor-oszlop (Rectangular) vagy körkörös (Polar) tömbös másolás (pl. sok lámpatest egyenletes kiosztása).', source: 'szgterv_gyak_acad_alapok.pdf, 2. o.; szgterv_gyakorlat_acad_layerblokk.pdf, 2. o.; szgterv_gyak3D.pdf, 1. o.' },
      { cmd: 'EXPLODE (X)', category: 'Blokkok', desc: 'Blokk vagy vonallánc elemi objektumokra bontása (gyakran kell DXF adatcseréhez!).', source: 'dxf_alapok.pdf, 13. o.' },
      { cmd: 'ATTDEF (ATT)', category: 'Attribútumok', desc: 'Attribútum definíció (Tag, Prompt, Default Value, Verify, Pick Point, szövegmagasság).', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. o.' },
      { cmd: 'BLOCK (B)', category: 'Blokkok', desc: 'Blokk létrehozása névvel, bázisponttal (Base Point) és kijelölt elemekkel + attribútummal („0” rétegen!).', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. o.' },
      { cmd: 'INSERT (I)', category: 'Blokkok', desc: 'Definiált blokk beillesztése az aktuális fóliára (attribútum értékének bekérésével).', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 2. o.' },
      { cmd: 'ATTEDIT', category: 'Attribútumok', desc: 'Már beillesztett blokk (vagy ISO A4 feliratmező) attribútum-értékének utólagos szerkesztése.', source: 'szgterv_gyakorlat_isoa4.pdf, 1. o.' },
      { cmd: 'DIMLINEAR (DLI)', category: 'Méretezés', desc: 'Vízszintes vagy függőleges méretvonal elhelyezése.', source: 'szgterv_gyak_dimensions.pdf, 1. o.' },
      { cmd: 'DIMALIGNED (DAL)', category: 'Méretezés', desc: 'Ferde / átlós vonalhoz igazított méretezés.', source: 'szgterv_gyak_dimensions.pdf, 1. o.' },
      { cmd: 'DIMCONTINUE / DIMBASELINE', category: 'Méretezés', desc: 'Láncméretezés (Continue) ill. közös bázisvonalú párhuzamos méretezés (Baseline).', source: 'szgterv_gyak_dimensions.pdf, 1. o.' },
      { cmd: 'DIMSTYLE (D)', category: 'Méretezés', desc: 'Méretezési stílus globális beállítása: Text, Lines and Arrows, Primary Units > Measurement scale.', source: 'szgterv_gyak_dimensions.pdf, 1–2. o.' },
      { cmd: 'OSNAP (F3): END, MID, QUAD, CEN', category: 'Tárgyraszter', desc: 'Pontos pontbefogás: végpont (END), felezőpont (MID), negyedpont (QUAD), középpont (CEN).', source: 'szgterv_gyak_acad_alapok.pdf, 2. o.' },
      { cmd: 'Properties (PR / Ctrl+1)', category: 'Tulajdonságok', desc: 'Kijelölt elem fóliájának (Layer), színének vagy méretszövegének (Text Override) módosítása.', source: 'szgterv_gyakorlat_acad_layerblokk.pdf, 1. o.' },
      { cmd: 'BOX / CYLINDER / CONE / SUBTRACT', category: '3D alapok', desc: '3D testek létrehozása és kivonása (Solids Editing); nézet: 3D_ORBIT, SHADE > FLAT SHADED, SW/SE ISOMETRIC.', source: 'szgterv_gyak3D.pdf, 1. o.' }
    ],

    variations: [
      {
        id: 'var-1',
        title: 'Gyakorló feladat 1: Számítógép-laboratórium (Tanterem)',
        difficulty: 'Vizsgaszintű',
        description: 'Készíts el egy 8 m × 5 m-es téglalap alaprajzú egyetemi számítógéptermet a „0” rétegen (bal oldalon 1 m-es bejárati ajtó, jobb falon két 2 m-es ablak, 0,25 m-es sraffozott falvastagsággal). Helyezz el 6 munkaállomást 2×3-as elrendezésben (ARRAY), 4 mennyezeti fénycső lámpatestet (E1–E4) kétkapcsolós csillárkapcsolóval (S1), elosztószekrényt és 6 dupla dugaljat (X1–X6), valamint egy fali RACK switchet (SW) 6 UTP végponttal (Xu1–Xu6)!',
        layers: [
          '0 — Alaprajz, falak, méretek, blokkok alapgeometriája',
          'eroatvitel (piros, Continuous) — Elosztó, X1–X6 dugaljak, dugalj áramkörök',
          'vilagitas (piros, Continuous) — E1–E4 lámpatestek, S1 kapcsoló, világítási vezetékek',
          'UTP (világoskék, Continuous) — SW RACK switch, Xu1–Xu6 aljzatok, csillagpontos UTP',
          'butorok (zöld, Continuous) — 6 db Munkaallomas blokk + tanári asztal'
        ],
        blocks: ['Lampa (Tag: E_JEL)', 'Kapcsoló (Tag: S_JEL)', 'Halozati_dugalj (Tag: X_JEL)', 'UTP_dugalj (Tag: XU_JEL)', 'Munkaallomas (Tag: PC_SZAM)'],
        checklist: [
          { id: 'v1-1', text: 'Mind az 5 réteg létrehozva a pontos színekkel és vonaltípussal' },
          { id: 'v1-2', text: '8 m × 5 m alaprajz falvastagsággal, HATCH-csel, ajtóval és két 2 m ablakkal a „0” rétegen' },
          { id: 'v1-3', text: 'DIMLINEAR / DIMCONTINUE méretezés az összes falra és nyílásra' },
          { id: 'v1-4', text: 'Mind az 5 blokk „0” rétegen, ByLayer beállítással és ATTDEF attribútummal definiálva' },
          { id: 'v1-5', text: 'Jelmagyarázat elkészítve a rajz mellett' },
          { id: 'v1-6', text: 'Minden vezeték a saját szakági fóliáján fut, és LAYER OFF próbával ellenőrizve' }
        ]
      },
      {
        id: 'var-2',
        title: 'Gyakorló feladat 2: Tárgyaló és Vezetői iroda (Két helyiség)',
        difficulty: 'Közepes+',
        description: 'Rajzolj meg egy 7 m × 4,5 m-es irodablokkot, amelyet egy 0,15 m vastag belső válaszfal oszt ketté (4 m tárgyaló + 3 m iroda), köztük 0,9 m belső ajtóval. Készíts külön réteget a klíma/erősáramú leágazásnak is! A tárgyalóban legyen nagy ovális/téglalap tárgyalóasztal 6 székkel, projektor-dugalj a mennyezeten (Xp1), 2 lámpatest (E1, E2) és 2 UTP padlódoboz (Xu1, Xu2). Az irodában legyen elosztó, 2 munkaállomás, 1 lámpatest (E3), 1 kapcsoló helyiségenként (S1, S2) és 4 fali dugalj (X1–X4).',
        layers: [
          '0 — Külső/belső falak, nyílászárók, méretezés',
          'eroatvitel (piros, Continuous) — Elosztó, X1–X4 + Xp1 projektor dugalj, vezetékezés',
          'vilagitas (piros, Continuous) — E1–E3 lámpák, S1–S2 kapcsolók, 2 külön kapcsolt ág',
          'gyengearam (világoskék, Continuous) — SW + Xu1–Xu4 UTP + HDMI jelölés',
          'butorok (zöld, Continuous) — Tárgyalóasztal, székek, munkaállomások'
        ],
        blocks: ['Halozati_dugalj', 'UTP_dugalj', 'Lampa', 'Kapcsoló', 'Munkaallomas'],
        checklist: [
          { id: 'v2-1', text: 'Külső (0,25 m) és belső válaszfal (0,15 m) tiszta TRIM csatlakozással és sraffozással' },
          { id: 'v2-2', text: 'Belső 0,9 m ajtó és külső bejárati ajtó íves nyitásiránnyal (ARC)' },
          { id: 'v2-3', text: 'Két független világítási kapcsolási kör (S1 → E1, E2 és S2 → E3) a vilagitas rétegen' },
          { id: 'v2-4', text: 'Attribútumos blokkok helyes elnevezése és ATTEDIT teszt egy elírás javításával' },
          { id: 'v2-5', text: 'ISO A4 papírtér sablonban (vagy keretben) feliratmező kitöltve ATTEDIT-tel' }
        ]
      },
      {
        id: 'var-3',
        title: 'Gyakorló feladat 3: Lakás konyha + fürdőszoba (ÁVK-s és 3f tűzhely kör)',
        difficulty: 'Haladó (szgterv_lakas.pdf stílus)',
        description: 'Készíts el egy L-alakú konyha (3,5 m × 3 m) és mellette lévő fürdőszoba (2,5 m × 2 m) alaprajzot! Különítsd el a normál dugaljakat (X1–X4), a 3f villanytűzhely fix csatlakozását (X_TUZH) és a fürdőszobai ÁVK-s védőérintkezős (IP44) dugaljat (X_FURD) és mosógép-kiállást (X_MOSO). Helyezz el fürdőszobai tükörvilágítást (E2) külön kapcsolóval (S2), konyhai mennyezeti lámpát (E1, S1) és a konyhabútor + szaniterek körvonalait a butorok rétegen!',
        layers: [
          '0 — Alaprajz, falak, méretek',
          'eroatvitel (piros, Continuous) — Lakáselosztó, X1–X4, X_TUZH (3f), X_FURD, X_MOSO és külön leágazásaik',
          'vilagitas (piros, Continuous) — E1, E2 lámpatestek, S1, S2 kapcsolók, vezetékezés',
          'butorok (zöld, Continuous) — Konyhapult, tűzhely, kád/zuhanyzó, mosdó, mosógép'
        ],
        blocks: ['Halozati_dugalj', 'Fix_csatlakozas', 'Lampa', 'Kapcsoló', 'Szaniter_butor'],
        checklist: [
          { id: 'v3-1', text: 'Alaprajz és helyiségméretek pontosan DIMLINEAR-ral méretezve' },
          { id: 'v3-2', text: 'Külön dedikált vezeték az elosztótól a villanytűzhelyhez (3f) és a mosógéphez/fürdőhöz' },
          { id: 'v3-3', text: 'Jelmagyarázat tartalmazza a normál dugalj és a 3f fix csatlakozás eltérő jelét' },
          { id: 'v3-4', text: 'Minden blokk „0” + ByLayer szabály szerint definiálva, és LAYER OFF próbával ellenőrizve' },
          { id: 'v3-5', text: 'DXF mentés kipróbálása (szükség esetén blokkok EXPLODE másolaton)' }
        ]
      }
    ],

    dxfSummary: {
      title: 'DXF adatcsere és AutoCAD ↔ WS-CAD alaprajz-kezelés (gyors összefoglaló)',
      source: 'dxf_alapok.pdf, 2–15. oldal; installacios_terv.pdf, 2. oldal; WSCAD_SUITE_X_Elso_lepesek.pdf, 6., 9. oldal',
      points: [
        '<strong>DXF formátum (Drawing Exchange Format):</strong> ASCII szöveges csereformátum, kód–érték párokkal. 4 fő szekció: <code>HEADER</code>, <code>TABLES</code>, <code>BLOCKS</code>, <code>ENTITIES</code> (utóbbi önmagában is szükséges és elégséges!), lezárás: <code>0 / EOF</code>.',
        '<strong>Kritikus kódok:</strong> <code>0</code> = típus (LINE, CIRCLE, ARC, 3DFACE, INSERT); <code>8</code> = fólia neve (kötelező); <code>62</code> = szín (1=piros, 2=sárga, 3=zöld, 4=világoskék); <code>10/20/30</code> = kezdőpont/középpont; <code>40</code> = sugár.',
        '<strong>Blokkok átvitele:</strong> Ha a fogadó program nem támogatja a <code>BLOCKS</code> szekciót, AutoCAD-ben mentés előtt <code>EXPLODE</code> paranccsal bontsd szét a blokkokat elemi entitásokra!',
        '<strong>WS-CAD alaprajz-kezelés:</strong> Az AutoCAD-ben készült DWG/DXF alaprajz a WS-CAD <strong>Installációs terv (EI)</strong> moduljába betölthető <strong>háttérfóliaként</strong>. A nézet eszköztáron a <em>„Háttérfólia letiltása/engedélyezése”</em> gombbal védhető a véletlen elmozdítás ellen, miközben a villamos szerelvényeket (beépítési magassággal és cikkszámmal) fölé helyezzük.'
      ]
    }
  };
})();
