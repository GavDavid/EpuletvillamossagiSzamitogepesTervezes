(function () {
  'use strict';
  var D = window.EXAM_DATA.diagrams;

  // 1. Kommunikáció általános folyamatábrája (szgterv_Bevezetes.pdf, 10. oldal)
  D.comm_flow = {
    title: 'Az információátvitel (kommunikáció) általános folyamatábrája',
    source: 'szgterv_Bevezetes.pdf, 10. oldal',
    svg: '<svg viewBox="0 0 760 250" class="diag-svg" role="img" aria-label="Kommunikáció általános folyamatábrája">' +
      '<defs>' +
        '<marker id="arr-comm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-fg)"/>' +
        '</marker>' +
      '</defs>' +
      // Kommunikátor keret
      '<rect x="14" y="16" width="268" height="122" rx="10" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<text x="148" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-accent)">KOMMUNIKÁTOR (Tervező + CAD)</text>' +
      // Interpretátor keret
      '<rect x="478" y="16" width="268" height="122" rx="10" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<text x="612" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-green)">INTERPRETÁTOR (Kivitelező)</text>' +
      // Dobozok
      '<rect x="28" y="54" width="102" height="66" rx="7" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="79" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-fg)">Információ-</text>' +
      '<text x="79" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-fg)">forrás</text>' +

      '<rect x="166" y="54" width="102" height="66" rx="7" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="217" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-fg)">Adó</text>' +
      '<text x="217" y="100" text-anchor="middle" font-size="11" fill="var(--svg-muted)">(kódoló)</text>' +

      '<rect x="328" y="54" width="104" height="66" rx="7" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="2"/>' +
      '<text x="380" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-fg)">Csatorna</text>' +
      '<text x="380" y="100" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">(tervrajz / DXF)</text>' +

      '<rect x="492" y="54" width="102" height="66" rx="7" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="543" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-fg)">Vevő</text>' +
      '<text x="543" y="100" text-anchor="middle" font-size="11" fill="var(--svg-muted)">(dekódoló)</text>' +

      '<rect x="630" y="54" width="102" height="66" rx="7" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="681" y="83" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-fg)">Információ-</text>' +
      '<text x="681" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="var(--svg-fg)">befogadó</text>' +

      // Zajforrás
      '<rect x="328" y="178" width="104" height="50" rx="7" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.8"/>' +
      '<text x="380" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-red)">Zajforrás</text>' +
      '<text x="380" y="216" text-anchor="middle" font-size="10" fill="var(--svg-muted)">(elírás, torzulás)</text>' +

      // Nyilak
      '<line x1="130" y1="87" x2="164" y2="87" stroke="var(--svg-fg)" stroke-width="1.8" marker-end="url(#arr-comm)"/>' +
      '<text x="148" y="79" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Inf.</text>' +

      '<line x1="268" y1="87" x2="326" y2="87" stroke="var(--svg-fg)" stroke-width="1.8" marker-end="url(#arr-comm)"/>' +
      '<text x="298" y="79" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-fg)">Jel</text>' +

      '<line x1="432" y1="87" x2="490" y2="87" stroke="var(--svg-fg)" stroke-width="1.8" marker-end="url(#arr-comm)"/>' +
      '<text x="460" y="79" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-fg)">Jel</text>' +

      '<line x1="594" y1="87" x2="628" y2="87" stroke="var(--svg-fg)" stroke-width="1.8" marker-end="url(#arr-comm)"/>' +
      '<text x="612" y="79" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Inf.</text>' +

      '<line x1="380" y1="178" x2="380" y2="122" stroke="var(--svg-red)" stroke-width="1.8" marker-end="url(#arr-comm)"/>' +
      '<text x="392" y="156" font-size="11" font-weight="600" fill="var(--svg-red)">Zaj</text>' +

      // Megfeleltetés felirat alul
      '<text x="79" y="160" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Tervező ötlete</text>' +
      '<text x="217" y="160" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Rajzjelek / szabvány</text>' +
      '<text x="543" y="160" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Tervolvasás / CAD</text>' +
      '<text x="681" y="160" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Megértett terv</text>' +
    '</svg>'
  };

  // 2. Kapcsolási vázlatok ábrázolási módjai (szgterv_Rendszerrajz.pdf, 9-12. oldal)
  D.repr_modes = {
    title: 'Ábrázolási módok: Egy-/Háromvonalas, Összekapcsolt, Félig összekapcsolt, Különválasztott',
    source: 'szgterv_Rendszerrajz.pdf, 3., 9–11. oldal',
    svg: '<svg viewBox="0 0 760 320" class="diag-svg" role="img" aria-label="Kapcsolási vázlat ábrázolási módok összehasonlítása">' +
      // Panel 1: Egyvonalas vs 3 vonalas
      '<rect x="10" y="10" width="236" height="142" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="128" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">1. Egyvonalas vs. 3 vonalas</text>' +
      // Egyvonalas
      '<text x="62" y="52" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Egyvonalas</text>' +
      '<line x1="62" y1="60" x2="62" y2="112" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="54" y1="74" x2="70" y2="66" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="54" y1="82" x2="70" y2="74" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="54" y1="90" x2="70" y2="82" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<circle cx="62" cy="126" r="14" fill="none" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="62" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-fg)">M</text>' +
      // 3 vonalas
      '<text x="180" y="52" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">Háromvonalas</text>' +
      '<line x1="164" y1="60" x2="164" y2="115" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="180" y1="60" x2="180" y2="112" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="196" y1="60" x2="196" y2="115" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<text x="155" y="72" font-size="9" fill="var(--svg-muted)">L1</text>' +
      '<text x="172" y="72" font-size="9" fill="var(--svg-muted)">L2</text>' +
      '<text x="200" y="72" font-size="9" fill="var(--svg-muted)">L3</text>' +
      '<circle cx="180" cy="126" r="14" fill="none" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="180" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">3~M</text>' +

      // Panel 2: Összekapcsolt
      '<rect x="262" y="10" width="236" height="142" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="380" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">2. Összekapcsolt</text>' +
      '<rect x="292" y="76" width="38" height="24" fill="none" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="278" y1="88" x2="292" y2="88" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="330" y1="88" x2="344" y2="88" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<text x="289" y="83" text-anchor="end" font-size="9" fill="var(--svg-muted)">A1</text>' +
      '<text x="333" y="83" font-size="9" fill="var(--svg-muted)">A2</text>' +
      '<text x="311" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">-K1</text>' +
      '<line x1="330" y1="88" x2="432" y2="88" stroke="var(--svg-accent)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      // Contacts directly aligned
      '<line x1="382" y1="52" x2="382" y2="76" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="382" y1="98" x2="382" y2="128" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="373" y1="77" x2="382" y2="98" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="387" y="68" font-size="9" fill="var(--svg-muted)">13</text>' +
      '<text x="387" y="118" font-size="9" fill="var(--svg-muted)">14</text>' +
      '<line x1="436" y1="52" x2="436" y2="76" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="436" y1="98" x2="436" y2="128" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="427" y1="77" x2="436" y2="98" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="441" y="68" font-size="9" fill="var(--svg-muted)">23</text>' +
      '<text x="441" y="118" font-size="9" fill="var(--svg-muted)">24</text>' +

      // Panel 3: Félig összekapcsolt
      '<rect x="514" y="10" width="236" height="142" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="632" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">3. Félig összekapcsolt</text>' +
      '<rect x="536" y="52" width="34" height="22" fill="none" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="524" y1="63" x2="536" y2="63" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="570" y1="63" x2="582" y2="63" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<text x="533" y="58" text-anchor="end" font-size="9" fill="var(--svg-muted)">A1</text>' +
      '<text x="573" y="58" font-size="9" fill="var(--svg-muted)">A2</text>' +
      // Dotted mechanical line bent down to contacts
      '<polyline points="553,74 553,108 614,108 614,124" fill="none" stroke="var(--svg-accent)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<polyline points="614,108 614,90 706,90 706,108" fill="none" stroke="var(--svg-accent)" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="590" y1="132" x2="610" y2="132" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="630" y1="132" x2="648" y2="132" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="610" y1="123" x2="630" y2="132" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="596" y="126" font-size="9" fill="var(--svg-muted)">13</text>' +
      '<text x="633" y="126" font-size="9" fill="var(--svg-muted)">14</text>' +
      '<line x1="684" y1="116" x2="702" y2="116" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="720" y1="116" x2="738" y2="116" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="702" y1="107" x2="720" y2="116" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="688" y="108" font-size="9" fill="var(--svg-muted)">23</text>' +
      '<text x="723" y="108" font-size="9" fill="var(--svg-muted)">24</text>' +

      // Panel 4: Különválasztott
      '<rect x="10" y="168" width="364" height="140" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="192" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">4. Különválasztott (nincs szaggatott vonal!)</text>' +
      '<line x1="68" y1="204" x2="68" y2="230" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<rect x="52" y="230" width="32" height="22" fill="none" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="68" y1="252" x2="68" y2="278" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<text x="90" y="245" font-size="11" font-weight="700" fill="var(--svg-red)">-K1</text>' +
      '<text x="68" y="294" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Áramút: /1.2</text>' +
      // Separate contacts with same tag -K1
      '<line x1="186" y1="204" x2="186" y2="232" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="186" y1="252" x2="186" y2="278" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="177" y1="232" x2="186" y2="252" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="194" y="244" font-size="11" font-weight="700" fill="var(--svg-red)">-K1</text>' +
      '<text x="194" y="226" font-size="9" fill="var(--svg-muted)">13/14</text>' +
      '<text x="186" y="294" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Áramút: /1.5</text>' +

      '<line x1="296" y1="204" x2="296" y2="232" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="296" y1="252" x2="296" y2="278" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="287" y1="232" x2="296" y2="252" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="304" y="244" font-size="11" font-weight="700" fill="var(--svg-red)">-K1</text>' +
      '<text x="304" y="226" font-size="9" fill="var(--svg-muted)">23/24</text>' +
      '<text x="296" y="294" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Áramút: /2.1</text>' +

      // Panel 5: Csoportosított & Ismételt magyarázat
      '<rect x="390" y="168" width="360" height="140" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="570" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">5. Csoportosított (közös keretben)</text>' +
      '<rect x="430" y="202" width="280" height="82" rx="6" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6" stroke-dasharray="6 4"/>' +
      '<rect x="456" y="228" width="36" height="24" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<text x="474" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">K1</text>' +
      '<line x1="492" y1="240" x2="544" y2="240" stroke="var(--svg-fg)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
      '<line x1="544" y1="214" x2="544" y2="232" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="544" y1="250" x2="544" y2="270" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="536" y1="232" x2="544" y2="250" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<rect x="596" y="228" width="36" height="24" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<text x="614" y="244" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">K2</text>' +
      '<line x1="632" y1="240" x2="674" y2="240" stroke="var(--svg-fg)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
      '<line x1="674" y1="214" x2="674" y2="232" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="674" y1="250" x2="674" y2="270" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="666" y1="232" x2="674" y2="250" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<text x="570" y="300" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Egy egységbe tartozó készülékek közös keretben (=A1)</text>' +
    '</svg>'
  };

  // 3. Hivatalos 7. vizsgakérdés ábrája: Félig összekapcsolt ábrázolás (szgterv_vizsgaminta.pdf, 1. oldal & szgterv_Rendszerrajz.pdf, 9. oldal)
  D.quiz_q7_semi = {
    title: 'Hivatalos mintavizsga 7. kérdés ábrája',
    source: 'szgterv_vizsgaminta.pdf, 1. oldal (vö. szgterv_Rendszerrajz.pdf, 9. oldal)',
    svg: '<svg viewBox="0 0 460 175" class="diag-svg diag-svg-sm" role="img" aria-label="Tekercs A1-A2 és szaggatott vonallal kötött 13-14, 23-24 érintkezők">' +
      '<rect x="8" y="8" width="444" height="159" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      // A1-A2 tekercs bal felül
      '<line x1="34" y1="48" x2="64" y2="48" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<rect x="64" y="32" width="44" height="32" fill="none" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="108" y1="48" x2="138" y2="48" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="42" y="40" font-size="13" font-weight="600" fill="var(--svg-fg)">A1</text>' +
      '<text x="118" y="40" font-size="13" font-weight="600" fill="var(--svg-fg)">A2</text>' +
      // Szaggatott mechanikai hatásvonal
      '<polyline points="86,64 86,86 196,86 196,120" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 4"/>' +
      '<polyline points="196,86 196,52 366,52 366,86" fill="none" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 4"/>' +
      // 13-14 érintkező lent
      '<line x1="146" y1="132" x2="180" y2="132" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="214" y1="132" x2="250" y2="132" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="180" y1="118" x2="214" y2="132" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="158" y="124" font-size="13" font-weight="600" fill="var(--svg-fg)">13</text>' +
      '<text x="224" y="124" font-size="13" font-weight="600" fill="var(--svg-fg)">14</text>' +
      // 23-24 érintkező jobb oldalon
      '<line x1="316" y1="98" x2="350" y2="98" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="384" y1="98" x2="420" y2="98" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="350" y1="84" x2="384" y2="98" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="328" y="90" font-size="13" font-weight="600" fill="var(--svg-fg)">23</text>' +
      '<text x="394" y="90" font-size="13" font-weight="600" fill="var(--svg-fg)">24</text>' +
    '</svg>'
  };

  // 4. TT / TN-S / TN-C / TN-C-S / IT hálózatok összehasonlítása (autv.pdf, 48-67. oldal)
  D.earthing_systems = {
    title: 'Hálózati földelési rendszerek: TN-S, TN-C-S, TT és IT',
    source: 'autv.pdf, 48–60., 67., 72. oldal (MSZ HD 60364-4-41)',
    svg: '<svg viewBox="0 0 760 330" class="diag-svg" role="img" aria-label="TN-S, TN-C-S, TT és IT hálózati rendszerek">' +
      // TN-S
      '<rect x="10" y="10" width="364" height="148" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="192" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">TN-S (Külön N és PE végig)</text>' +
      // Trafo
      '<rect x="26" y="44" width="46" height="58" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<text x="49" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">Trafo</text>' +
      '<line x1="49" y1="102" x2="49" y2="124" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="38" y1="124" x2="60" y2="124" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="42" y1="130" x2="56" y2="130" stroke="var(--svg-green)" stroke-width="1.6"/>' +
      '<text x="64" y="122" font-size="9.5" fill="var(--svg-muted)">R_Ü</text>' +
      // Lines L, N, PE
      '<line x1="72" y1="54" x2="294" y2="54" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<text x="90" y="50" font-size="9.5" font-weight="700" fill="var(--svg-red)">L1, L2, L3</text>' +
      '<line x1="72" y1="76" x2="294" y2="76" stroke="var(--svg-blue)" stroke-width="2"/>' +
      '<text x="90" y="72" font-size="9.5" font-weight="700" fill="var(--svg-blue)">N</text>' +
      '<line x1="72" y1="98" x2="314" y2="98" stroke="var(--svg-green)" stroke-width="2" stroke-dasharray="6 3"/>' +
      '<text x="90" y="94" font-size="9.5" font-weight="700" fill="var(--svg-green)">PE (külön védővezető)</text>' +
      // Load
      '<rect x="294" y="48" width="58" height="40" rx="4" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="323" y="72" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-fg)">Fogyasztó</text>' +
      '<line x1="314" y1="98" x2="314" y2="88" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<text x="192" y="147" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Testzárlat: legnagyobb áram (I_Z), Z_H ≤ U_f / I_α (0,4 s)</text>' +

      // TN-C-S
      '<rect x="386" y="10" width="364" height="148" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="568" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">TN-C-S (PEN → szétválasztás PE sínre!)</text>' +
      '<rect x="402" y="44" width="46" height="58" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<text x="425" y="77" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">Trafo</text>' +
      '<line x1="425" y1="102" x2="425" y2="128" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="414" y1="128" x2="436" y2="128" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="448" y1="54" x2="672" y2="54" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<text x="464" y="50" font-size="9.5" font-weight="700" fill="var(--svg-red)">L</text>' +
      // PEN then split
      '<line x1="448" y1="96" x2="554" y2="96" stroke="var(--svg-green)" stroke-width="2.4"/>' +
      '<text x="480" y="90" font-size="9.5" font-weight="700" fill="var(--svg-green)">PEN (TN-C)</text>' +
      '<circle cx="554" cy="96" r="4" fill="var(--svg-green)"/>' +
      '<line x1="554" y1="96" x2="554" y2="76" stroke="var(--svg-blue)" stroke-width="2"/>' +
      '<line x1="554" y1="76" x2="672" y2="76" stroke="var(--svg-blue)" stroke-width="2"/>' +
      '<text x="580" y="72" font-size="9.5" font-weight="700" fill="var(--svg-blue)">N (TN-S)</text>' +
      '<line x1="554" y1="96" x2="692" y2="96" stroke="var(--svg-green)" stroke-width="2" stroke-dasharray="6 3"/>' +
      '<text x="554" y="114" font-size="9" font-weight="700" fill="var(--svg-green)">PE (utána TILOS újra egyesíteni!)</text>' +
      '<rect x="672" y="48" width="58" height="40" rx="4" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="701" y="72" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-fg)">Fogyasztó</text>' +
      '<line x1="692" y1="96" x2="692" y2="88" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<text x="568" y="144" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Bejövő PEN mindig a PE sínre, onnan átkötés az N sínre</text>' +

      // TT
      '<rect x="10" y="172" width="364" height="148" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="192" y="191" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-amber)">TT (Független helyi védőföldelés R_V)</text>' +
      '<rect x="26" y="206" width="46" height="58" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<text x="49" y="239" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">Trafo</text>' +
      '<line x1="49" y1="264" x2="49" y2="288" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="38" y1="288" x2="60" y2="288" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<text x="64" y="292" font-size="9.5" fill="var(--svg-muted)">R_Ü</text>' +
      '<line x1="72" y1="216" x2="294" y2="216" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<line x1="72" y1="238" x2="294" y2="238" stroke="var(--svg-blue)" stroke-width="2"/>' +
      '<rect x="294" y="210" width="58" height="40" rx="4" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="323" y="234" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-fg)">Fogyasztó</text>' +
      // Separate local earth
      '<line x1="323" y1="250" x2="323" y2="288" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="312" y1="288" x2="334" y2="288" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="316" y1="294" x2="330" y2="294" stroke="var(--svg-green)" stroke-width="1.6"/>' +
      '<text x="338" y="292" font-size="9.5" fill="var(--svg-muted)">R_V</text>' +
      '<text x="184" y="274" text-anchor="middle" font-size="10" fill="var(--svg-amber)">Földön át záródik: Z_S ≈ R_Ü + R_V</text>' +
      '<text x="192" y="308" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Közepes zárlati áram (I_F), lekapcs. 0,2 s, ÁVK: R_A·ΔI_n ≤ 50 V</text>' +

      // IT
      '<rect x="386" y="172" width="364" height="148" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="568" y="191" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-green)">IT (Szigetelt / impedancián földelt csillagpont)</text>' +
      '<rect x="402" y="206" width="46" height="58" rx="4" fill="var(--svg-green-soft)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<text x="425" y="239" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">Trafo</text>' +
      '<rect x="415" y="269" width="20" height="14" fill="none" stroke="var(--svg-fg)" stroke-width="1.4"/>' +
      '<text x="440" y="280" font-size="9" fill="var(--svg-muted)">Z (v. szigetelt)</text>' +
      '<line x1="425" y1="264" x2="425" y2="269" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="425" y1="283" x2="425" y2="291" stroke="var(--svg-green)" stroke-width="1.8"/>' +
      '<line x1="416" y1="291" x2="434" y2="291" stroke="var(--svg-green)" stroke-width="1.8"/>' +
      '<line x1="448" y1="216" x2="672" y2="216" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<line x1="448" y1="238" x2="672" y2="238" stroke="var(--svg-blue)" stroke-width="2"/>' +
      '<rect x="526" y="252" width="110" height="22" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.3"/>' +
      '<text x="581" y="267" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-fg)">Szigetelésfigyelő</text>' +
      '<rect x="672" y="210" width="58" height="40" rx="4" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="701" y="234" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-fg)">Fogyasztó</text>' +
      '<line x1="701" y1="250" x2="701" y2="288" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="690" y1="288" x2="712" y2="288" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<text x="568" y="308" text-anchor="middle" font-size="10" fill="var(--svg-muted)">1. testzárlatnál legkisebb áram (I_c), jelzés; 2. hibánál lekapcsolás</text>' +
    '</svg>'
  };

  // 5. Koordinált 3 lépcsős túlfeszültség-védelem + LPZ zónák (villved2.pdf, 47-48., 52-65., 101-104. oldal)
  D.spd_lpz = {
    title: 'Villámvédelmi zónák (LPZ 0A/0B/1/2) és koordinált 3 lépcsős SPD védelem',
    source: 'villved2.pdf, 47–48., 52–65., 101–104. oldal; Villved1-62305_risk.pdf, 24–25. oldal',
    svg: '<svg viewBox="0 0 760 296" class="diag-svg" role="img" aria-label="Villámvédelmi zónák LPZ és 3 lépcsős túlfeszültségvédelem">' +
      // LPZ zóna hátterek
      '<rect x="10" y="14" width="148" height="248" rx="8" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.6" stroke-dasharray="6 4"/>' +
      '<text x="84" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-red)">LPZ 0A / 0B</text>' +
      '<text x="84" y="49" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">0A: közvetlen csapás</text>' +
      '<text x="84" y="61" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">0B: LPS alatt, teljes LEMP</text>' +

      '<rect x="168" y="14" width="232" height="248" rx="8" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.8"/>' +
      '<text x="284" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-amber)">LPZ 1 (Épület belseje)</text>' +
      '<text x="284" y="49" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Csillapított EM tér, részáramok</text>' +

      '<rect x="410" y="14" width="220" height="248" rx="8" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<text x="520" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">LPZ 2 (Belső zóna)</text>' +
      '<text x="520" y="49" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">További árnyékolás</text>' +

      '<rect x="640" y="14" width="110" height="248" rx="8" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.8"/>' +
      '<text x="695" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-green)">Készülék</text>' +
      '<text x="695" y="49" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">(LPZ 3 / védett)</text>' +

      // Fő energia vezeték (fázis)
      '<line x1="26" y1="100" x2="284" y2="100" stroke="var(--svg-fg)" stroke-width="2.4"/>' +
      // Leválasztó impedancia L1 (LPZ1-ben)
      '<path d="M 284 100 Q 294 82 304 100 Q 314 82 324 100 Q 334 82 344 100 Q 354 82 364 100" fill="none" stroke="var(--svg-fg)" stroke-width="2.2"/>' +
      '<text x="324" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">L (leválasztó imp.)</text>' +
      '<line x1="364" y1="100" x2="500" y2="100" stroke="var(--svg-fg)" stroke-width="2.4"/>' +
      // Leválasztó impedancia L2 (LPZ2-ben)
      '<path d="M 500 100 Q 508 85 516 100 Q 524 85 532 100 Q 540 85 548 100" fill="none" stroke="var(--svg-fg)" stroke-width="2.2"/>' +
      '<text x="524" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">L / vezeték</text>' +
      '<line x1="548" y1="100" x2="656" y2="100" stroke="var(--svg-fg)" stroke-width="2.4"/>' +

      // Fogyasztó doboz
      '<rect x="656" y="80" width="78" height="44" rx="5" fill="var(--svg-bg)" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<text x="695" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-fg)">Védett</text>' +
      '<text x="695" y="114" text-anchor="middle" font-size="10" fill="var(--svg-muted)">elektronika</text>' +

      // EPH / PE sín
      '<line x1="126" y1="196" x2="736" y2="196" stroke="var(--svg-green)" stroke-width="2.6"/>' +
      // Földelés jel bal oldalon (LPZ 0-ban, tiszta helyen)
      '<line x1="126" y1="196" x2="126" y2="230" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="112" y1="230" x2="140" y2="230" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="117" y1="236" x2="135" y2="236" stroke="var(--svg-green)" stroke-width="1.6"/>' +
      '<line x1="122" y1="242" x2="130" y2="242" stroke="var(--svg-green)" stroke-width="1.3"/>' +

      // 1. fokozat: Szikraköz (T1) 0/1 határon
      '<line x1="222" y1="100" x2="222" y2="122" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="202" y="122" width="40" height="50" rx="4" fill="var(--svg-bg)" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<polygon points="222,128 214,142 230,142" fill="var(--svg-red)"/>' +
      '<polygon points="222,166 214,152 230,152" fill="var(--svg-red)"/>' +
      '<line x1="222" y1="172" x2="222" y2="196" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="176" y="208" width="92" height="36" rx="5" fill="var(--svg-bg)" stroke="var(--svg-red)" stroke-width="1.2"/>' +
      '<text x="222" y="223" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-red)">T1 Szikraköz</text>' +
      '<text x="222" y="236" text-anchor="middle" font-size="9" fill="var(--svg-muted)">10/350 μs · I_max!</text>' +

      // 2. fokozat: Varisztor (T2) 1/2 határon
      '<line x1="460" y1="100" x2="460" y2="122" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="442" y="122" width="36" height="50" rx="4" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="2"/>' +
      '<line x1="448" y1="163" x2="472" y2="131" stroke="var(--svg-amber)" stroke-width="2"/>' +
      '<line x1="448" y1="163" x2="448" y2="168" stroke="var(--svg-amber)" stroke-width="2"/>' +
      '<line x1="460" y1="172" x2="460" y2="196" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="415" y="208" width="90" height="36" rx="5" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="1.2"/>' +
      '<text x="460" y="223" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-amber)">T2 Varisztor</text>' +
      '<text x="460" y="236" text-anchor="middle" font-size="8.8" fill="var(--svg-muted)">8/20 μs · ~300–500V</text>' +

      // 3. fokozat: Szuppresszor dióda (T3) 2/készülék határon
      '<line x1="582" y1="100" x2="582" y2="122" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="564" y="122" width="36" height="50" rx="4" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<polygon points="582,131 572,146 592,146" fill="none" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<polygon points="582,163 572,148 592,148" fill="none" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<line x1="570" y1="147" x2="594" y2="147" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<line x1="582" y1="172" x2="582" y2="196" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="538" y="208" width="86" height="36" rx="5" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="1.2"/>' +
      '<text x="581" y="223" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">T3 Dióda</text>' +
      '<text x="581" y="236" text-anchor="middle" font-size="8.8" fill="var(--svg-muted)">Finom · ~100–150V</text>' +

      // Villám jel bal oldalon
      '<polygon points="62,72 46,102 60,102 52,128 78,92 64,92" fill="var(--svg-red)"/>' +
      '<text x="64" y="150" text-anchor="middle" font-size="10" font-weight="600" fill="var(--svg-red)">Villámáram</text>' +
      '<text x="64" y="164" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">(10/350 μs)</text>' +

      // EPH alsó felirat a zónadobozok alatt, tiszta háttéren
      '<text x="380" y="282" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">EPH / Egyenpotenciálú összekötő sín (minden zónahatáron bekötve!)</text>' +
    '</svg>'
  };

  // 6. Külső villámvédelem geometriai szerkesztési módszerei (villved2.pdf, 12-20. oldal)
  D.lps_methods = {
    title: 'Külső villámvédelem geometriai szerkesztési módszerei (MSZ EN 62305)',
    source: 'villved2.pdf, 12–20. oldal',
    svg: '<svg viewBox="0 0 760 235" class="diag-svg" role="img" aria-label="Védőszög, gördülőgömb és hálós szerkesztési módszerek">' +
      // 1. Védőszög módszer
      '<rect x="10" y="10" width="236" height="215" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="128" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">1. Védőszög módszer</text>' +
      '<line x1="26" y1="182" x2="230" y2="182" stroke="var(--svg-fg)" stroke-width="2"/>' +
      // Védőtér kúp
      '<polygon points="128,62 56,182 200,182" fill="var(--svg-green-soft)" stroke="var(--svg-green)" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      // Felfogó rúd
      '<line x1="128" y1="62" x2="128" y2="182" stroke="var(--svg-red)" stroke-width="2.6"/>' +
      '<circle cx="128" cy="62" r="3" fill="var(--svg-red)"/>' +
      // Épület védett térben
      '<rect x="86" y="138" width="84" height="44" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<text x="128" y="164" text-anchor="middle" font-size="10" fill="var(--svg-fg)">Védett tér</text>' +
      // Szög ív
      '<path d="M 128 96 A 34 34 0 0 1 146 92" fill="none" stroke="var(--svg-amber)" stroke-width="2"/>' +
      '<text x="142" y="108" font-size="11" font-weight="700" fill="var(--svg-amber)">α</text>' +
      '<text x="116" y="116" font-size="10" font-weight="600" fill="var(--svg-red)">h</text>' +
      '<text x="164" y="196" text-anchor="middle" font-size="10" fill="var(--svg-muted)">tg(α) = x / h (α függ h-tól és LPL-től)</text>' +
      '<text x="128" y="212" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Egyszerű épületekhez</text>' +

      // 2. Gördülő gömb módszer
      '<rect x="262" y="10" width="236" height="215" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="380" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">2. Gördülő gömb módszer</text>' +
      '<line x1="278" y1="182" x2="482" y2="182" stroke="var(--svg-fg)" stroke-width="2"/>' +
      // Lépcsős épület + felfogók
      '<rect x="334" y="114" width="96" height="68" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.6"/>' +
      '<line x1="334" y1="90" x2="334" y2="114" stroke="var(--svg-red)" stroke-width="2.4"/>' +
      '<line x1="430" y1="90" x2="430" y2="114" stroke="var(--svg-red)" stroke-width="2.4"/>' +
      // Gördülő gömbök
      '<circle cx="382" cy="54" r="60" fill="none" stroke="var(--svg-amber)" stroke-width="1.8" stroke-dasharray="5 3"/>' +
      '<line x1="382" y1="54" x2="430" y2="90" stroke="var(--svg-amber)" stroke-width="1.4"/>' +
      '<text x="411" y="68" font-size="11" font-weight="700" fill="var(--svg-amber)">r</text>' +
      '<circle cx="294" cy="138" r="44" fill="none" stroke="var(--svg-amber)" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<text x="382" y="152" text-anchor="middle" font-size="10" fill="var(--svg-fg)">Épület</text>' +
      '<text x="380" y="198" text-anchor="middle" font-size="10" fill="var(--svg-muted)">LPL I–IV: r = 20 / 30 / 45 / 60 m</text>' +
      '<text x="380" y="212" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Bonyolult 3D geometriákhoz (DEHN)</text>' +

      // 3. Felfogóháló (hálós) módszer
      '<rect x="514" y="10" width="236" height="215" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="632" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">3. Felfogóháló (hálós) módszer</text>' +
      // Felülnézet lapostető rács
      '<rect x="550" y="54" width="164" height="114" fill="var(--svg-green-soft)" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<line x1="591" y1="54" x2="591" y2="168" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      '<line x1="632" y1="54" x2="632" y2="168" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      '<line x1="673" y1="54" x2="673" y2="168" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      '<line x1="550" y1="92" x2="714" y2="92" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      '<line x1="550" y1="130" x2="714" y2="130" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      // Levezetők a szélen
      '<circle cx="550" cy="54" r="3.5" fill="var(--svg-fg)"/>' +
      '<circle cx="632" cy="54" r="3.5" fill="var(--svg-fg)"/>' +
      '<circle cx="714" cy="54" r="3.5" fill="var(--svg-fg)"/>' +
      '<circle cx="550" cy="168" r="3.5" fill="var(--svg-fg)"/>' +
      '<circle cx="632" cy="168" r="3.5" fill="var(--svg-fg)"/>' +
      '<circle cx="714" cy="168" r="3.5" fill="var(--svg-fg)"/>' +
      '<text x="612" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-fg)">w_m</text>' +
      '<text x="632" y="198" text-anchor="middle" font-size="10" fill="var(--svg-muted)">LPL I–IV: 5×5 / 10×10 / 15×15 / 20×20 m</text>' +
      '<text x="632" y="212" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">Csak MSZ EN 62305 · Nagy sík tetők</text>' +
    '</svg>'
  };

  // 7. AutoCAD hivatalos gyakorlati vizsgafeladat alaprajzi vázlata (szgterv_vizsgaminta.pdf, 2. oldal)
  D.autocad_exam_plan = {
    title: 'Hivatalos AutoCAD gyakorlati vizsgafeladat sematikus alaprajza és jelmagyarázata',
    source: 'szgterv_vizsgaminta.pdf, 2. oldal',
    svg: '<svg viewBox="0 0 760 440" class="diag-svg" role="img" aria-label="AutoCAD gyakorlati vizsgafeladat alaprajz és jelmagyarázat">' +
      // Háttér
      '<rect x="6" y="6" width="748" height="428" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      // Alaprajz falak ("0" réteg) - skála: 1 m = 52 px; x0=110 (bal), y0=38 (felső)
      // Teljes méret: 6 m x 6 m (312 x 312 px), bal felső kivágás 2m magas x 2.5m széles, jobb alsó kivágás 2m x 2m
      // Külső fal körvonal (sraffozott fal jelzés)
      '<path d="M 240 38 L 422 38 L 422 246 L 318 246 L 318 350 L 110 350 L 110 142 L 240 142 Z" fill="var(--svg-surface)" stroke="var(--svg-fg)" stroke-width="4"/>' +
      '<path d="M 248 46 L 414 46 L 414 238 L 310 238 L 310 342 L 118 342 L 118 150 L 248 150 Z" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +

      // Ablakok (dupla vékony vonal)
      // Bal fal: 1,5 m ablak (78 px)
      '<rect x="108" y="210" width="12" height="78" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="114" y1="210" x2="114" y2="288" stroke="var(--svg-fg)" stroke-width="1"/>' +
      // Alsó fal: két 1 m-es ablak (52 px)
      '<rect x="148" y="340" width="52" height="12" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="148" y1="346" x2="200" y2="346" stroke="var(--svg-fg)" stroke-width="1"/>' +
      '<rect x="236" y="340" width="52" height="12" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="236" y1="346" x2="288" y2="346" stroke="var(--svg-fg)" stroke-width="1"/>' +

      // Jobb fal 0,8 m ajtó (nyílás + befelé nyíló ív)
      '<rect x="412" y="128" width="12" height="42" fill="var(--svg-bg)" stroke="none"/>' +
      '<line x1="414" y1="128" x2="374" y2="128" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<path d="M 374 128 A 40 40 0 0 0 414 168" fill="none" stroke="var(--svg-fg)" stroke-width="1.3" stroke-dasharray="3 2"/>' +

      // Jobb alsó beugró belső 1 m-es ablak (dupla vonal — a szgterv_vizsgaminta.pdf 2. oldala szerint!)
      '<rect x="342" y="236" width="52" height="12" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="1.5"/>' +
      '<line x1="342" y1="242" x2="394" y2="242" stroke="var(--svg-fg)" stroke-width="1"/>' +

      // Méretezések (DIMLINEAR)
      // Bal felső 2 m
      '<line x1="82" y1="38" x2="82" y2="142" stroke="var(--svg-muted)" stroke-width="1.2"/>' +
      '<line x1="76" y1="38" x2="236" y2="38" stroke="var(--svg-muted)" stroke-width="0.8" stroke-dasharray="2 2"/>' +
      '<line x1="76" y1="142" x2="108" y2="142" stroke="var(--svg-muted)" stroke-width="0.8" stroke-dasharray="2 2"/>' +
      '<text x="72" y="94" text-anchor="end" font-size="11" font-weight="600" fill="var(--svg-muted)">2 m</text>' +
      // Bal ablak 1,5 m
      '<line x1="82" y1="210" x2="82" y2="288" stroke="var(--svg-muted)" stroke-width="1.2"/>' +
      '<text x="72" y="253" text-anchor="end" font-size="11" font-weight="600" fill="var(--svg-muted)">1,5 m</text>' +
      // Jobb 4 m + 2 m (kijjebb tolva, hogy ne metssze a 0,8 m feliratot!)
      '<line x1="472" y1="38" x2="472" y2="246" stroke="var(--svg-muted)" stroke-width="1.2"/>' +
      '<text x="479" y="146" font-size="11" font-weight="600" fill="var(--svg-muted)">4 m</text>' +
      '<line x1="472" y1="246" x2="472" y2="350" stroke="var(--svg-muted)" stroke-width="1.2"/>' +
      '<text x="479" y="302" font-size="11" font-weight="600" fill="var(--svg-muted)">2 m</text>' +
      // Ajtó 0,8 m (tisztán a két vonal között)
      '<line x1="434" y1="128" x2="434" y2="170" stroke="var(--svg-muted)" stroke-width="1"/>' +
      '<text x="439" y="153" font-size="9.5" font-weight="600" fill="var(--svg-muted)">0,8 m</text>' +
      // Alsó 4 m + 2 m és 1 m ablakok
      '<line x1="110" y1="386" x2="318" y2="386" stroke="var(--svg-muted)" stroke-width="1.2"/>' +
      '<text x="214" y="402" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-muted)">4 m</text>' +
      '<line x1="318" y1="386" x2="422" y2="386" stroke="var(--svg-muted)" stroke-width="1.2"/>' +
      '<text x="370" y="402" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-muted)">2 m</text>' +
      '<text x="174" y="370" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">1 m</text>' +
      '<text x="262" y="370" text-anchor="middle" font-size="9.5" fill="var(--svg-muted)">1 m</text>' +
      '<line x1="342" y1="258" x2="394" y2="258" stroke="var(--svg-muted)" stroke-width="1"/>' +
      '<text x="368" y="272" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-muted)">1 m</text>' +

      // BÚTOROK réteg (zöld): 4 munkaállomás
      '<g stroke="var(--svg-green)" fill="none" stroke-width="1.5">' +
        // 1. Felső falnál
        '<rect x="276" y="54" width="46" height="22"/><rect x="291" y="79" width="16" height="10"/>' +
        // 2. Közép-bal
        '<rect x="174" y="156" width="46" height="22"/><rect x="189" y="181" width="16" height="10"/>' +
        // 3. Alsó bal (kicsit feljebb és keskenyebben, hogy a dugalj feliratok ne fedjék!)
        '<rect x="140" y="294" width="42" height="20"/><rect x="153" y="282" width="16" height="9"/>' +
        // 4. Alsó jobb
        '<rect x="242" y="294" width="42" height="20"/><rect x="255" y="282" width="16" height="9"/>' +
      '</g>' +

      // UTP réteg (világoskék): Switch SW + Xu1..Xu4 + csillag vezetékezés
      '<g stroke="var(--svg-blue)" fill="none" stroke-width="1.6">' +
        '<rect x="384" y="50" width="26" height="18" fill="var(--svg-bg)"/>' +
        // UTP vezetékek SW-től
        '<polyline points="384,59 264,59" stroke-width="1.2"/>' +
        '<polyline points="392,68 252,158 158,158" stroke-width="1.2"/>' +
        '<polyline points="397,68 364,196 303,234 303,334 198,334" stroke-width="1.2"/>' +
      '</g>' +
      '<text x="397" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-blue)">SW</text>' +
      // Xu1..Xu4 pontok (tiszta, fedésmentes feliratokkal)
      '<circle cx="264" cy="59" r="3.5" fill="var(--svg-blue)"/><text x="260" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-blue)">Xu1</text>' +
      '<circle cx="158" cy="158" r="3.5" fill="var(--svg-blue)"/><text x="154" y="175" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-blue)">Xu2</text>' +
      '<circle cx="198" cy="334" r="3.5" fill="var(--svg-blue)"/><text x="198" y="324" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-blue)">Xu3</text>' +
      '<circle cx="298" cy="334" r="3.5" fill="var(--svg-blue)"/><text x="284" y="325" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-blue)">Xu4</text>' +

      // VILÁGÍTÁS réteg (piros): E1, E2, E3 lámpatest + S1 kapcsoló + világítási vezetékezés
      '<g stroke="var(--svg-red)" fill="var(--svg-red)">' +
        // Világítási vezeték
        '<polyline points="404,196 346,162 318,162 270,236 184,236" fill="none" stroke-width="1.5"/>' +
        // Lámpák (piros tömör téglalap)
        '<rect x="164" y="230" width="38" height="12" rx="1"/>' +
        '<rect x="250" y="230" width="38" height="12" rx="1"/>' +
        '<rect x="314" y="156" width="38" height="12" rx="1"/>' +
        // Kapcsoló S1
        '<circle cx="404" cy="196" r="4" fill="var(--svg-bg)" stroke-width="1.6"/>' +
        '<line x1="401" y1="193" x2="394" y2="186" stroke-width="1.6"/>' +
      '</g>' +
      '<text x="183" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-red)">E1</text>' +
      '<text x="269" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-red)">E2</text>' +
      '<text x="333" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-red)">E3</text>' +
      '<text x="386" y="200" font-size="10" font-weight="700" fill="var(--svg-red)">S1</text>' +

      // ERŐÁTVITEL réteg (piros): Elosztó + X1..X6 dugaljak (félkör dugalj-szimbólummal!)
      '<g stroke="var(--svg-red)" stroke-width="1.5" fill="none">' +
        // Elosztó jobb falon ajtó fölött
        '<rect x="400" y="88" width="12" height="24" fill="var(--svg-bg)"/>' +
        '<polygon points="400,88 412,88 400,112" fill="var(--svg-red)"/>' +
        // X1 (jobb fal)
        '<path d="M 407 221 A 5 5 0 0 0 407 231"/><line x1="407" y1="226" x2="413" y2="226"/><text x="386" y="230" font-size="9.5" font-weight="700" stroke="none" fill="var(--svg-red)">X1</text>' +
        // X2, X3 (felső fal)
        '<path d="M 359 54 A 5 5 0 0 0 369 54"/><line x1="364" y1="47" x2="364" y2="54"/><text x="364" y="72" text-anchor="middle" font-size="9.5" font-weight="700" stroke="none" fill="var(--svg-red)">X2</text>' +
        '<path d="M 333 54 A 5 5 0 0 0 343 54"/><line x1="338" y1="47" x2="338" y2="54"/><text x="338" y="72" text-anchor="middle" font-size="9.5" font-weight="700" stroke="none" fill="var(--svg-red)">X3</text>' +
        // X4 (középső felső fal)
        '<path d="M 227 158 A 5 5 0 0 0 237 158"/><line x1="232" y1="151" x2="232" y2="158"/><text x="232" y="176" text-anchor="middle" font-size="9.5" font-weight="700" stroke="none" fill="var(--svg-red)">X4</text>' +
        // X5 (alsó bal)
        '<path d="M 123 334 A 5 5 0 0 1 133 334"/><line x1="128" y1="334" x2="128" y2="341"/><text x="128" y="324" text-anchor="middle" font-size="9.5" font-weight="700" stroke="none" fill="var(--svg-red)">X5</text>' +
        // X6 (alsó közép, tiszta helyen Xu3 és 4. asztal között)
        '<path d="M 221 334 A 5 5 0 0 1 231 334"/><line x1="226" y1="334" x2="226" y2="341"/><text x="226" y="324" text-anchor="middle" font-size="9.5" font-weight="700" stroke="none" fill="var(--svg-red)">X6</text>' +
      '</g>' +

      // JELMAGYARÁZAT panel jobb oldalon
      '<rect x="514" y="30" width="230" height="378" rx="8" fill="var(--svg-surface)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<text x="629" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-fg)">Jelmagyarázat és fóliák</text>' +

      // 1. Elosztó
      '<rect x="530" y="72" width="16" height="26" fill="var(--svg-bg)" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      '<polygon points="530,72 546,72 530,98" fill="var(--svg-red)"/>' +
      '<text x="560" y="84" font-size="11" font-weight="700" fill="var(--svg-fg)">Elosztószekrény</text>' +
      '<text x="560" y="98" font-size="9.5" fill="var(--svg-red)">layer: eroatvitel (piros)</text>' +

      // 2. Dugalj
      '<path d="M 530 126 A 8 8 0 0 0 546 126" fill="none" stroke="var(--svg-red)" stroke-width="1.8"/>' +
      '<line x1="538" y1="134" x2="538" y2="144" stroke="var(--svg-red)" stroke-width="1.8"/>' +
      '<line x1="532" y1="120" x2="544" y2="120" stroke="var(--svg-red)" stroke-width="1.5"/>' +
      '<text x="560" y="130" font-size="11" font-weight="700" fill="var(--svg-fg)">Hálózati dugalj (X1–X6)</text>' +
      '<text x="560" y="144" font-size="9.5" fill="var(--svg-red)">blokk: Halozati_dugalj</text>' +

      // 3. Lámpa
      '<rect x="524" y="168" width="28" height="11" fill="var(--svg-red)"/>' +
      '<text x="560" y="176" font-size="11" font-weight="700" fill="var(--svg-fg)">Lámpatest (E1–E3)</text>' +
      '<text x="560" y="190" font-size="9.5" fill="var(--svg-red)">layer: vilagitas · blokk: Lampa</text>' +

      // 4. Kapcsoló
      '<circle cx="536" cy="222" r="5" fill="none" stroke="var(--svg-red)" stroke-width="1.8"/>' +
      '<line x1="540" y1="218" x2="548" y2="210" stroke="var(--svg-red)" stroke-width="1.8"/>' +
      '<line x1="548" y1="210" x2="544" y2="207" stroke="var(--svg-red)" stroke-width="1.6"/>' +
      '<text x="560" y="220" font-size="11" font-weight="700" fill="var(--svg-fg)">Kapcsoló (S1)</text>' +
      '<text x="560" y="234" font-size="9.5" fill="var(--svg-red)">layer: vilagitas · blokk: Kapcsoló</text>' +

      // 5. Switch
      '<rect x="524" y="256" width="28" height="18" fill="var(--svg-bg)" stroke="var(--svg-blue)" stroke-width="1.6"/>' +
      '<text x="538" y="269" text-anchor="middle" font-size="9" font-weight="700" fill="var(--svg-blue)">SW</text>' +
      '<text x="560" y="266" font-size="11" font-weight="700" fill="var(--svg-fg)">UTP Switch (SW)</text>' +
      '<text x="560" y="280" font-size="9.5" fill="var(--svg-blue)">layer: UTP (világoskék)</text>' +

      // 6. UTP dugalj
      '<polyline points="529,302 529,314 547,314 547,302" fill="none" stroke="var(--svg-blue)" stroke-width="1.8"/>' +
      '<line x1="538" y1="314" x2="538" y2="322" stroke="var(--svg-blue)" stroke-width="1.8"/>' +
      '<text x="560" y="310" font-size="11" font-weight="700" fill="var(--svg-fg)">UTP csatlakozó (Xu1–Xu4)</text>' +
      '<text x="560" y="324" font-size="9.5" fill="var(--svg-blue)">blokk: UTP_dugalj</text>' +

      // 7. Munkaállomás
      '<rect x="524" y="350" width="28" height="14" fill="none" stroke="var(--svg-green)" stroke-width="1.6"/>' +
      '<rect x="532" y="367" width="12" height="8" fill="none" stroke="var(--svg-green)" stroke-width="1.5"/>' +
      '<text x="560" y="358" font-size="11" font-weight="700" fill="var(--svg-fg)">Munkaállomás (4 db)</text>' +
      '<text x="560" y="372" font-size="9.5" fill="var(--svg-green)">layer: butorok · blokk: Munkaallomas</text>' +

      '<text x="629" y="396" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--svg-muted)">Alaprajz: "0" réteg · Blokkok: "0" + ByLayer</text>' +
    '</svg>'
  };

  // 8. Ábrafelismerős kvíz-ábrák (további vizsgakérdésekhez)
  D.quiz_diag_connected = {
    title: 'Kapcsolási vázlat ábrázolási mód (felismerés)',
    source: 'szgterv_Rendszerrajz.pdf, 9. oldal',
    svg: '<svg viewBox="0 0 420 155" class="diag-svg diag-svg-sm" role="img" aria-label="Összekapcsolt mágneskapcsoló rajzjel">' +
      '<rect x="8" y="8" width="404" height="139" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<line x1="34" y1="80" x2="72" y2="80" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<rect x="72" y="62" width="52" height="36" fill="none" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="124" y1="80" x2="156" y2="80" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="46" y="72" font-size="12" font-weight="600" fill="var(--svg-fg)">A1</text>' +
      '<text x="132" y="72" font-size="12" font-weight="600" fill="var(--svg-fg)">A2</text>' +
      '<line x1="124" y1="80" x2="328" y2="80" stroke="var(--svg-accent)" stroke-width="1.8" stroke-dasharray="5 4"/>' +
      // 3 érintkező egy sorban, közvetlenül együtt
      '<line x1="214" y1="30" x2="214" y2="66" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="214" y1="94" x2="214" y2="128" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="202" y1="68" x2="214" y2="94" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="220" y="52" font-size="11" fill="var(--svg-muted)">1</text><text x="220" y="114" font-size="11" fill="var(--svg-muted)">2</text>' +

      '<line x1="274" y1="30" x2="274" y2="66" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="274" y1="94" x2="274" y2="128" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="262" y1="68" x2="274" y2="94" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="280" y="52" font-size="11" fill="var(--svg-muted)">3</text><text x="280" y="114" font-size="11" fill="var(--svg-muted)">4</text>' +

      '<line x1="334" y1="30" x2="334" y2="66" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="334" y1="94" x2="334" y2="128" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="322" y1="68" x2="334" y2="94" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="340" y="52" font-size="11" fill="var(--svg-muted)">5</text><text x="340" y="114" font-size="11" fill="var(--svg-muted)">6</text>' +
    '</svg>'
  };

  D.quiz_diag_detached = {
    title: 'Kapcsolási vázlat ábrázolási mód (felismerés)',
    source: 'szgterv_Rendszerrajz.pdf, 10. oldal',
    svg: '<svg viewBox="0 0 420 155" class="diag-svg diag-svg-sm" role="img" aria-label="Különválasztott ábrázolási mód -K1 azonosítóval">' +
      '<rect x="8" y="8" width="404" height="139" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      // Bal oldalt tekercs -K1
      '<line x1="78" y1="24" x2="78" y2="54" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<rect x="54" y="54" width="48" height="34" fill="none" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="78" y1="88" x2="78" y2="120" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="110" y="76" font-size="13" font-weight="700" fill="var(--svg-red)">-K1</text>' +
      '<text x="78" y="136" text-anchor="middle" font-size="10" fill="var(--svg-muted)">1. áramút</text>' +
      // Jobb oldalt két külön érintkező összekötő szaggatott vonal nélkül
      '<line x1="230" y1="24" x2="230" y2="58" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="230" y1="86" x2="230" y2="120" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="218" y1="58" x2="230" y2="86" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="240" y="76" font-size="13" font-weight="700" fill="var(--svg-red)">-K1</text>' +
      '<text x="230" y="136" text-anchor="middle" font-size="10" fill="var(--svg-muted)">4. áramút (13/14)</text>' +

      '<line x1="340" y1="24" x2="340" y2="58" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="340" y1="86" x2="340" y2="120" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="328" y1="58" x2="340" y2="86" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="350" y="76" font-size="13" font-weight="700" fill="var(--svg-red)">-K1</text>' +
      '<text x="340" y="136" text-anchor="middle" font-size="10" fill="var(--svg-muted)">7. áramút (23/24)</text>' +
    '</svg>'
  };

  D.quiz_diag_tt = {
    title: 'Hálózati földelési rendszer felismerése',
    source: 'autv.pdf, 48., 53., 67. oldal',
    svg: '<svg viewBox="0 0 420 165" class="diag-svg diag-svg-sm" role="img" aria-label="Hálózati rendszer trafó földeléssel és külön fogyasztói védőföldeléssel">' +
      '<rect x="8" y="8" width="404" height="149" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<rect x="30" y="34" width="54" height="66" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="57" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-fg)">Trafo</text>' +
      '<line x1="57" y1="100" x2="57" y2="130" stroke="var(--svg-green)" stroke-width="2.2"/>' +
      '<line x1="43" y1="130" x2="71" y2="130" stroke="var(--svg-green)" stroke-width="2.2"/>' +
      '<line x1="48" y1="137" x2="66" y2="137" stroke="var(--svg-green)" stroke-width="1.8"/>' +
      '<text x="76" y="135" font-size="11" font-weight="600" fill="var(--svg-muted)">R_Ü</text>' +

      '<line x1="84" y1="48" x2="314" y2="48" stroke="var(--svg-red)" stroke-width="2.2"/>' +
      '<text x="199" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-red)">L1, L2, L3</text>' +
      '<line x1="84" y1="78" x2="314" y2="78" stroke="var(--svg-blue)" stroke-width="2.2"/>' +
      '<text x="199" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-blue)">N (nincs összekötve a testtel!)</text>' +

      '<rect x="314" y="38" width="76" height="50" rx="5" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="352" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-fg)">Fogyasztó</text>' +

      '<line x1="352" y1="88" x2="352" y2="130" stroke="var(--svg-green)" stroke-width="2.2"/>' +
      '<line x1="338" y1="130" x2="366" y2="130" stroke="var(--svg-green)" stroke-width="2.2"/>' +
      '<line x1="343" y1="137" x2="361" y2="137" stroke="var(--svg-green)" stroke-width="1.8"/>' +
      '<text x="372" y="135" font-size="11" font-weight="600" fill="var(--svg-muted)">R_V</text>' +
    '</svg>'
  };

  D.quiz_diag_tncs = {
    title: 'Hálózati rendszer felismerése (PEN szétválasztás)',
    source: 'autv.pdf, 58–59. oldal',
    svg: '<svg viewBox="0 0 420 165" class="diag-svg diag-svg-sm" role="img" aria-label="PEN vezető szétválasztása N és PE vezetőre">' +
      '<rect x="8" y="8" width="404" height="149" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<rect x="24" y="34" width="52" height="66" rx="4" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="50" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-fg)">Trafo</text>' +
      '<line x1="50" y1="100" x2="50" y2="132" stroke="var(--svg-green)" stroke-width="2"/>' +
      '<line x1="38" y1="132" x2="62" y2="132" stroke="var(--svg-green)" stroke-width="2"/>' +

      '<line x1="76" y1="48" x2="320" y2="48" stroke="var(--svg-red)" stroke-width="2.2"/>' +
      '<text x="112" y="42" font-size="11" font-weight="700" fill="var(--svg-red)">L</text>' +

      '<line x1="76" y1="92" x2="196" y2="92" stroke="var(--svg-green)" stroke-width="2.8"/>' +
      '<text x="132" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">PEN</text>' +
      '<circle cx="196" cy="92" r="4.5" fill="var(--svg-green)"/>' +
      '<line x1="196" y1="92" x2="196" y2="70" stroke="var(--svg-blue)" stroke-width="2.2"/>' +
      '<line x1="196" y1="70" x2="320" y2="70" stroke="var(--svg-blue)" stroke-width="2.2"/>' +
      '<text x="256" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-blue)">N</text>' +
      '<line x1="196" y1="92" x2="348" y2="92" stroke="var(--svg-green)" stroke-width="2.2" stroke-dasharray="6 3"/>' +
      '<text x="256" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-green)">PE</text>' +

      '<rect x="320" y="38" width="70" height="44" rx="5" fill="var(--svg-bg)" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="355" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-fg)">Fogyasztó</text>' +
      '<line x1="348" y1="92" x2="348" y2="82" stroke="var(--svg-green)" stroke-width="2.2"/>' +
    '</svg>'
  };

  D.quiz_diag_spd_spark = {
    title: 'Túlfeszültség-védelmi elem és hullámalak felismerése',
    source: 'villved2.pdf, 55., 101–103. oldal',
    svg: '<svg viewBox="0 0 420 172" class="diag-svg diag-svg-sm" role="img" aria-label="Háromlépcsős SPD ábra kiemelt 1. fokozattal LPZ 0/1 határon">' +
      '<rect x="8" y="8" width="404" height="156" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<line x1="28" y1="40" x2="388" y2="40" stroke="var(--svg-fg)" stroke-width="2.2"/>' +
      '<line x1="28" y1="122" x2="388" y2="122" stroke="var(--svg-green)" stroke-width="2.4"/>' +
      // Kiemelt 1. elem: kérdőjeles doboz szikraköz jellel
      '<rect x="64" y="22" width="94" height="132" rx="6" fill="var(--svg-red-soft)" stroke="var(--svg-red)" stroke-width="1.8" stroke-dasharray="5 3"/>' +
      '<line x1="111" y1="40" x2="111" y2="56" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="92" y="56" width="38" height="44" rx="3" fill="var(--svg-bg)" stroke="var(--svg-red)" stroke-width="2"/>' +
      '<polygon points="111,62 103,75 119,75" fill="var(--svg-red)"/>' +
      '<polygon points="111,94 103,81 119,81" fill="var(--svg-red)"/>' +
      '<line x1="111" y1="100" x2="111" y2="122" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="111" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-red)">1. fokozat (?)</text>' +
      // 2. fokozat
      '<line x1="226" y1="40" x2="226" y2="56" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="208" y="56" width="36" height="44" rx="3" fill="var(--svg-bg)" stroke="var(--svg-amber)" stroke-width="1.8"/>' +
      '<line x1="214" y1="92" x2="238" y2="64" stroke="var(--svg-amber)" stroke-width="1.8"/>' +
      '<line x1="226" y1="100" x2="226" y2="122" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="226" y="144" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-muted)">2. fokozat</text>' +
      // 3. fokozat
      '<line x1="336" y1="40" x2="336" y2="56" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<rect x="318" y="56" width="36" height="44" rx="3" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="1.8"/>' +
      '<polygon points="336,64 326,77 346,77" fill="none" stroke="var(--svg-accent)" stroke-width="1.6"/>' +
      '<polygon points="336,92 326,79 346,79" fill="none" stroke="var(--svg-accent)" stroke-width="1.6"/>' +
      '<line x1="336" y1="100" x2="336" y2="122" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<text x="336" y="144" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--svg-muted)">3. fokozat</text>' +
    '</svg>'
  };

  D.quiz_diag_rolling_sphere = {
    title: 'Külső villámvédelem szerkesztési módszer felismerése',
    source: 'villved2.pdf, 17–19. oldal',
    svg: '<svg viewBox="0 0 420 175" class="diag-svg diag-svg-sm" role="img" aria-label="r sugarú gömb gördítése épületen és felfogókon">' +
      '<rect x="8" y="8" width="404" height="159" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<line x1="34" y1="146" x2="386" y2="146" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<rect x="136" y="82" width="148" height="64" fill="var(--svg-accent-soft)" stroke="var(--svg-fg)" stroke-width="1.8"/>' +
      '<line x1="136" y1="54" x2="136" y2="82" stroke="var(--svg-red)" stroke-width="2.5"/>' +
      '<line x1="284" y1="54" x2="284" y2="82" stroke="var(--svg-red)" stroke-width="2.5"/>' +
      '<circle cx="210" cy="14" r="84" fill="none" stroke="var(--svg-amber)" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<line x1="210" y1="14" x2="284" y2="54" stroke="var(--svg-amber)" stroke-width="1.8"/>' +
      '<text x="252" y="34" font-size="12" font-weight="700" fill="var(--svg-amber)">r</text>' +
      '<circle cx="78" cy="100" r="46" fill="none" stroke="var(--svg-amber)" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<line x1="78" y1="100" x2="112" y2="70" stroke="var(--svg-amber)" stroke-width="1.4"/>' +
      '<text x="90" y="84" font-size="11" font-weight="700" fill="var(--svg-amber)">r</text>' +
      '<text x="210" y="120" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-fg)">Védett épület</text>' +
    '</svg>'
  };

  D.quiz_diag_radial = {
    title: 'Sugaras elosztóvezeték áram- és hosszeloszlása',
    source: 'sugaras_szgterv.pdf, 2., 6. oldal',
    svg: '<svg viewBox="0 0 420 155" class="diag-svg diag-svg-sm" role="img" aria-label="Sugaras elosztóhálózat l0 fővezetékkel és l1, l2 leágazásokkal">' +
      '<rect x="8" y="8" width="404" height="139" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      // Betáplálás U_T
      '<circle cx="48" cy="80" r="14" fill="var(--svg-accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="48" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">U_T</text>' +
      // Fővezeték l0, A0
      '<line x1="62" y1="80" x2="196" y2="80" stroke="var(--svg-fg)" stroke-width="3"/>' +
      '<text x="128" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-fg)">l₀, A₀, I₀</text>' +
      '<circle cx="196" cy="80" r="4.5" fill="var(--svg-accent)"/>' +
      // 1. leágazás
      '<polyline points="196,80 236,42 356,42" fill="none" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="296" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-fg)">l₁, A₁, I₁</text>' +
      '<rect x="356" y="30" width="36" height="24" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>' +
      '<text x="374" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">U₁</text>' +
      // 2. leágazás
      '<polyline points="196,80 236,118 356,118" fill="none" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<text x="296" y="110" text-anchor="middle" font-size="11" font-weight="600" fill="var(--svg-fg)">l₂, A₂, I₂</text>' +
      '<rect x="356" y="106" width="36" height="24" rx="4" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>' +
      '<text x="374" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">U₂</text>' +
      '<text x="196" y="138" text-anchor="middle" font-size="10" fill="var(--svg-muted)">Végigfutó keresztmetszet elve: A₀ = A₁ + A₂, U₁ = U₂</text>' +
    '</svg>'
  };

  D.quiz_diag_symbol_db = {
    title: 'Installációs terv rajzjel felismerése',
    source: 'szgterv_vizsgaminta.pdf, 2. oldal; szgterv_gyak_dimensions.pdf, 1. oldal',
    svg: '<svg viewBox="0 0 360 130" class="diag-svg diag-svg-sm" role="img" aria-label="Téglalap átlóval és egyik felén tömör sraffozással">' +
      '<rect x="8" y="8" width="344" height="114" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      '<rect x="130" y="34" width="100" height="58" fill="var(--svg-bg)" stroke="var(--svg-red)" stroke-width="2.6"/>' +
      '<polygon points="130,34 230,34 130,92" fill="var(--svg-red)"/>' +
      '<line x1="130" y1="92" x2="230" y2="34" stroke="var(--svg-red)" stroke-width="2.2"/>' +
      '<text x="180" y="112" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">AutoCAD: téglalap + átló + SOLID HATCH</text>' +
    '</svg>'
  };

  D.quiz_diag_point_method = {
    title: 'Világítástechnikai pontmódszer geometriája',
    source: 'vilagitas_9_ea_szamitasi_eljarasok.pdf_handout.pdf, 20–23. dia',
    svg: '<svg viewBox="0 0 420 170" class="diag-svg diag-svg-sm" role="img" aria-label="Pontszerű fényforrás h magasságban, r távolságra ϑ szögben P pontot világít meg">' +
      '<rect x="8" y="8" width="404" height="154" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      // Fényforrás
      '<circle cx="110" cy="36" r="10" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="2.2"/>' +
      '<text x="110" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-amber)">Fényforrás (I_ϑ)</text>' +
      // Munkasík
      '<line x1="48" y1="138" x2="366" y2="138" stroke="var(--svg-fg)" stroke-width="2.2"/>' +
      // Magasság h
      '<line x1="110" y1="46" x2="110" y2="138" stroke="var(--svg-muted)" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<text x="96" y="96" font-size="12" font-weight="700" fill="var(--svg-fg)">h</text>' +
      // Sugár r
      '<line x1="110" y1="46" x2="274" y2="138" stroke="var(--svg-amber)" stroke-width="2.2"/>' +
      '<text x="206" y="86" font-size="12" font-weight="700" fill="var(--svg-amber)">r = h / cos(ϑ)</text>' +
      // Szög ϑ
      '<path d="M 110 80 A 34 34 0 0 1 139 63" fill="none" stroke="var(--svg-accent)" stroke-width="2"/>' +
      '<text x="128" y="82" font-size="12" font-weight="700" fill="var(--svg-accent)">ϑ</text>' +
      // P pont
      '<circle cx="274" cy="138" r="4" fill="var(--svg-red)"/>' +
      '<text x="274" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-red)">P (vízszintes felület, E_h)</text>' +
      '<line x1="274" y1="138" x2="274" y2="108" stroke="var(--svg-muted)" stroke-width="1.2" stroke-dasharray="3 3"/>' +
      '<text x="342" y="128" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">cos(α) = cos(ϑ)</text>' +
    '</svg>'
  };

  D.quiz_diag_titleblock = {
    title: 'Műszaki rajzlap méretei és kerete (MSZ EN ISO 5457)',
    source: 'szgterv_tervrajzok_alapjai.pdf, 12–19., 25. oldal',
    svg: '<svg viewBox="0 0 420 170" class="diag-svg diag-svg-sm" role="img" aria-label="Rajzlap bal 20 mm, többi 10 mm keret, jobb alsó feliratmező">' +
      '<rect x="8" y="8" width="404" height="154" rx="8" fill="var(--svg-bg)" stroke="var(--svg-border)" stroke-width="1.5"/>' +
      // Rajzlap külső széle
      '<rect x="82" y="20" width="256" height="130" fill="var(--svg-surface)" stroke="var(--svg-fg)" stroke-width="1.4"/>' +
      // Rajzkeret (bal 20 mm, többi 10 mm, 0,7 mm vonal)
      '<rect x="108" y="32" width="218" height="106" fill="var(--svg-bg)" stroke="var(--svg-accent)" stroke-width="2.4"/>' +
      // Feliratmező jobb alul
      '<rect x="234" y="108" width="92" height="30" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" stroke-width="1.6"/>' +
      '<text x="280" y="127" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-fg)">Feliratmező</text>' +
      // Méretjelölések (központjelektől eltávolítva, átfedés nélkül!)
      '<text x="95" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--svg-red)" transform="rotate(-90 95 54)">20 mm</text>' +
      '<text x="95" y="117" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--svg-red)" transform="rotate(-90 95 117)">(befűzés)</text>' +
      '<text x="156" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">10 mm</text>' +
      '<text x="156" y="147" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">10 mm</text>' +
      '<text x="332" y="56" text-anchor="middle" dominant-baseline="central" font-size="8.2" font-weight="700" fill="var(--svg-accent)" transform="rotate(90 332 56)">10 mm</text>' +
      // Központjelek (ISO 5457)
      '<line x1="210" y1="20" x2="210" y2="42" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="210" y1="128" x2="210" y2="150" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="82" y1="85" x2="118" y2="85" stroke="var(--svg-fg)" stroke-width="2"/>' +
      '<line x1="316" y1="85" x2="338" y2="85" stroke="var(--svg-fg)" stroke-width="2"/>' +
    '</svg>'
  };
})();
