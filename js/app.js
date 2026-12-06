(function () {
  'use strict';

  var DATA = window.EXAM_DATA;
  var STORE = window.APP_STORAGE;

  // ==================== SEGÉDFÜGGVÉNYEK ====================
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtml(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function shuffleNonIdentity(arr) {
    if (arr.length <= 1) return arr.slice();
    var a = shuffle(arr);
    var same = true;
    for (var i = 0; i < arr.length; i++) {
      if (a[i] !== arr[i]) {
        same = false;
        break;
      }
    }
    if (same) {
      var first = a.shift();
      a.push(first);
    }
    return a;
  }

  function formatTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function typeLabel(t) {
    if (t === 'mc') return 'Feleletválasztós';
    if (t === 'match') return 'Párosítós';
    if (t === 'order') return 'Sorbarendezős';
    if (t === 'diagram') return 'Ábrafelismerős';
    return t;
  }

  function topicById(id) {
    for (var i = 0; i < DATA.topics.length; i++) {
      if (DATA.topics[i].id === id) return DATA.topics[i];
    }
    return null;
  }

  function questionById(id) {
    for (var i = 0; i < DATA.questions.length; i++) {
      if (DATA.questions[i].id === id) return DATA.questions[i];
    }
    return null;
  }

  function countAutocadSteps() {
    var total = 0;
    var done = 0;
    var st = STORE.getState().autocadChecks;
    var phases = DATA.autocad.officialTask.phases;
    for (var i = 0; i < phases.length; i++) {
      for (var j = 0; j < phases[i].steps.length; j++) {
        total += 1;
        if (st[phases[i].steps[j].id]) done += 1;
      }
    }
    return { total: total, done: done, percent: total ? Math.round((done / total) * 100) : 0 };
  }

  // ==================== ALKALMAZÁS ÁLLAPOT ====================
  var appState = {
    view: 'dashboard',
    studyTopicId: 1,
    studyShowAllPrint: false,
    revealedBlue: {},

    // Kvíz gyakorlás
    quizFilterTopic: 'all', // 'all' | 'official' | '1'..'13'
    quizFilterType: 'all',  // 'all' | 'mc' | 'match' | 'order' | 'diagram'
    quizOnlyWrong: false,
    quizList: [],
    quizIndex: 0,
    quizWork: null, // { selected, matchMap, rightOpts, orderList, submitted, isCorrect }

    // Próbavizsga
    examPhase: 'setup', // 'setup' | 'running' | 'results'
    examMode: 'official',
    examTitle: '',
    examQuestions: [],
    examAnswers: {}, // { [qId]: { selected, matchMap, rightOpts, orderList } }
    examIndex: 0,
    examRemainingSec: 0,
    examDurationSec: 0,
    examTimerId: null,
    examLastReport: null,

    // Tanulókártyák
    fcTopic: 'all',
    fcCategory: 'all',
    fcQueue: [],
    fcFlipped: false,

    // AutoCAD
    acadTab: 'official', // 'official' | 'pitfalls' | 'commands' | 'variations' | 'dxf'
    acadCmdQuery: '',
    acadCmdQueryFromSearch: false,
    acadCmdCat: 'all',

    // Gyorspuska
    refTab: 'all', // 'all' | 'formulas' | 'acronyms' | 'codes' | 'standards' | 'docs' | 'wscad'
    refQuery: '',
    refQueryFromSearch: false
  };

  var VIEW_TITLES = {
    dashboard: 'Irányítópult és Haladás',
    study: 'Tananyag és Kidolgozott Témakörök (1–13)',
    quiz: 'Gyakorló Kvíz és Kérdésbank',
    exam: 'Próbavizsga Szimulátor („Segédeszköz nélkül”)',
    flashcards: 'Tanulókártyák (Aktív felidézés)',
    autocad: 'AutoCAD Gyakorlati Vizsgafelkészítő',
    reference: 'Gyorspuska — Referencia táblázatok'
  };

  // ==================== DOM ELEMEK ====================
  var elMain = document.getElementById('appMain');
  var elTitle = document.getElementById('pageTitle');
  var elSidebar = document.getElementById('sidebar');
  var elBackdrop = document.getElementById('sidebarBackdrop');
  var elNavQuizCount = document.getElementById('navQuizCount');
  var elSearchModal = document.getElementById('searchModal');
  var elSearchInput = document.getElementById('globalSearchInput');
  var elSearchResults = document.getElementById('globalSearchResults');
  var elBackupModal = document.getElementById('backupModal');
  var elBackupText = document.getElementById('backupTextarea');
  var elBackupStatus = document.getElementById('backupStatus');

  // ==================== TÉMA ====================
  function applyTheme() {
    var theme = STORE.getState().theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀' : '☾';
    document.getElementById('themeLabel').textContent = theme === 'dark' ? 'Világos' : 'Sötét';
  }

  // ==================== NAVIGÁCIÓ ====================
  function closeMobileSidebar() {
    elSidebar.classList.remove('open');
    elBackdrop.classList.remove('open');
  }

  function stopExamTimer() {
    if (appState.examTimerId) {
      clearInterval(appState.examTimerId);
      appState.examTimerId = null;
    }
  }

  function setView(viewName, opts) {
    opts = opts || {};
    if (appState.view === 'exam' && appState.examPhase === 'running' && (viewName !== 'exam' || opts.startMode)) {
      if (!window.confirm('Folyamatban lévő próbavizsgád van! Ha most elnavigálsz, az eddigi válaszaid elvesznek és az időmérő leáll. Biztosan kilépsz a vizsgából?')) {
        return false;
      }
      stopExamTimer();
      appState.examPhase = 'setup';
    }
    appState.view = viewName;
    elTitle.textContent = VIEW_TITLES[viewName] || '';

    var navBtns = document.querySelectorAll('#mainNav .nav-item');
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].classList.toggle('active', navBtns[i].getAttribute('data-view') === viewName);
    }
    closeMobileSidebar();

    if (viewName === 'study' && opts.topicId) {
      appState.studyTopicId = opts.topicId;
      appState.studyShowAllPrint = false;
    }
    if (viewName === 'quiz') {
      if (opts.topic !== undefined) appState.quizFilterTopic = String(opts.topic);
      if (opts.type !== undefined) appState.quizFilterType = String(opts.type);
      if (opts.onlyWrong !== undefined) appState.quizOnlyWrong = Boolean(opts.onlyWrong);
      if (opts.questionId) {
        appState.quizFilterTopic = 'all';
        appState.quizFilterType = 'all';
        appState.quizOnlyWrong = false;
      }
      rebuildQuizList(opts.questionId || null);
    }
    if (viewName === 'exam' && opts.startMode) {
      startExam(opts.startMode);
      return true;
    }
    if (viewName === 'flashcards') {
      rebuildFlashcardQueue();
    }
    if (viewName === 'autocad') {
      if (opts.tab) appState.acadTab = opts.tab;
      if (opts.query !== undefined) {
        appState.acadCmdQuery = opts.query;
        appState.acadCmdQueryFromSearch = Boolean(opts.fromSearch);
        appState.acadCmdCat = 'all';
      } else if (appState.acadCmdQueryFromSearch) {
        appState.acadCmdQuery = '';
        appState.acadCmdQueryFromSearch = false;
      }
    }
    if (viewName === 'reference') {
      if (opts.tab) appState.refTab = opts.tab;
      if (opts.query !== undefined) {
        appState.refQuery = opts.query;
        appState.refQueryFromSearch = Boolean(opts.fromSearch);
      } else if (appState.refQueryFromSearch) {
        appState.refQuery = '';
        appState.refQueryFromSearch = false;
      }
    }

    render();
    window.scrollTo(0, 0);
    return true;
  }

  // ==================== FŐ RENDER ====================
  function render() {
    if (appState.view === 'dashboard') renderDashboard();
    else if (appState.view === 'study') renderStudy();
    else if (appState.view === 'quiz') renderQuiz();
    else if (appState.view === 'exam') renderExam();
    else if (appState.view === 'flashcards') renderFlashcards();
    else if (appState.view === 'autocad') renderAutocad();
    else if (appState.view === 'reference') renderReference();
  }

  // =========================================================================
  // 1. IRÁNYÍTÓPULT (DASHBOARD)
  // =========================================================================
  function renderDashboard() {
    var st = STORE.getState();
    var readCount = Object.keys(st.readTopics).length;
    var weakCount = Object.keys(st.weakTopics).length;
    var acc = STORE.getOverallAccuracy();
    var wrongIds = STORE.getWrongQuestionIds();
    var acadProg = countAutocadSteps();

    var html = '';
    html += '<div class="grid-4">';
    html += '<div class="kpi-card"><div class="kpi-label">Elolvasott témakörök</div><div class="kpi-value">' + readCount + ' / ' + DATA.topics.length + '</div><div class="progress-track"><div class="progress-fill green" style="width:' + Math.round((readCount / DATA.topics.length) * 100) + '%"></div></div><div class="kpi-sub" style="margin-top:6px;">Gyengének jelölt: ' + weakCount + '</div></div>';
    html += '<div class="kpi-card"><div class="kpi-label">Kvíz pontosság</div><div class="kpi-value">' + (acc.percent !== null ? acc.percent + '%' : '—') + '</div><div class="kpi-sub">' + acc.correct + ' helyes / ' + acc.attempts + ' próbálkozás</div></div>';
    html += '<div class="kpi-card"><div class="kpi-label">Elrontott kérdések</div><div class="kpi-value" style="color:' + (wrongIds.length ? 'var(--red)' : 'var(--green)') + ';">' + wrongIds.length + '</div><div class="kpi-sub">Ismétlésre váró tételek</div></div>';
    html += '<div class="kpi-card"><div class="kpi-label">AutoCAD munkamenet</div><div class="kpi-value">' + acadProg.percent + '%</div><div class="progress-track"><div class="progress-fill" style="width:' + acadProg.percent + '%"></div></div><div class="kpi-sub" style="margin-top:6px;">' + acadProg.done + ' / ' + acadProg.total + ' lépés kész</div></div>';
    html += '</div>';

    // Gyorsindító kártyák
    html += '<h2 class="section-heading">Gyorsindítás</h2>';
    html += '<div class="grid-4">';
    html += '<button class="quick-card" data-quick="official"><span class="badge badge-blue">Hivatalos 10 kérdés</span><div class="quick-card-title">Hivatalos mintateszt</div><div class="quick-card-desc">A szgterv_vizsgaminta.pdf pontos 10 kérdése, 15 perces időmérővel.</div></button>';
    html += '<button class="quick-card" data-quick="random-exam"><span class="badge badge-green">15 / 20 kérdés</span><div class="quick-card-title">Véletlen próbavizsga</div><div class="quick-card-desc">Mind a 13 témakörből kiegyensúlyozott, segédeszköz nélküli szimulátor.</div></button>';
    html += '<button class="quick-card" data-quick="wrong"><span class="badge ' + (wrongIds.length ? 'badge-red' : 'badge-muted') + '">' + wrongIds.length + ' kérdés</span><div class="quick-card-title">Elrontott kérdések ismétlése</div><div class="quick-card-desc">Csak a korábban hibásan megválaszolt tételek célzott gyakorlása.</div></button>';
    html += '<button class="quick-card" data-quick="autocad"><span class="badge badge-amber">2. oldal gyakorlat</span><div class="quick-card-title">AutoCAD gyakorlat</div><div class="quick-card-desc">Pipálható vizsgalépések, blokkok, buktatók és 3 gyakorló variáció.</div></button>';
    html += '</div>';

    // 13 témakör áttekintő rács
    html += '<div class="section-heading"><span>Mind a 13 hivatalos vizsgatémakör</span><span class="muted-hint">Összesen ' + DATA.questions.length + ' kérdés · ' + DATA.flashcards.length + ' tanulókártya</span></div>';
    html += '<div class="topic-grid">';
    for (var i = 0; i < DATA.topics.length; i++) {
      var t = DATA.topics[i];
      var isRead = Boolean(st.readTopics[String(t.id)]);
      var isWeak = Boolean(st.weakTopics[String(t.id)]);
      var tAcc = STORE.getTopicAccuracy(t.id, DATA.questions);
      var cls = 'topic-mini-card' + (isWeak ? ' is-weak' : (isRead ? ' is-read' : ''));
      html += '<div class="' + cls + '">';
      html += '<div class="topic-mini-head">';
      html += '<div class="topic-mini-title" data-open-topic="' + t.id + '">' + t.id + '. ' + esc(t.shortTitle) + '</div>';
      html += '<span class="badge ' + (tAcc.percent === null ? 'badge-muted' : (tAcc.percent >= 75 ? 'badge-green' : (tAcc.percent >= 50 ? 'badge-amber' : 'badge-red'))) + '">' + (tAcc.percent !== null ? tAcc.percent + '%' : 'Nincs kvíz') + '</span>';
      html += '</div>';
      html += '<div class="muted-hint" style="margin:0;font-size:0.82rem;">' + esc(t.summary) + '</div>';
      html += '<div class="topic-mini-actions">';
      html += '<button class="btn btn-sm btn-primary" data-open-topic="' + t.id + '">Tananyag</button>';
      html += '<button class="btn btn-sm btn-secondary" data-quiz-topic="' + t.id + '">Kvíz</button>';
      html += '<button class="btn btn-sm ' + (isRead ? 'btn-success' : 'btn-secondary') + '" data-toggle-read="' + t.id + '" title="Elolvasottnak jelölés">' + (isRead ? '✓ Kész' : 'Elolvasva') + '</button>';
      html += '<button class="btn btn-sm ' + (isWeak ? 'btn-amber' : 'btn-secondary') + '" data-toggle-weak="' + t.id + '" title="Gyenge témakör megjelölése">' + (isWeak ? '★ Gyenge' : '☆ Gyenge') + '</button>';
      if (t.blueQuestions.length > 0) {
        html += '<span class="badge badge-blue" title="Kék kifejtős szóbeli mintakérdések száma">' + t.blueQuestions.length + ' kék kérdés</span>';
      }
      html += '</div></div>';
    }
    html += '</div>';

    // Korábbi próbavizsgák
    if (st.examHistory.length > 0) {
      html += '<h2 class="section-heading">Legutóbbi próbavizsgák</h2>';
      html += '<div class="card table-scroll"><table class="data-table"><thead><tr><th>Dátum</th><th>Mód</th><th>Eredmény</th><th>Százalék</th><th>Időtartam</th></tr></thead><tbody>';
      for (var h = 0; h < Math.min(st.examHistory.length, 8); h++) {
        var row = st.examHistory[h];
        html += '<tr><td>' + esc(row.date) + '</td><td>' + esc(row.mode) + '</td><td><strong>' + row.score + ' / ' + row.total + '</strong></td><td><span class="badge ' + (row.percent >= 50 ? 'badge-green' : 'badge-red') + '">' + row.percent + '%</span></td><td>' + formatTime(row.durationSec) + '</td></tr>';
      }
      html += '</tbody></table></div>';
    }

    elMain.innerHTML = html;

    // Események
    elMain.querySelectorAll('[data-quick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var q = btn.getAttribute('data-quick');
        if (q === 'official') setView('exam', { startMode: 'official' });
        else if (q === 'random-exam') setView('exam');
        else if (q === 'wrong') setView('quiz', { topic: 'all', type: 'all', onlyWrong: true });
        else if (q === 'autocad') setView('autocad');
      });
    });
    elMain.querySelectorAll('[data-open-topic]').forEach(function (el) {
      el.addEventListener('click', function () {
        setView('study', { topicId: Number(el.getAttribute('data-open-topic')) });
      });
    });
    elMain.querySelectorAll('[data-quiz-topic]').forEach(function (el) {
      el.addEventListener('click', function () {
        setView('quiz', { topic: Number(el.getAttribute('data-quiz-topic')), type: 'all', onlyWrong: false });
      });
    });
    elMain.querySelectorAll('[data-toggle-read]').forEach(function (el) {
      el.addEventListener('click', function () {
        STORE.toggleTopicRead(Number(el.getAttribute('data-toggle-read')));
        renderDashboard();
      });
    });
    elMain.querySelectorAll('[data-toggle-weak]').forEach(function (el) {
      el.addEventListener('click', function () {
        STORE.toggleTopicWeak(Number(el.getAttribute('data-toggle-weak')));
        renderDashboard();
      });
    });
  }

  // =========================================================================
  // 2. TANANYAG ÉS KIDOLGOZOTT TÉMAKÖRÖK (1–13)
  // =========================================================================
  function renderSingleTopicHtml(t, st) {
    var isRead = Boolean(st.readTopics[String(t.id)]);
    var isWeak = Boolean(st.weakTopics[String(t.id)]);
    var h = '';
    h += '<article class="topic-article">';
    h += '<div class="card" style="margin-bottom:16px;">';
    h += '<h2 style="margin:0 0 8px;font-size:1.25rem;">' + esc(t.title) + '</h2>';
    h += '<p class="muted-hint">' + esc(t.summary) + '</p>';
    h += '<div class="btn-row" style="margin-bottom:8px;">';
    for (var s = 0; s < t.sources.length; s++) {
      h += '<span class="source-pill">Forrás: ' + esc(t.sources[s]) + '</span>';
    }
    h += '</div>';
    h += '<div class="btn-row no-print">';
    h += '<button class="btn btn-sm ' + (isRead ? 'btn-success' : 'btn-secondary') + '" data-study-read="' + t.id + '">' + (isRead ? '✓ Elolvasottként megjelölve' : 'Jelölés elolvasottnak') + '</button>';
    h += '<button class="btn btn-sm ' + (isWeak ? 'btn-amber' : 'btn-secondary') + '" data-study-weak="' + t.id + '">' + (isWeak ? '★ Gyenge témakör' : '☆ Megjelölés gyengének') + '</button>';
    h += '<button class="btn btn-sm btn-primary" data-study-quiz="' + t.id + '">Témakör kvíze →</button>';
    h += '<button class="btn btn-sm btn-secondary" data-study-print="1">Nyomtatás / PDF</button>';
    h += '</div></div>';

    // Sematikus inline SVG ábrák
    if (t.diagrams && t.diagrams.length > 0) {
      for (var d = 0; d < t.diagrams.length; d++) {
        var diag = DATA.diagrams[t.diagrams[d]];
        if (diag) {
          h += '<div class="diagram-card">' + diag.svg + '<div class="diagram-caption"><strong>' + esc(diag.title) + '</strong><span>Forrás: ' + esc(diag.source) + '</span></div></div>';
        }
      }
    }

    // Tananyagszekciók
    for (var i = 0; i < t.sections.length; i++) {
      var sec = t.sections[i];
      h += '<section class="study-section">';
      h += '<div class="study-section-head"><h3>' + esc(sec.heading) + '</h3><span class="source-pill">Forrás: ' + esc(sec.source) + '</span></div>';
      h += '<div class="study-body">' + sec.html + '</div>';
      if (sec.tip) {
        h += '<div class="tip-box"><strong>Vizsgatipp / Gyakori buktató:</strong> ' + esc(sec.tip) + '</div>';
      }
      h += '</section>';
    }

    // Kék kifejtős / szóbeli kérdések (Önellenőrző mód)
    h += '<h3 class="section-heading">Hivatalos kék kifejtős / szóbeli mintakérdések (kerdessor.pdf)</h3>';
    if (t.blueQuestions.length === 0) {
      h += '<div class="card"><p class="muted-hint" style="margin:0;">A hivatalos <code>kerdessor.pdf</code> ehhez a témakörhöz <strong>nem jelöl ki külön kék színű kifejtős kérdést</strong> — ebből a témakörből elsősorban tesztkérdések várhatók.</p></div>';
    } else {
      for (var b = 0; b < t.blueQuestions.length; b++) {
        var bq = t.blueQuestions[b];
        var isRev = Boolean(appState.revealedBlue[bq.id]);
        h += '<div class="blue-q-card">';
        h += '<div class="q-meta"><span class="badge badge-blue">Kék szóbeli / kifejtős kérdés</span><span class="source-pill">' + esc(bq.source) + '</span></div>';
        h += '<div class="blue-q-prompt">„' + esc(bq.question) + '”</div>';
        h += '<div class="checklist-box"><div style="font-weight:700;font-size:0.84rem;margin-bottom:6px;">Önellenőrző kulcspont-checklist (pipáld ki, amit fejből el tudtál mondani!):</div>';
        for (var c = 0; c < bq.checklist.length; c++) {
          var ckKey = bq.id + '_' + c;
          var checked = Boolean(st.blueChecks[ckKey]);
          h += '<label class="check-item' + (checked ? ' checked' : '') + '"><input type="checkbox" data-blue-check="' + esc(ckKey) + '"' + (checked ? ' checked' : '') + '><span>' + esc(bq.checklist[c]) + '</span></label>';
        }
        h += '</div>';
        h += '<button class="btn btn-sm ' + (isRev ? 'btn-secondary' : 'btn-primary') + ' no-print" data-toggle-blue="' + esc(bq.id) + '">' + (isRev ? 'Mintaválasz elrejtése' : 'Mintaválasz felfedése') + '</button>';
        h += '<div class="model-answer' + (isRev ? '' : ' hidden') + '"><div style="font-weight:700;margin-bottom:8px;">Kidolgozott mintaválasz:</div>' + bq.modelAnswerHtml + '</div>';
        h += '</div>';
      }
    }
    h += '</article>';
    return h;
  }

  function renderStudy() {
    var st = STORE.getState();
    var html = '<div class="topic-pills no-print">';
    for (var i = 0; i < DATA.topics.length; i++) {
      var t = DATA.topics[i];
      var isAct = !appState.studyShowAllPrint && appState.studyTopicId === t.id;
      var isRead = Boolean(st.readTopics[String(t.id)]);
      var isWeak = Boolean(st.weakTopics[String(t.id)]);
      html += '<button class="topic-pill' + (isAct ? ' active' : '') + '" data-sel-topic="' + t.id + '">';
      if (isWeak) html += '<span class="pill-dot weak" title="Gyenge"></span>';
      else if (isRead) html += '<span class="pill-dot read" title="Elolvasva"></span>';
      html += t.id + '. ' + esc(t.shortTitle) + '</button>';
    }
    html += '<button class="topic-pill' + (appState.studyShowAllPrint ? ' active' : '') + '" data-sel-all-print="1">🖨 Mind a 13 (jegyzet nézet)</button>';
    html += '</div>';

    if (appState.studyShowAllPrint) {
      html += '<div class="card no-print" style="margin-bottom:16px;"><div class="btn-row space-between" style="margin:0;"><span><strong>Teljes tanulójegyzet nézet (1–13. témakör)</strong> — nyomtatáskor minden mintaválasz is megjelenik.</span><button class="btn btn-primary btn-sm" data-study-print="1">Teljes jegyzet nyomtatása</button></div></div>';
      for (var k = 0; k < DATA.topics.length; k++) {
        html += renderSingleTopicHtml(DATA.topics[k], st);
      }
    } else {
      var cur = topicById(appState.studyTopicId) || DATA.topics[0];
      html += renderSingleTopicHtml(cur, st);
      // Előző / Következő témakör gombok
      html += '<div class="btn-row space-between no-print" style="margin-top:20px;">';
      html += '<button class="btn btn-secondary" id="btnPrevTopic"' + (cur.id <= 1 ? ' disabled' : '') + '>← ' + (cur.id > 1 ? (cur.id - 1) + '. témakör' : 'Eleje') + '</button>';
      html += '<button class="btn btn-primary" id="btnNextTopic"' + (cur.id >= DATA.topics.length ? ' disabled' : '') + '>' + (cur.id < DATA.topics.length ? (cur.id + 1) + '. témakör →' : 'Vége') + '</button>';
      html += '</div>';
    }

    elMain.innerHTML = html;

    elMain.querySelectorAll('[data-sel-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        appState.studyShowAllPrint = false;
        appState.studyTopicId = Number(btn.getAttribute('data-sel-topic'));
        renderStudy();
        window.scrollTo(0, 0);
      });
    });
    var btnAll = elMain.querySelector('[data-sel-all-print]');
    if (btnAll) {
      btnAll.addEventListener('click', function () {
        appState.studyShowAllPrint = !appState.studyShowAllPrint;
        renderStudy();
      });
    }
    elMain.querySelectorAll('[data-study-read]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        STORE.toggleTopicRead(Number(btn.getAttribute('data-study-read')));
        renderStudy();
      });
    });
    elMain.querySelectorAll('[data-study-weak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        STORE.toggleTopicWeak(Number(btn.getAttribute('data-study-weak')));
        renderStudy();
      });
    });
    elMain.querySelectorAll('[data-study-quiz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setView('quiz', { topic: Number(btn.getAttribute('data-study-quiz')), type: 'all', onlyWrong: false });
      });
    });
    elMain.querySelectorAll('[data-study-print]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.print();
      });
    });
    elMain.querySelectorAll('[data-toggle-blue]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-toggle-blue');
        appState.revealedBlue[id] = !appState.revealedBlue[id];
        renderStudy();
      });
    });
    elMain.querySelectorAll('[data-blue-check]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        STORE.toggleBlueCheck(inp.getAttribute('data-blue-check'));
        inp.closest('.check-item').classList.toggle('checked', inp.checked);
      });
    });
    var prevBtn = document.getElementById('btnPrevTopic');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (appState.studyTopicId > 1) {
          appState.studyTopicId -= 1;
          renderStudy();
          window.scrollTo(0, 0);
        }
      });
    }
    var nextBtn = document.getElementById('btnNextTopic');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (appState.studyTopicId < DATA.topics.length) {
          appState.studyTopicId += 1;
          renderStudy();
          window.scrollTo(0, 0);
        }
      });
    }
  }

  // =========================================================================
  // KÖZÖS KÉRDÉSKÉSZÍTŐ ÉS KIÉRTÉKELŐ (4 FELADATTÍPUS)
  // =========================================================================
  function createWorkState(q) {
    if (q.type === 'mc' || q.type === 'diagram') {
      return { selected: null, submitted: false, isCorrect: false };
    }
    if (q.type === 'match') {
      var rights = [];
      for (var i = 0; i < q.pairs.length; i++) rights.push(q.pairs[i].right);
      return { matchMap: {}, rightOpts: shuffleNonIdentity(rights), submitted: false, isCorrect: false };
    }
    if (q.type === 'order') {
      return { orderList: shuffleNonIdentity(q.items), touched: false, submitted: false, isCorrect: false };
    }
    return { submitted: false, isCorrect: false };
  }

  function isWorkComplete(q, work) {
    if (!work) return false;
    if (q.type === 'mc' || q.type === 'diagram') {
      return work.selected !== null && work.selected !== undefined;
    }
    if (q.type === 'match') {
      for (var i = 0; i < q.pairs.length; i++) {
        if (!work.matchMap[i]) return false;
      }
      return true;
    }
    if (q.type === 'order') {
      return Array.isArray(work.orderList) && work.orderList.length === q.items.length && Boolean(work.touched);
    }
    return false;
  }

  function evaluateWork(q, work) {
    if (!work) return false;
    if (q.type === 'mc' || q.type === 'diagram') {
      return work.selected === q.answer;
    }
    if (q.type === 'match') {
      for (var i = 0; i < q.pairs.length; i++) {
        if (work.matchMap[i] !== q.pairs[i].right) return false;
      }
      return true;
    }
    if (q.type === 'order') {
      if (!work.orderList || work.orderList.length !== q.items.length) return false;
      for (var j = 0; j < q.items.length; j++) {
        if (work.orderList[j] !== q.items[j]) return false;
      }
      return true;
    }
    return false;
  }

  function renderQuestionBodyHtml(q, work, showResult) {
    var html = '';
    if (q.type === 'diagram' && q.diagramId && DATA.diagrams[q.diagramId]) {
      html += '<div style="margin:0 0 14px;">' + DATA.diagrams[q.diagramId].svg + '</div>';
    }

    if (q.type === 'mc' || q.type === 'diagram') {
      var letters = ['a)', 'b)', 'c)', 'd)', 'e)'];
      html += '<div class="options-list">';
      for (var i = 0; i < q.options.length; i++) {
        var cls = 'option-btn';
        if (showResult) {
          if (i === q.answer) cls += ' correct';
          else if (work.selected === i && i !== q.answer) cls += ' wrong';
        } else if (work.selected === i) {
          cls += ' selected';
        }
        html += '<button class="' + cls + '" data-opt-idx="' + i + '"' + (showResult ? ' disabled' : '') + '><span class="opt-letter">' + letters[i] + '</span><span>' + esc(q.options[i]) + '</span></button>';
      }
      html += '</div>';
    } else if (q.type === 'match') {
      html += '<div class="match-list">';
      for (var m = 0; m < q.pairs.length; m++) {
        var chosen = work.matchMap[m] || '';
        var rowCls = 'match-row';
        if (showResult) {
          rowCls += (chosen === q.pairs[m].right ? ' correct' : ' wrong');
        }
        html += '<div class="' + rowCls + '">';
        html += '<div><strong>' + (m + 1) + '.</strong> ' + esc(q.pairs[m].left) + '</div>';
        html += '<div><select data-match-idx="' + m + '" style="width:100%;"' + (showResult ? ' disabled' : '') + '>';
        html += '<option value="">— Válassz párt —</option>';
        for (var r = 0; r < work.rightOpts.length; r++) {
          var val = work.rightOpts[r];
          html += '<option value="' + esc(val) + '"' + (chosen === val ? ' selected' : '') + '>' + esc(val) + '</option>';
        }
        html += '</select>';
        if (showResult && chosen !== q.pairs[m].right) {
          html += '<div style="font-size:0.8rem;color:var(--green);font-weight:700;margin-top:4px;">Helyes: ' + esc(q.pairs[m].right) + '</div>';
        }
        html += '</div></div>';
      }
      html += '</div>';
    } else if (q.type === 'order') {
      if (!showResult && !work.touched) {
        html += '<p class="muted-hint" style="margin:0 0 8px;font-size:0.84rem;">Használd a ▲ / ▼ gombokat a helyes sorrend beállításához!</p>';
      }
      html += '<div class="order-list">';
      for (var o = 0; o < work.orderList.length; o++) {
        var itemText = work.orderList[o];
        var oCls = 'order-row';
        if (showResult) {
          oCls += (itemText === q.items[o] ? ' correct' : ' wrong');
        }
        html += '<div class="' + oCls + '">';
        html += '<span class="order-num">' + (o + 1) + '</span>';
        html += '<span class="order-label">' + esc(itemText) + '</span>';
        if (!showResult) {
          html += '<div class="order-controls">';
          html += '<button class="btn btn-sm btn-secondary" data-order-up="' + o + '" aria-label="Feljebb"' + (o === 0 ? ' disabled' : '') + '>▲</button>';
          html += '<button class="btn btn-sm btn-secondary" data-order-down="' + o + '" aria-label="Lejjebb"' + (o === work.orderList.length - 1 ? ' disabled' : '') + '>▼</button>';
          html += '</div>';
        }
        html += '</div>';
      }
      html += '</div>';
      if (showResult && !evaluateWork(q, work)) {
        html += '<div style="margin-top:8px;font-size:0.86rem;color:var(--green);font-weight:700;">Helyes sorrend: ' + q.items.map(function (it, idx) { return (idx + 1) + '. ' + esc(it); }).join(' → ') + '</div>';
      }
    }
    return html;
  }

  function bindQuestionControls(container, q, work, onUpdate) {
    container.querySelectorAll('[data-opt-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        work.selected = Number(btn.getAttribute('data-opt-idx'));
        onUpdate();
      });
    });
    container.querySelectorAll('[data-match-idx]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        work.matchMap[Number(sel.getAttribute('data-match-idx'))] = sel.value;
        onUpdate();
      });
    });
    container.querySelectorAll('[data-order-up]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-order-up'));
        if (idx > 0) {
          var tmp = work.orderList[idx - 1];
          work.orderList[idx - 1] = work.orderList[idx];
          work.orderList[idx] = tmp;
          work.touched = true;
          onUpdate();
        }
      });
    });
    container.querySelectorAll('[data-order-down]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-order-down'));
        if (idx < work.orderList.length - 1) {
          var tmp = work.orderList[idx + 1];
          work.orderList[idx + 1] = work.orderList[idx];
          work.orderList[idx] = tmp;
          work.touched = true;
          onUpdate();
        }
      });
    });
  }

  // =========================================================================
  // 3. GYAKORLÓ KVÍZ ÉS KÉRDÉSBANK
  // =========================================================================
  function rebuildQuizList(jumpToId) {
    var wrongSet = {};
    var wrongIds = STORE.getWrongQuestionIds();
    for (var w = 0; w < wrongIds.length; w++) wrongSet[wrongIds[w]] = true;

    var filtered = [];
    for (var i = 0; i < DATA.questions.length; i++) {
      var q = DATA.questions[i];
      if (appState.quizFilterTopic === 'official') {
        if (!q.isOfficial) continue;
      } else if (appState.quizFilterTopic !== 'all') {
        if (q.topicId !== Number(appState.quizFilterTopic)) continue;
      }
      if (appState.quizFilterType !== 'all' && q.type !== appState.quizFilterType) continue;
      if (appState.quizOnlyWrong && !wrongSet[q.id]) continue;
      filtered.push(q);
    }

    if (appState.quizFilterTopic === 'official') {
      filtered.sort(function (a, b) { return (a.officialNum || 0) - (b.officialNum || 0); });
    }

    appState.quizList = filtered;
    appState.quizIndex = 0;
    if (jumpToId) {
      for (var k = 0; k < filtered.length; k++) {
        if (filtered[k].id === jumpToId) {
          appState.quizIndex = k;
          break;
        }
      }
    }
    appState.quizWork = filtered.length > 0 ? createWorkState(filtered[appState.quizIndex]) : null;
  }

  function renderQuiz() {
    var wrongCount = STORE.getWrongQuestionIds().length;
    var html = '';

    // Szűrősáv
    html += '<div class="filter-bar">';
    html += '<select id="selQuizTopic" aria-label="Témakör szűrés">';
    html += '<option value="all"' + (appState.quizFilterTopic === 'all' ? ' selected' : '') + '>Összes témakör (' + DATA.questions.length + ' kérdés)</option>';
    html += '<option value="official"' + (appState.quizFilterTopic === 'official' ? ' selected' : '') + '>★ Hivatalos mintavizsga (10 kérdés)</option>';
    for (var i = 0; i < DATA.topics.length; i++) {
      var t = DATA.topics[i];
      html += '<option value="' + t.id + '"' + (appState.quizFilterTopic === String(t.id) ? ' selected' : '') + '>' + t.id + '. ' + esc(t.shortTitle) + '</option>';
    }
    html += '</select>';

    html += '<select id="selQuizType" aria-label="Feladattípus szűrés">';
    html += '<option value="all"' + (appState.quizFilterType === 'all' ? ' selected' : '') + '>Minden feladattípus</option>';
    html += '<option value="mc"' + (appState.quizFilterType === 'mc' ? ' selected' : '') + '>Feleletválasztós</option>';
    html += '<option value="match"' + (appState.quizFilterType === 'match' ? ' selected' : '') + '>Párosítós</option>';
    html += '<option value="order"' + (appState.quizFilterType === 'order' ? ' selected' : '') + '>Sorbarendezős</option>';
    html += '<option value="diagram"' + (appState.quizFilterType === 'diagram' ? ' selected' : '') + '>Ábrafelismerős</option>';
    html += '</select>';

    html += '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.88rem;font-weight:600;cursor:pointer;"><input type="checkbox" id="chkOnlyWrong"' + (appState.quizOnlyWrong ? ' checked' : '') + '> Csak elrontottak (' + wrongCount + ')</label>';
    html += '<button class="btn btn-sm btn-secondary" id="btnShuffleQuiz" style="margin-left:auto;">Keverés</button>';
    html += '</div>';

    if (appState.quizList.length === 0) {
      html += '<div class="card"><h3 class="card-title">Nincs a szűrőnek megfelelő kérdés</h3><p class="muted-hint">' + (appState.quizOnlyWrong ? 'Jelenleg nincs korábban elrontott kérdés ebben a kategóriában — szép munka!' : 'Próbálj tágabb témakör- vagy típusszűrőt választani.') + '</p><button class="btn btn-primary btn-sm" id="btnResetQuizFilter">Szűrők alaphelyzetbe</button></div>';
      elMain.innerHTML = html;
      bindQuizFilterEvents();
      var resetBtn = document.getElementById('btnResetQuizFilter');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          appState.quizFilterTopic = 'all';
          appState.quizFilterType = 'all';
          appState.quizOnlyWrong = false;
          rebuildQuizList();
          renderQuiz();
        });
      }
      return;
    }

    var q = appState.quizList[appState.quizIndex];
    var work = appState.quizWork;
    var topicObj = topicById(q.topicId);
    var stat = STORE.getState().quizStats[q.id];

    html += '<div class="q-card">';
    html += '<div class="q-meta">';
    html += '<span class="badge badge-muted">' + (appState.quizIndex + 1) + ' / ' + appState.quizList.length + '</span>';
    if (q.isOfficial) {
      html += '<span class="badge badge-amber">★ Hivatalos mintavizsga · ' + q.officialNum + '. kérdés</span>';
    }
    html += '<span class="badge badge-blue">' + esc(typeLabel(q.type)) + '</span>';
    if (topicObj) {
      html += '<span class="badge badge-muted">' + topicObj.id + '. ' + esc(topicObj.shortTitle) + '</span>';
    }
    if (stat && stat.attempts > 0) {
      html += '<span class="badge ' + (stat.lastCorrect ? 'badge-green' : 'badge-red') + '">' + (stat.lastCorrect ? 'Utoljára helyes' : 'Utoljára hibás') + ' (' + stat.correct + '/' + stat.attempts + ')</span>';
    }
    html += '</div>';

    html += '<div class="q-text">' + esc(q.question) + '</div>';
    html += '<div id="quizBodyWrap">' + renderQuestionBodyHtml(q, work, work.submitted) + '</div>';

    html += '<div class="btn-row space-between" style="margin-top:16px;">';
    html += '<button class="btn btn-secondary" id="btnQuizPrev"' + (appState.quizIndex <= 0 ? ' disabled' : '') + '>← Előző</button>';
    html += '<div style="display:flex;gap:8px;">';
    if (!work.submitted) {
      html += '<button class="btn btn-primary" id="btnQuizCheck"' + (isWorkComplete(q, work) ? '' : ' disabled') + '>Ellenőrzés</button>';
    } else {
      html += '<button class="btn btn-secondary" id="btnQuizRetry">Újrapróbálás</button>';
    }
    html += '<button class="btn btn-primary" id="btnQuizNext"' + (appState.quizIndex >= appState.quizList.length - 1 ? ' disabled' : '') + '>Következő →</button>';
    html += '</div></div>';

    if (work.submitted) {
      html += '<div class="feedback-box ' + (work.isCorrect ? 'ok' : 'fail') + '">';
      html += '<div class="feedback-title">' + (work.isCorrect ? '✓ Helyes válasz!' : '✕ Hibás válasz — nézd meg a magyarázatot!') + '</div>';
      html += '<p style="margin:6px 0;">' + esc(q.explanation) + '</p>';
      html += '<div class="source-pill">Forrás: ' + esc(q.source) + '</div>';
      html += '</div>';
    }
    html += '</div>';

    elMain.innerHTML = html;
    bindQuizFilterEvents();

    if (!work.submitted) {
      bindQuestionControls(document.getElementById('quizBodyWrap'), q, work, function () {
        renderQuiz();
      });
    }

    var btnCheck = document.getElementById('btnQuizCheck');
    if (btnCheck) {
      btnCheck.addEventListener('click', function () {
        work.submitted = true;
        work.isCorrect = evaluateWork(q, work);
        STORE.recordAnswer(q.id, work.isCorrect);
        renderQuiz();
      });
    }
    var btnRetry = document.getElementById('btnQuizRetry');
    if (btnRetry) {
      btnRetry.addEventListener('click', function () {
        appState.quizWork = createWorkState(q);
        renderQuiz();
      });
    }
    var btnPrev = document.getElementById('btnQuizPrev');
    if (btnPrev) {
      btnPrev.addEventListener('click', function () {
        if (appState.quizIndex > 0) {
          appState.quizIndex -= 1;
          appState.quizWork = createWorkState(appState.quizList[appState.quizIndex]);
          renderQuiz();
        }
      });
    }
    var btnNext = document.getElementById('btnQuizNext');
    if (btnNext) {
      btnNext.addEventListener('click', function () {
        if (appState.quizIndex < appState.quizList.length - 1) {
          appState.quizIndex += 1;
          appState.quizWork = createWorkState(appState.quizList[appState.quizIndex]);
          renderQuiz();
        }
      });
    }
  }

  function bindQuizFilterEvents() {
    var selT = document.getElementById('selQuizTopic');
    var selTy = document.getElementById('selQuizType');
    var chkW = document.getElementById('chkOnlyWrong');
    var btnSh = document.getElementById('btnShuffleQuiz');
    if (selT) selT.addEventListener('change', function () {
      appState.quizFilterTopic = selT.value;
      rebuildQuizList();
      renderQuiz();
    });
    if (selTy) selTy.addEventListener('change', function () {
      appState.quizFilterType = selTy.value;
      rebuildQuizList();
      renderQuiz();
    });
    if (chkW) chkW.addEventListener('change', function () {
      appState.quizOnlyWrong = chkW.checked;
      rebuildQuizList();
      renderQuiz();
    });
    if (btnSh) btnSh.addEventListener('click', function () {
      appState.quizList = shuffle(appState.quizList);
      appState.quizIndex = 0;
      appState.quizWork = appState.quizList.length ? createWorkState(appState.quizList[0]) : null;
      renderQuiz();
    });
  }

  // =========================================================================
  // 4. PRÓBAVIZSGA SZIMULÁTOR („SEGÉDESZKÖZ NÉLKÜL” MÓD)
  // =========================================================================
  function pickBalancedQuestions(count) {
    var byTopic = {};
    for (var i = 0; i < DATA.questions.length; i++) {
      var q = DATA.questions[i];
      if (!byTopic[q.topicId]) byTopic[q.topicId] = [];
      byTopic[q.topicId].push(q);
    }
    var topicIds = shuffle(DATA.topics.map(function (t) { return t.id; }));
    var chosen = [];
    var used = {};

    // Első kör: 1 kérdés minden témakörből (törekedve match/order/diagram típusok bevonására is)
    var wantedSpecial = ['match', 'order', 'diagram'];
    var specialIdx = 0;
    for (var t = 0; t < topicIds.length && chosen.length < count; t++) {
      var pool = shuffle(byTopic[topicIds[t]] || []);
      var picked = null;
      if (specialIdx < wantedSpecial.length) {
        for (var p = 0; p < pool.length; p++) {
          if (pool[p].type === wantedSpecial[specialIdx] && !used[pool[p].id]) {
            picked = pool[p];
            specialIdx += 1;
            break;
          }
        }
      }
      if (!picked && pool.length > 0) {
        picked = pool[0];
      }
      if (picked && !used[picked.id]) {
        chosen.push(picked);
        used[picked.id] = true;
      }
    }

    // Második kör: maradék helyek feltöltése vegyesen
    var remaining = shuffle(DATA.questions.filter(function (q) { return !used[q.id]; }));
    for (var r = 0; r < remaining.length && chosen.length < count; r++) {
      chosen.push(remaining[r]);
      used[remaining[r].id] = true;
    }

    return shuffle(chosen);
  }

  function startExam(mode) {
    stopExamTimer();
    var list = [];
    var sec = 900;
    var title = '';
    if (mode === 'official') {
      list = DATA.questions.filter(function (q) { return q.isOfficial; })
        .sort(function (a, b) { return a.officialNum - b.officialNum; });
      sec = 15 * 60;
      title = 'Hivatalos 10 kérdéses mintateszt';
    } else if (mode === 'mixed15') {
      list = pickBalancedQuestions(15);
      sec = 22 * 60;
      title = 'Vegyes próbavizsga (15 kérdés)';
    } else {
      list = pickBalancedQuestions(20);
      sec = 30 * 60;
      title = 'Vegyes próbavizsga (20 kérdés)';
    }

    appState.view = 'exam';
    elTitle.textContent = VIEW_TITLES.exam;
    document.querySelectorAll('#mainNav .nav-item').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-view') === 'exam');
    });

    appState.examPhase = 'running';
    appState.examMode = mode;
    appState.examTitle = title;
    appState.examQuestions = list;
    appState.examAnswers = {};
    for (var i = 0; i < list.length; i++) {
      appState.examAnswers[list[i].id] = createWorkState(list[i]);
    }
    appState.examIndex = 0;
    appState.examDurationSec = sec;
    appState.examRemainingSec = sec;
    appState.examLastReport = null;

    appState.examTimerId = setInterval(function () {
      if (appState.examPhase !== 'running') {
        stopExamTimer();
        return;
      }
      appState.examRemainingSec -= 1;
      var elTimer = document.getElementById('examTimerPill');
      if (elTimer) {
        elTimer.textContent = '⏱ ' + formatTime(appState.examRemainingSec);
        elTimer.className = 'timer-pill' + (appState.examRemainingSec <= 60 ? ' danger' : (appState.examRemainingSec <= 180 ? ' warn' : ''));
      }
      if (appState.examRemainingSec <= 0) {
        submitExam(true);
      }
    }, 1000);

    renderExam();
    window.scrollTo(0, 0);
  }

  function submitExam(autoTimeout) {
    if (appState.examPhase !== 'running') return;
    stopExamTimer();
    appState.examPhase = 'results';

    var total = appState.examQuestions.length;
    var score = 0;
    var topicMap = {};
    var details = [];

    for (var i = 0; i < total; i++) {
      var q = appState.examQuestions[i];
      var work = appState.examAnswers[q.id];
      var ok = evaluateWork(q, work);
      if (ok) score += 1;
      STORE.recordAnswer(q.id, ok);

      if (!topicMap[q.topicId]) topicMap[q.topicId] = { topicId: q.topicId, correct: 0, total: 0 };
      topicMap[q.topicId].total += 1;
      if (ok) topicMap[q.topicId].correct += 1;

      details.push({ q: q, work: work, ok: ok });
    }

    var percent = total > 0 ? Math.round((score / total) * 100) : 0;
    var elapsed = Math.max(1, appState.examDurationSec - Math.max(0, appState.examRemainingSec));
    var now = new Date();
    var dateStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0') + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

    STORE.addExamResult({
      date: dateStr,
      mode: appState.examTitle,
      score: score,
      total: total,
      percent: percent,
      durationSec: elapsed
    });

    appState.examLastReport = {
      autoTimeout: Boolean(autoTimeout),
      title: appState.examTitle,
      score: score,
      total: total,
      percent: percent,
      elapsed: elapsed,
      topicBreakdown: Object.keys(topicMap).map(function (k) { return topicMap[k]; }).sort(function (a, b) { return a.topicId - b.topicId; }),
      details: details
    };

    renderExam();
    window.scrollTo(0, 0);
  }

  function renderExam() {
    if (appState.examPhase === 'setup') {
      var html = '<div class="card" style="margin-bottom:16px;"><h2 class="card-title">Segédeszköz nem használható! — Próbavizsga Szimulátor</h2><p class="muted-hint">Válassz vizsgamódot! Beadásig nem kapsz visszajelzést, az időmérő visszaszámlál, a végén pedig részletes pontszámot, témakörönkénti bontást és teljes megoldókulcsot kapsz. A hibásan megválaszolt kérdések automatikusan bekerülnek az <em>Elrontott kérdések</em> listájába.</p></div>';
      html += '<div class="grid-3">';
      html += '<div class="card"><span class="badge badge-amber">Hivatalos minta</span><h3 style="margin:10px 0 6px;">Hivatalos 10 kérdéses mintateszt</h3><p class="muted-hint">A <code>szgterv_vizsgaminta.pdf</code> 1. oldalának mind a 10 eredeti feladata (feleletválasztós, párosítós, sorbarendezős, ábrafelismerős).</p><p><strong>Időkeret:</strong> 15 perc · <strong>Kérdések:</strong> 10 db</p><button class="btn btn-primary" data-start-exam="official" style="width:100%;">Mintateszt indítása</button></div>';
      html += '<div class="card"><span class="badge badge-blue">Kiegyensúlyozott</span><h3 style="margin:10px 0 6px;">Vegyes próbavizsga — 15 kérdés</h3><p class="muted-hint">Mind a 13 témakörből rétegzetten sorsolt 15 kérdés, mind a 4 vizsgafeladat-típussal.</p><p><strong>Időkeret:</strong> 22 perc · <strong>Kérdések:</strong> 15 db</p><button class="btn btn-primary" data-start-exam="mixed15" style="width:100%;">15 kérdéses vizsga indítása</button></div>';
      html += '<div class="card"><span class="badge badge-green">Teljes főpróba</span><h3 style="margin:10px 0 6px;">Vegyes próbavizsga — 20 kérdés</h3><p class="muted-hint">Átfogó vizsgaszimuláció mind a 13 témakörből a biztos vizsgaeredményhez.</p><p><strong>Időkeret:</strong> 30 perc · <strong>Kérdések:</strong> 20 db</p><button class="btn btn-primary" data-start-exam="mixed20" style="width:100%;">20 kérdéses vizsga indítása</button></div>';
      html += '</div>';

      elMain.innerHTML = html;
      elMain.querySelectorAll('[data-start-exam]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          startExam(btn.getAttribute('data-start-exam'));
        });
      });
      return;
    }

    if (appState.examPhase === 'running') {
      var q = appState.examQuestions[appState.examIndex];
      var work = appState.examAnswers[q.id];
      var answeredCount = 0;
      for (var i = 0; i < appState.examQuestions.length; i++) {
        if (isWorkComplete(appState.examQuestions[i], appState.examAnswers[appState.examQuestions[i].id])) {
          answeredCount += 1;
        }
      }

      var h = '';
      h += '<div class="exam-header-bar">';
      h += '<div><strong>' + esc(appState.examTitle) + '</strong><div class="muted-hint" style="margin:0;">Megválaszolva: ' + answeredCount + ' / ' + appState.examQuestions.length + ' · Segédeszköz nem használható!</div></div>';
      h += '<div style="display:flex;gap:10px;align-items:center;">';
      h += '<div id="examTimerPill" class="timer-pill' + (appState.examRemainingSec <= 60 ? ' danger' : (appState.examRemainingSec <= 180 ? ' warn' : '')) + '">⏱ ' + formatTime(appState.examRemainingSec) + '</div>';
      h += '<button class="btn btn-danger btn-sm" id="btnExamAbort">Kilépés</button>';
      h += '<button class="btn btn-success btn-sm" id="btnExamSubmit">Vizsga beadása</button>';
      h += '</div></div>';

      // Paletta
      h += '<div class="exam-palette">';
      for (var p = 0; p < appState.examQuestions.length; p++) {
        var pq = appState.examQuestions[p];
        var pCls = 'palette-btn' + (p === appState.examIndex ? ' current' : (isWorkComplete(pq, appState.examAnswers[pq.id]) ? ' answered' : ''));
        h += '<button class="' + pCls + '" data-exam-jump="' + p + '">' + (p + 1) + '</button>';
      }
      h += '</div>';

      // Aktuális kérdés
      h += '<div class="q-card">';
      h += '<div class="q-meta"><span class="badge badge-muted">' + (appState.examIndex + 1) + '. kérdés / ' + appState.examQuestions.length + '</span><span class="badge badge-blue">' + esc(typeLabel(q.type)) + '</span></div>';
      h += '<div class="q-text">' + esc(q.question) + '</div>';
      h += '<div id="examBodyWrap">' + renderQuestionBodyHtml(q, work, false) + '</div>';
      h += '<div class="btn-row space-between" style="margin-top:16px;">';
      h += '<button class="btn btn-secondary" id="btnExamPrev"' + (appState.examIndex <= 0 ? ' disabled' : '') + '>← Előző</button>';
      if (appState.examIndex < appState.examQuestions.length - 1) {
        h += '<button class="btn btn-primary" id="btnExamNext">Következő →</button>';
      } else {
        h += '<button class="btn btn-success" id="btnExamSubmitBottom">Vizsga beadása és kiértékelés</button>';
      }
      h += '</div></div>';

      elMain.innerHTML = h;

      bindQuestionControls(document.getElementById('examBodyWrap'), q, work, function () {
        renderExam();
      });
      elMain.querySelectorAll('[data-exam-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          appState.examIndex = Number(btn.getAttribute('data-exam-jump'));
          renderExam();
        });
      });
      var prevB = document.getElementById('btnExamPrev');
      if (prevB) prevB.addEventListener('click', function () {
        if (appState.examIndex > 0) { appState.examIndex -= 1; renderExam(); }
      });
      var nextB = document.getElementById('btnExamNext');
      if (nextB) nextB.addEventListener('click', function () {
        if (appState.examIndex < appState.examQuestions.length - 1) { appState.examIndex += 1; renderExam(); }
      });
      var abortB = document.getElementById('btnExamAbort');
      if (abortB) abortB.addEventListener('click', function () {
        if (!window.confirm('Biztosan kilépsz a folyamatban lévő próbavizsgából? Az eddigi válaszaid elvesznek.')) {
          return;
        }
        stopExamTimer();
        appState.examPhase = 'setup';
        renderExam();
      });
      function handleSubmitClick() {
        var unanswered = appState.examQuestions.length - answeredCount;
        if (unanswered > 0 && !window.confirm(unanswered + ' kérdés még megválaszolatlan (vagy hiányos). Biztosan beadod a próbavizsgát?')) {
          return;
        }
        submitExam(false);
      }
      var subTop = document.getElementById('btnExamSubmit');
      if (subTop) subTop.addEventListener('click', handleSubmitClick);
      var subBot = document.getElementById('btnExamSubmitBottom');
      if (subBot) subBot.addEventListener('click', handleSubmitClick);
      return;
    }

    // Eredmények nézet
    var rep = appState.examLastReport;
    var rHtml = '';
    rHtml += '<div class="card" style="margin-bottom:16px;">';
    rHtml += '<div class="q-meta"><span class="badge ' + (rep.percent >= 50 ? 'badge-green' : 'badge-red') + '">' + (rep.percent >= 50 ? 'Megfelelt (≥ 50%)' : 'Gyakorlás szükséges (< 50%)') + '</span>' + (rep.autoTimeout ? '<span class="badge badge-amber">Az idő lejárt — automatikus beadás</span>' : '') + '</div>';
    rHtml += '<h2 style="margin:6px 0;">' + esc(rep.title) + ' — ' + rep.score + ' / ' + rep.total + ' pont (' + rep.percent + '%)</h2>';
    rHtml += '<p class="muted-hint">Eltelt idő: ' + formatTime(rep.elapsed) + '</p>';
    rHtml += '<div class="progress-track" style="height:12px;"><div class="progress-fill ' + (rep.percent >= 50 ? 'green' : '') + '" style="width:' + rep.percent + '%"></div></div>';
    rHtml += '<div class="btn-row"><button class="btn btn-primary" id="btnExamNew">Új próbavizsga</button><button class="btn btn-secondary" id="btnExamGoWrong">Elrontott kérdések gyakorlása</button></div>';
    rHtml += '</div>';

    // Témakörönkénti bontás
    rHtml += '<div class="card" style="margin-bottom:16px;"><h3 class="card-title">Témakörönkénti bontás</h3><div class="table-scroll"><table class="data-table"><thead><tr><th>Témakör</th><th>Találat</th><th>Százalék</th></tr></thead><tbody>';
    for (var tb = 0; tb < rep.topicBreakdown.length; tb++) {
      var bItem = rep.topicBreakdown[tb];
      var tobj = topicById(bItem.topicId);
      var pct = Math.round((bItem.correct / bItem.total) * 100);
      rHtml += '<tr><td>' + bItem.topicId + '. ' + esc(tobj ? tobj.shortTitle : '') + '</td><td><strong>' + bItem.correct + ' / ' + bItem.total + '</strong></td><td><span class="badge ' + (pct >= 75 ? 'badge-green' : (pct >= 50 ? 'badge-amber' : 'badge-red')) + '">' + pct + '%</span></td></tr>';
    }
    rHtml += '</tbody></table></div></div>';

    // Részletes kiértékelés
    rHtml += '<h3 class="section-heading">Részletes válasz-összehasonlítás és magyarázatok</h3>';
    for (var d = 0; d < rep.details.length; d++) {
      var det = rep.details[d];
      rHtml += '<div class="q-card" style="margin-bottom:14px;">';
      rHtml += '<div class="q-meta"><span class="badge ' + (det.ok ? 'badge-green' : 'badge-red') + '">' + (d + 1) + '. ' + (det.ok ? '✓ Helyes' : '✕ Hibás') + '</span><span class="badge badge-blue">' + esc(typeLabel(det.q.type)) + '</span><span class="source-pill">' + esc(det.q.source) + '</span></div>';
      rHtml += '<div class="q-text">' + esc(det.q.question) + '</div>';
      rHtml += renderQuestionBodyHtml(det.q, det.work, true);
      rHtml += '<div class="feedback-box ' + (det.ok ? 'ok' : 'fail') + '" style="margin-top:12px;"><strong>Magyarázat:</strong> ' + esc(det.q.explanation) + '</div>';
      rHtml += '</div>';
    }

    elMain.innerHTML = rHtml;
    document.getElementById('btnExamNew').addEventListener('click', function () {
      appState.examPhase = 'setup';
      renderExam();
    });
    document.getElementById('btnExamGoWrong').addEventListener('click', function () {
      setView('quiz', { topic: 'all', type: 'all', onlyWrong: true });
    });
  }

  // =========================================================================
  // 5. TANULÓKÁRTYÁK (FLASHCARDS — AKTÍV FELIDÉZÉS)
  // =========================================================================
  function rebuildFlashcardQueue() {
    var st = STORE.getState().flashcards;
    var list = [];
    for (var i = 0; i < DATA.flashcards.length; i++) {
      var c = DATA.flashcards[i];
      if (appState.fcTopic !== 'all' && c.topicId !== Number(appState.fcTopic)) continue;
      if (appState.fcCategory !== 'all' && c.category !== appState.fcCategory) continue;
      list.push(c);
    }
    // Súlyozott rendezés: gyengébb (1) → új (0) → bizonytalan (2) → tudom (3)
    var weightOrder = { 1: 0, 0: 1, 2: 2, 3: 3 };
    list = shuffle(list).sort(function (a, b) {
      var la = (st[a.id] && st[a.id].level) || 0;
      var lb = (st[b.id] && st[b.id].level) || 0;
      return weightOrder[la] - weightOrder[lb];
    });
    appState.fcQueue = list;
    appState.fcFlipped = false;
  }

  function rateCurrentFlashcard(rating) {
    if (appState.fcQueue.length === 0) return;
    var card = appState.fcQueue.shift();
    STORE.rateFlashcard(card.id, rating);

    // Sűrűbben hozza vissza a gyengébben tudott kártyákat!
    if (rating === 1) {
      var pos1 = Math.min(2, appState.fcQueue.length);
      appState.fcQueue.splice(pos1, 0, card);
    } else if (rating === 2) {
      var pos2 = Math.min(5, appState.fcQueue.length);
      appState.fcQueue.splice(pos2, 0, card);
    } else {
      appState.fcQueue.push(card);
    }
    appState.fcFlipped = false;
    renderFlashcards();
  }

  function renderFlashcards() {
    var st = STORE.getState().flashcards;
    var cats = {};
    for (var i = 0; i < DATA.flashcards.length; i++) cats[DATA.flashcards[i].category] = true;
    var catList = Object.keys(cats);

    var counts = { known: 0, unsure: 0, weak: 0, fresh: 0 };
    for (var j = 0; j < appState.fcQueue.length; j++) {
      var lv = (st[appState.fcQueue[j].id] && st[appState.fcQueue[j].id].level) || 0;
      if (lv === 3) counts.known += 1;
      else if (lv === 2) counts.unsure += 1;
      else if (lv === 1) counts.weak += 1;
      else counts.fresh += 1;
    }

    var html = '<div class="filter-bar">';
    html += '<select id="selFcTopic" aria-label="Témakör"><option value="all"' + (appState.fcTopic === 'all' ? ' selected' : '') + '>Összes témakör</option>';
    for (var t = 0; t < DATA.topics.length; t++) {
      html += '<option value="' + DATA.topics[t].id + '"' + (appState.fcTopic === String(DATA.topics[t].id) ? ' selected' : '') + '>' + DATA.topics[t].id + '. ' + esc(DATA.topics[t].shortTitle) + '</option>';
    }
    html += '</select>';

    html += '<select id="selFcCat" aria-label="Kategória"><option value="all"' + (appState.fcCategory === 'all' ? ' selected' : '') + '>Összes kategória</option>';
    for (var c = 0; c < catList.length; c++) {
      html += '<option value="' + esc(catList[c]) + '"' + (appState.fcCategory === catList[c] ? ' selected' : '') + '>' + esc(catList[c]) + '</option>';
    }
    html += '</select>';

    html += '<div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">';
    html += '<span class="badge badge-green">Tudom: ' + counts.known + '</span>';
    html += '<span class="badge badge-amber">Bizonytalan: ' + counts.unsure + '</span>';
    html += '<span class="badge badge-red">Gyakorlandó: ' + counts.weak + '</span>';
    html += '<span class="badge badge-muted">Új: ' + counts.fresh + '</span>';
    html += '</div></div>';

    if (appState.fcQueue.length === 0) {
      html += '<div class="card"><h3 class="card-title">Nincs kártya ebben a szűrésben</h3><button class="btn btn-primary btn-sm" id="btnFcReset">Összes kártya mutatása</button></div>';
      elMain.innerHTML = html;
      bindFcFilterEvents();
      var rBtn = document.getElementById('btnFcReset');
      if (rBtn) rBtn.addEventListener('click', function () {
        appState.fcTopic = 'all';
        appState.fcCategory = 'all';
        rebuildFlashcardQueue();
        renderFlashcards();
      });
      return;
    }

    var card = appState.fcQueue[0];
    var cardSt = st[card.id];
    var lvBadge = !cardSt ? '<span class="badge badge-muted">Új kártya</span>'
      : (cardSt.level === 3 ? '<span class="badge badge-green">Tudom</span>'
      : (cardSt.level === 2 ? '<span class="badge badge-amber">Bizonytalan</span>' : '<span class="badge badge-red">Nem tudtam</span>'));

    html += '<div class="fc-stage">';
    html += '<div class="fc-card' + (appState.fcFlipped ? ' flipped' : '') + '" id="fcCardBox" tabindex="0" role="button" aria-label="Kártya megfordítása">';
    html += '<div class="q-meta"><span class="badge badge-blue">' + esc(card.category) + '</span><span class="badge badge-muted">' + card.topicId + '. témakör</span>' + lvBadge + '<span class="badge badge-muted" style="margin-left:auto;">' + (appState.fcFlipped ? 'VÁLASZ (Hátlap)' : 'KÉRDÉS (Előlap)') + '</span></div>';
    html += '<div class="fc-body">' + esc(appState.fcFlipped ? card.back : card.front) + '</div>';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;color:var(--fg-muted);"><span>' + (appState.fcFlipped ? 'Forrás: ' + esc(card.source) : 'Kattints a kártyára vagy nyomj Space-t a megfordításhoz!') + '</span><span>Pakliban: ' + appState.fcQueue.length + ' db</span></div>';
    html += '</div>';

    if (!appState.fcFlipped) {
      html += '<div class="btn-row" style="justify-content:center;margin-top:16px;"><button class="btn btn-primary" id="btnFcFlip">Megfordítás (Space)</button></div>';
    } else {
      html += '<div class="fc-rating-row">';
      html += '<button class="btn btn-danger" id="btnRate1">[1] Nem tudtam (hamarosan vissza)</button>';
      html += '<button class="btn btn-amber" id="btnRate2">[2] Bizonytalan (közepes)</button>';
      html += '<button class="btn btn-success" id="btnRate3">[3] Tudom (pakli végére)</button>';
      html += '</div>';
    }
    html += '<div class="kbd-hint">Billentyűparancsok: <kbd>Space</kbd> megfordítás · <kbd>1</kbd> Nem tudtam · <kbd>2</kbd> Bizonytalan · <kbd>3</kbd> Tudom</div>';
    html += '</div>';

    elMain.innerHTML = html;
    bindFcFilterEvents();

    var cardBox = document.getElementById('fcCardBox');
    if (cardBox) {
      cardBox.addEventListener('click', function () {
        appState.fcFlipped = !appState.fcFlipped;
        renderFlashcards();
      });
      cardBox.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          appState.fcFlipped = !appState.fcFlipped;
          renderFlashcards();
        }
      });
    }
    var flipBtn = document.getElementById('btnFcFlip');
    if (flipBtn) flipBtn.addEventListener('click', function () {
      appState.fcFlipped = true;
      renderFlashcards();
    });
    var r1 = document.getElementById('btnRate1');
    var r2 = document.getElementById('btnRate2');
    var r3 = document.getElementById('btnRate3');
    if (r1) r1.addEventListener('click', function () { rateCurrentFlashcard(1); });
    if (r2) r2.addEventListener('click', function () { rateCurrentFlashcard(2); });
    if (r3) r3.addEventListener('click', function () { rateCurrentFlashcard(3); });
  }

  function bindFcFilterEvents() {
    var sT = document.getElementById('selFcTopic');
    var sC = document.getElementById('selFcCat');
    if (sT) sT.addEventListener('change', function () {
      appState.fcTopic = sT.value;
      rebuildFlashcardQueue();
      renderFlashcards();
    });
    if (sC) sC.addEventListener('change', function () {
      appState.fcCategory = sC.value;
      rebuildFlashcardQueue();
      renderFlashcards();
    });
  }

  // =========================================================================
  // 6. AUTOCAD GYAKORLATI VIZSGAFELKÉSZÍTŐ MODUL
  // =========================================================================
  function renderAutocadCommandsHtml(AC) {
    var qLower = appState.acadCmdQuery.toLowerCase().trim();
    var html = '<div class="card table-scroll"><table class="data-table ref-table-4"><thead><tr><th>Parancs</th><th>Kategória</th><th>Használat és tippek</th><th>Forrás</th></tr></thead><tbody>';
    var shown = 0;
    for (var c = 0; c < AC.commands.length; c++) {
      var row = AC.commands[c];
      if (appState.acadCmdCat !== 'all' && row.category !== appState.acadCmdCat) continue;
      if (qLower && (row.cmd + ' ' + row.category + ' ' + row.desc + ' ' + (row.source || '')).toLowerCase().indexOf(qLower) === -1) continue;
      shown += 1;
      html += '<tr><td><span class="cmd-tag">' + esc(row.cmd) + '</span></td><td>' + esc(row.category) + '</td><td>' + esc(row.desc) + '</td><td><span class="source-pill">' + esc(row.source) + '</span></td></tr>';
    }
    if (shown === 0) {
      html += '<tr><td colspan="4" class="muted-hint">Nincs találat a keresési feltételre. <button class="btn btn-sm btn-secondary" id="btnAcadEmptyClear" type="button" style="margin-left:8px;">Szűrő törlése</button></td></tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  function renderAutocad() {
    var AC = DATA.autocad;
    var st = STORE.getState().autocadChecks;
    var prog = countAutocadSteps();

    var html = '<div class="tabs-bar no-print">';
    var tabs = [
      { id: 'official', label: 'Hivatalos vizsgafeladat (' + prog.done + '/' + prog.total + ')' },
      { id: 'pitfalls', label: 'Vizsgabuktatók & Profi tippek' },
      { id: 'commands', label: 'Parancs-puska (' + AC.commands.length + ')' },
      { id: 'variations', label: 'Gyakorló variációk (' + AC.variations.length + ')' },
      { id: 'dxf', label: 'DXF & AutoCAD ↔ WS-CAD' }
    ];
    for (var i = 0; i < tabs.length; i++) {
      html += '<button class="tab-btn' + (appState.acadTab === tabs[i].id ? ' active' : '') + '" data-acad-tab="' + tabs[i].id + '">' + esc(tabs[i].label) + '</button>';
    }
    html += '</div>';

    if (appState.acadTab === 'official') {
      var task = AC.officialTask;
      html += '<div class="card" style="margin-bottom:16px;">';
      html += '<h2 class="card-title">' + esc(task.title) + '</h2>';
      html += '<p class="muted-hint">' + esc(task.subtitle) + '</p>';
      html += '<div style="margin:10px 0;"><div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:4px;"><span>Haladás a vizsgafeladattal</span><span>' + prog.done + ' / ' + prog.total + ' lépés (' + prog.percent + '%)</span></div><div class="progress-track"><div class="progress-fill green" style="width:' + prog.percent + '%"></div></div></div>';
      html += '<span class="source-pill">Forrás: ' + esc(task.source) + '</span>';
      html += '</div>';

      // SVG vázlat
      var diag = DATA.diagrams[task.diagramId];
      if (diag) {
        html += '<div class="diagram-card">' + diag.svg + '<div class="diagram-caption"><strong>' + esc(diag.title) + '</strong><span>Forrás: ' + esc(diag.source) + '</span></div></div>';
      }

      // Fóliakiosztás táblázat
      html += '<div class="card" style="margin-bottom:16px;"><h3 class="card-title">Kötelező fóliák (Layerek) specifikációja</h3><div class="table-scroll"><table class="data-table"><thead><tr><th>Fólia neve</th><th>Szín</th><th>Vonaltípus</th><th>Mi kerül rá?</th></tr></thead><tbody>';
      for (var l = 0; l < task.layersSpec.length; l++) {
        var ly = task.layersSpec[l];
        html += '<tr><td><code>' + esc(ly.name) + '</code></td><td>' + esc(ly.color) + '</td><td>' + esc(ly.linetype) + '</td><td>' + esc(ly.role) + '</td></tr>';
      }
      html += '</tbody></table></div></div>';

      // Pipálható fázisok és lépések
      for (var p = 0; p < task.phases.length; p++) {
        var ph = task.phases[p];
        html += '<div class="card" style="margin-bottom:14px;"><h3 class="card-title">' + esc(ph.title) + '</h3>';
        for (var s = 0; s < ph.steps.length; s++) {
          var step = ph.steps[s];
          var isDone = Boolean(st[step.id]);
          html += '<label class="check-item' + (isDone ? ' checked' : '') + '"><input type="checkbox" data-acad-check="' + esc(step.id) + '"' + (isDone ? ' checked' : '') + '><div><span>' + esc(step.text) + '</span><div class="cmd-tags">' + step.commands.map(function (c) { return '<span class="cmd-tag">' + esc(c) + '</span>'; }).join('') + '</div></div></label>';
        }
        html += '</div>';
      }
    } else if (appState.acadTab === 'pitfalls') {
      for (var pf = 0; pf < AC.pitfalls.length; pf++) {
        var item = AC.pitfalls[pf];
        html += '<div class="pitfall-card">';
        html += '<div class="q-meta"><span class="badge badge-red">' + esc(item.severity) + '</span><span class="source-pill">' + esc(item.source) + '</span></div>';
        html += '<h3 style="margin:4px 0 8px;font-size:1.02rem;">' + esc(item.title) + '</h3>';
        html += '<p style="margin:0;">' + esc(item.content) + '</p>';
        html += '</div>';
      }
    } else if (appState.acadTab === 'commands') {
      var cats = {};
      for (var cm = 0; cm < AC.commands.length; cm++) cats[AC.commands[cm].category] = true;

      html += '<div class="filter-bar no-print">';
      html += '<input type="text" id="inpAcadCmd" placeholder="Parancs vagy funkció keresése (pl. ATTDEF, HATCH, OSNAP, TRIM)…" value="' + esc(appState.acadCmdQuery) + '" style="flex:1;min-width:220px;">';
      html += '<button class="btn btn-sm btn-secondary' + (appState.acadCmdQuery ? '' : ' hidden') + '" id="btnAcadCmdClear" type="button">✕ Törlés</button>';
      html += '<select id="selAcadCat"><option value="all">Összes kategória</option>';
      Object.keys(cats).forEach(function (k) {
        html += '<option value="' + esc(k) + '"' + (appState.acadCmdCat === k ? ' selected' : '') + '>' + esc(k) + '</option>';
      });
      html += '</select></div>';
      html += '<div id="acadCmdResults">' + renderAutocadCommandsHtml(AC) + '</div>';
    } else if (appState.acadTab === 'variations') {
      for (var v = 0; v < AC.variations.length; v++) {
        var vr = AC.variations[v];
        html += '<div class="card" style="margin-bottom:16px;">';
        html += '<div class="q-meta"><span class="badge badge-blue">' + esc(vr.difficulty) + '</span></div>';
        html += '<h3 class="card-title">' + esc(vr.title) + '</h3>';
        html += '<p>' + esc(vr.description) + '</p>';
        html += '<div class="grid-2" style="margin:10px 0;">';
        html += '<div class="checklist-box" style="margin:0;"><strong>Előírt fóliák:</strong><ul style="margin:6px 0 0;padding-left:18px;font-size:0.88rem;">' + vr.layers.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
        html += '<div class="checklist-box" style="margin:0;"><strong>Attribútumos blokkok (0 + ByLayer):</strong><div class="cmd-tags" style="margin-top:8px;">' + vr.blocks.map(function (b) { return '<span class="cmd-tag">' + esc(b) + '</span>'; }).join('') + '</div></div>';
        html += '</div>';
        html += '<div class="checklist-box"><strong>Önellenőrző lista:</strong>';
        for (var vc = 0; vc < vr.checklist.length; vc++) {
          var vItem = vr.checklist[vc];
          var vDone = Boolean(st[vItem.id]);
          html += '<label class="check-item' + (vDone ? ' checked' : '') + '"><input type="checkbox" data-acad-check="' + esc(vItem.id) + '"' + (vDone ? ' checked' : '') + '><span>' + esc(vItem.text) + '</span></label>';
        }
        html += '</div></div>';
      }
    } else if (appState.acadTab === 'dxf') {
      var dx = AC.dxfSummary;
      html += '<div class="card"><h2 class="card-title">' + esc(dx.title) + '</h2><span class="source-pill">Forrás: ' + esc(dx.source) + '</span><ul style="margin-top:14px;">';
      for (var dp = 0; dp < dx.points.length; dp++) {
        html += '<li style="margin-bottom:10px;">' + dx.points[dp] + '</li>';
      }
      html += '</ul><div class="btn-row"><button class="btn btn-primary btn-sm" id="btnGoTopic13">Tovább a 13. témakör teljes DXF anyagához →</button></div></div>';
    }

    elMain.innerHTML = html;

    elMain.querySelectorAll('[data-acad-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        appState.acadTab = btn.getAttribute('data-acad-tab');
        if (appState.acadCmdQueryFromSearch) {
          appState.acadCmdQuery = '';
          appState.acadCmdQueryFromSearch = false;
        }
        renderAutocad();
      });
    });
    elMain.querySelectorAll('[data-acad-check]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        STORE.toggleAutocadCheck(inp.getAttribute('data-acad-check'));
        renderAutocad();
      });
    });
    var inpCmd = document.getElementById('inpAcadCmd');
    var btnAcadClear = document.getElementById('btnAcadCmdClear');
    var acadResBox = document.getElementById('acadCmdResults');
    function clearAcadFilter() {
      appState.acadCmdQuery = '';
      appState.acadCmdQueryFromSearch = false;
      appState.acadCmdCat = 'all';
      if (inpCmd) inpCmd.value = '';
      if (selCat) selCat.value = 'all';
      if (btnAcadClear) btnAcadClear.classList.add('hidden');
      if (acadResBox) acadResBox.innerHTML = renderAutocadCommandsHtml(AC);
    }
    if (inpCmd) {
      inpCmd.addEventListener('input', function () {
        appState.acadCmdQuery = inpCmd.value;
        appState.acadCmdQueryFromSearch = false;
        if (btnAcadClear) btnAcadClear.classList.toggle('hidden', !appState.acadCmdQuery);
        if (acadResBox) acadResBox.innerHTML = renderAutocadCommandsHtml(AC);
      });
    }
    if (btnAcadClear) {
      btnAcadClear.addEventListener('click', clearAcadFilter);
    }
    if (acadResBox) {
      acadResBox.addEventListener('click', function (e) {
        if (e.target && e.target.id === 'btnAcadEmptyClear') clearAcadFilter();
      });
    }
    var selCat = document.getElementById('selAcadCat');
    if (selCat) {
      selCat.addEventListener('change', function () {
        appState.acadCmdCat = selCat.value;
        if (acadResBox) acadResBox.innerHTML = renderAutocadCommandsHtml(AC);
      });
    }
    var go13 = document.getElementById('btnGoTopic13');
    if (go13) {
      go13.addEventListener('click', function () {
        setView('study', { topicId: 13 });
      });
    }
  }

  // =========================================================================
  // 7. GYORSPUSKA (REFERENCIA TÁBLÁZATOK)
  // =========================================================================
  function renderReferenceResultsHtml(R) {
    var q = appState.refQuery.toLowerCase().trim();
    var tab = appState.refTab;
    var html = '';
    var totalMatches = 0;

    // 1. Képletek
    if (tab === 'all' || tab === 'formulas') {
      var fRows = R.formulas.filter(function (f) {
        return !q || (f.name + ' ' + stripHtml(f.html) + ' ' + f.desc + ' ' + f.source).toLowerCase().indexOf(q) !== -1;
      });
      if (fRows.length > 0) {
        totalMatches += fRows.length;
        html += '<div class="card" style="margin-bottom:16px;"><h2 class="card-title">Összes vizsgaképlet</h2>';
        for (var fi = 0; fi < fRows.length; fi++) {
          var fm = fRows[fi];
          html += '<div class="formula-box"><span class="formula-label">' + fm.topicId + '. témakör · ' + esc(fm.name) + ' <span style="font-weight:400;text-transform:none;">(' + esc(fm.source) + ')</span></span><div class="math">' + fm.html + '</div><div class="muted-hint" style="margin:4px 0 0;font-size:0.83rem;">' + esc(fm.desc) + '</div></div>';
        }
        html += '</div>';
      }
    }

    // 2. Rövidítések
    if (tab === 'all' || tab === 'acronyms') {
      var aRows = R.acronyms.filter(function (a) {
        return !q || (a.abbr + ' ' + a.full + ' ' + a.hu + ' ' + a.source).toLowerCase().indexOf(q) !== -1;
      });
      if (aRows.length > 0) {
        totalMatches += aRows.length;
        html += '<div class="card table-scroll" style="margin-bottom:16px;"><h2 class="card-title">Rövidítésgyűjtemény</h2><table class="data-table ref-table-4"><thead><tr><th>Rövidítés</th><th>Teljes alak</th><th>Magyar jelentés</th><th>Forrás</th></tr></thead><tbody>';
        for (var ai = 0; ai < aRows.length; ai++) {
          var ac = aRows[ai];
          html += '<tr><td><strong>' + esc(ac.abbr) + '</strong></td><td>' + esc(ac.full) + '</td><td>' + esc(ac.hu) + '</td><td><span class="source-pill">' + esc(ac.source) + '</span></td></tr>';
        }
        html += '</tbody></table></div>';
      }
    }

    // 3. MSZ EN 61346 Betűkódok
    if (tab === 'all' || tab === 'codes') {
      var cRows = R.deviceCodes.filter(function (c) {
        if (!q) return true;
        if (q.length === 1) return c.code.toLowerCase() === q;
        return (c.code + ' ' + c.name + ' ' + c.examples + ' ' + (c.source || '')).toLowerCase().indexOf(q) !== -1;
      });
      if (cRows.length > 0) {
        totalMatches += cRows.length;
        html += '<div class="card table-scroll" style="margin-bottom:16px;"><h2 class="card-title">MSZ EN 61346:2001 — Készülékjelölési betűkódok</h2><table class="data-table ref-table-codes"><thead><tr><th>Kód</th><th>Készülékfajta</th><th>Jellemző példák</th><th>Forrás</th></tr></thead><tbody>';
        for (var ci = 0; ci < cRows.length; ci++) {
          var cd = cRows[ci];
          html += '<tr><td><span class="badge badge-blue code-badge" style="font-size:0.9rem;">' + esc(cd.code) + '</span></td><td><strong>' + esc(cd.name) + '</strong></td><td>' + esc(cd.examples) + '</td><td><span class="source-pill">' + esc(cd.source || 'szgterv_Keszulekjelolesek.pdf') + '</span></td></tr>';
        }
        html += '</tbody></table></div>';
      }
    }

    // 4. Szabványok
    if (tab === 'all' || tab === 'standards') {
      var sRows = R.standards.filter(function (s) {
        return !q || (s.id + ' ' + s.area + ' ' + s.source).toLowerCase().indexOf(q) !== -1;
      });
      if (sRows.length > 0) {
        totalMatches += sRows.length;
        html += '<div class="card table-scroll" style="margin-bottom:16px;"><h2 class="card-title">Fontosabb szabványok és rendeletek</h2><table class="data-table ref-table-3"><thead><tr><th>Szabvány jele</th><th>Tárgyköre</th><th>Forrás</th></tr></thead><tbody>';
        for (var si = 0; si < sRows.length; si++) {
          var stRow = sRows[si];
          html += '<tr><td><strong>' + esc(stRow.id) + '</strong></td><td>' + esc(stRow.area) + '</td><td><span class="source-pill">' + esc(stRow.source) + '</span></td></tr>';
        }
        html += '</tbody></table></div>';
      }
    }

    // 5. Dokumentációrészek
    if (tab === 'all' || tab === 'docs') {
      var dRows = (R.docParts || []).filter(function (d) {
        return !q || (d.group + ' ' + d.item + ' ' + d.detail + ' ' + (d.source || '')).toLowerCase().indexOf(q) !== -1;
      });
      if (dRows.length > 0) {
        totalMatches += dRows.length;
        html += '<div class="card table-scroll" style="margin-bottom:16px;"><h2 class="card-title">Villamos tervdokumentáció részei (6. témakör és rendszerrajzok)</h2><table class="data-table ref-table-4"><thead><tr><th>Csoport</th><th>Dokumentációrész</th><th>Tartalom és szerep</th><th>Forrás</th></tr></thead><tbody>';
        for (var di = 0; di < dRows.length; di++) {
          var dr = dRows[di];
          html += '<tr><td><span class="badge badge-muted">' + esc(dr.group) + '</span></td><td><strong>' + esc(dr.item) + '</strong></td><td>' + esc(dr.detail) + '</td><td><span class="source-pill">' + esc(dr.source) + '</span></td></tr>';
        }
        html += '</tbody></table></div>';
      }
    }

    // 6. WS-CAD tervfajták
    if (tab === 'all' || tab === 'wscad') {
      var wRows = R.wscadPlans.filter(function (w) {
        return !q || (w.group + ' ' + w.item + ' ' + w.detail + ' ' + (w.source || '')).toLowerCase().indexOf(q) !== -1;
      });
      if (wRows.length > 0) {
        totalMatches += wRows.length;
        html += '<div class="card table-scroll" style="margin-bottom:16px;"><h2 class="card-title">WS-CAD modulok, tervfajták és automatikus dokumentációrészek</h2><table class="data-table ref-table-4"><thead><tr><th>Csoport</th><th>Tervfajta / Lista</th><th>Részletek</th><th>Forrás</th></tr></thead><tbody>';
        for (var wi = 0; wi < wRows.length; wi++) {
          var wr = wRows[wi];
          html += '<tr><td><span class="badge badge-muted">' + esc(wr.group) + '</span></td><td><strong>' + esc(wr.item) + '</strong></td><td>' + esc(wr.detail) + '</td><td><span class="source-pill">' + esc(wr.source) + '</span></td></tr>';
        }
        html += '</tbody></table></div>';
      }
    }

    if (totalMatches === 0) {
      html += '<div class="card"><p class="muted-hint" style="margin-top:0;">Nincs találat a(z) „' + esc(appState.refQuery) + '” keresésre.</p><button class="btn btn-sm btn-secondary" id="btnRefEmptyClear" type="button">Szűrő törlése</button></div>';
    }
    return html;
  }

  function renderReference() {
    var R = DATA.reference;
    var tab = appState.refTab;

    var html = '<div class="filter-bar no-print">';
    html += '<input type="text" id="inpRefQuery" placeholder="Szűrés minden táblázatban (pl. λ, 62305, CAPP, K, darabjegyzék, CE)…" value="' + esc(appState.refQuery) + '" style="flex:1;min-width:220px;">';
    html += '<button class="btn btn-sm btn-secondary' + (appState.refQuery ? '' : ' hidden') + '" id="btnRefClear" type="button">✕ Törlés</button>';
    html += '<button class="btn btn-sm btn-secondary" id="btnRefPrint" type="button">Nyomtatás</button>';
    html += '</div>';

    var tabs = [
      { id: 'all', label: 'Összes szekció' },
      { id: 'formulas', label: 'Vizsgaképletek (' + R.formulas.length + ')' },
      { id: 'acronyms', label: 'Rövidítések (' + R.acronyms.length + ')' },
      { id: 'codes', label: '61346 Betűkódok (A–Z)' },
      { id: 'standards', label: 'Szabványok (' + R.standards.length + ')' },
      { id: 'docs', label: 'Dokumentációrészek (' + (R.docParts ? R.docParts.length : 0) + ')' },
      { id: 'wscad', label: 'WS-CAD tervfajták (' + R.wscadPlans.length + ')' }
    ];
    html += '<div class="tabs-bar no-print">';
    for (var i = 0; i < tabs.length; i++) {
      html += '<button class="tab-btn' + (tab === tabs[i].id ? ' active' : '') + '" data-ref-tab="' + tabs[i].id + '">' + esc(tabs[i].label) + '</button>';
    }
    html += '</div>';
    html += '<div id="refResults">' + renderReferenceResultsHtml(R) + '</div>';

    elMain.innerHTML = html;

    var inpRef = document.getElementById('inpRefQuery');
    var btnRefClear = document.getElementById('btnRefClear');
    var resBox = document.getElementById('refResults');

    function clearRefFilter(focusInput) {
      appState.refQuery = '';
      appState.refQueryFromSearch = false;
      if (inpRef) {
        inpRef.value = '';
        if (focusInput) inpRef.focus();
      }
      if (btnRefClear) btnRefClear.classList.add('hidden');
      if (resBox) resBox.innerHTML = renderReferenceResultsHtml(R);
    }

    elMain.querySelectorAll('[data-ref-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        appState.refTab = btn.getAttribute('data-ref-tab');
        if (appState.refQueryFromSearch) {
          appState.refQuery = '';
          appState.refQueryFromSearch = false;
          if (inpRef) inpRef.value = '';
          if (btnRefClear) btnRefClear.classList.add('hidden');
        }
        elMain.querySelectorAll('[data-ref-tab]').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-ref-tab') === appState.refTab);
        });
        if (resBox) resBox.innerHTML = renderReferenceResultsHtml(R);
      });
    });
    if (inpRef) {
      inpRef.addEventListener('input', function () {
        appState.refQuery = inpRef.value;
        appState.refQueryFromSearch = false;
        if (btnRefClear) btnRefClear.classList.toggle('hidden', !appState.refQuery);
        if (resBox) resBox.innerHTML = renderReferenceResultsHtml(R);
      });
    }
    if (btnRefClear) {
      btnRefClear.addEventListener('click', function () { clearRefFilter(true); });
    }
    if (resBox) {
      resBox.addEventListener('click', function (e) {
        if (e.target && e.target.id === 'btnRefEmptyClear') clearRefFilter(true);
      });
    }
    var btnP = document.getElementById('btnRefPrint');
    if (btnP) btnP.addEventListener('click', function () { window.print(); });
  }

  // =========================================================================
  // GLOBÁLIS KERESŐ INDEX & MODAL
  // =========================================================================
  var searchIndex = [];

  function buildSearchIndex() {
    searchIndex = [];
    function pushIdx(kind, title, text, snippet, action, priority) {
      var kindL = String(kind || '').toLowerCase();
      var titleL = String(title || '').toLowerCase();
      searchIndex.push({
        idx: searchIndex.length,
        kind: kind,
        kindLower: kindL,
        title: title,
        titleLower: titleL,
        text: (kindL + ' ' + String(text || '').toLowerCase()),
        snippet: snippet,
        action: action,
        priority: priority || 20
      });
    }

    // Témakörök + szekciók + kék kérdések
    for (var i = 0; i < DATA.topics.length; i++) {
      var t = DATA.topics[i];
      pushIdx(
        'Tananyag',
        t.title,
        t.title + ' ' + t.summary + ' ' + t.sources.join(' '),
        t.summary,
        { view: 'study', topicId: t.id },
        40
      );
      for (var s = 0; s < t.sections.length; s++) {
        var sec = t.sections[s];
        var plain = stripHtml(sec.html);
        pushIdx(
          'Témakör ' + t.id,
          sec.heading,
          sec.heading + ' ' + plain + ' ' + (sec.tip || '') + ' ' + sec.source,
          plain.slice(0, 140) + '…',
          { view: 'study', topicId: t.id },
          30
        );
      }
      for (var b = 0; b < t.blueQuestions.length; b++) {
        var bq = t.blueQuestions[b];
        pushIdx(
          'Kék kérdés',
          bq.question,
          bq.question + ' ' + bq.checklist.join(' ') + ' ' + stripHtml(bq.modelAnswerHtml) + ' ' + bq.source,
          'Témakör ' + t.id + ' · ' + bq.source,
          { view: 'study', topicId: t.id },
          30
        );
      }
    }
    // Kérdésbank
    for (var q = 0; q < DATA.questions.length; q++) {
      var qObj = DATA.questions[q];
      pushIdx(
        qObj.isOfficial ? 'Hivatalos teszt' : 'Kvíz kérdés',
        qObj.question,
        qObj.question + ' ' + qObj.explanation + ' ' + qObj.source,
        qObj.explanation.slice(0, 120) + '…',
        { view: 'quiz', questionId: qObj.id },
        qObj.isOfficial ? 24 : 10
      );
    }
    // Gyorspuska: Képletek, rövidítések, 61346, szabványok, dokumentációrészek, WS-CAD
    var R = DATA.reference;
    R.formulas.forEach(function (f) {
      pushIdx(
        'Képlet',
        f.name,
        f.name + ' ' + stripHtml(f.html) + ' ' + f.desc + ' ' + (f.source || ''),
        stripHtml(f.html) + ' — ' + f.desc,
        { view: 'reference', tab: 'formulas', query: f.name, fromSearch: true },
        46
      );
    });
    R.acronyms.forEach(function (a) {
      pushIdx(
        'Rövidítés',
        a.abbr + ' — ' + a.full,
        a.abbr + ' ' + a.full + ' ' + a.hu + ' ' + (a.source || ''),
        a.hu,
        { view: 'reference', tab: 'acronyms', query: a.abbr, fromSearch: true },
        46
      );
    });
    R.deviceCodes.forEach(function (c) {
      pushIdx(
        '61346 Kód',
        c.code + ' — ' + c.name,
        c.code + ' ' + c.name + ' ' + c.examples + ' ' + (c.source || '') + ' 61346',
        c.examples,
        { view: 'reference', tab: 'codes', query: c.code, fromSearch: true },
        46
      );
    });
    R.standards.forEach(function (st) {
      pushIdx(
        'Szabvány',
        st.id,
        st.id + ' ' + st.area + ' ' + (st.source || ''),
        st.area,
        { view: 'reference', tab: 'standards', query: st.id, fromSearch: true },
        46
      );
    });
    (R.docParts || []).forEach(function (dp) {
      pushIdx(
        'Dokumentációrész',
        dp.item + ' (' + dp.group + ')',
        dp.group + ' ' + dp.item + ' ' + dp.detail + ' ' + (dp.source || '') + ' dokumentáció dokumentációrész',
        dp.detail,
        { view: 'reference', tab: 'docs', query: dp.item, fromSearch: true },
        48
      );
    });
    R.wscadPlans.forEach(function (wp) {
      pushIdx(
        'WS-CAD tervfajta',
        wp.item + ' (' + wp.group + ')',
        wp.group + ' ' + wp.item + ' ' + wp.detail + ' ' + (wp.source || '') + ' wscad ws-cad',
        wp.detail,
        { view: 'reference', tab: 'wscad', query: wp.item, fromSearch: true },
        48
      );
    });
    // AutoCAD parancsok, buktatók és DXF összefoglaló
    DATA.autocad.commands.forEach(function (cm) {
      pushIdx(
        'AutoCAD parancs',
        cm.cmd + ' (' + cm.category + ')',
        cm.cmd + ' ' + cm.category + ' ' + cm.desc + ' ' + (cm.source || '') + ' autocad',
        cm.desc,
        { view: 'autocad', tab: 'commands', query: cm.cmd, fromSearch: true },
        46
      );
    });
    DATA.autocad.pitfalls.forEach(function (pf) {
      pushIdx(
        'AutoCAD buktató',
        pf.title,
        pf.title + ' ' + pf.content + ' ' + pf.source + ' autocad',
        pf.content.slice(0, 140) + '…',
        { view: 'autocad', tab: 'pitfalls' },
        32
      );
    });
    if (DATA.autocad.dxfSummary) {
      var dxfPlain = stripHtml(DATA.autocad.dxfSummary.points.join(' '));
      pushIdx(
        'AutoCAD / DXF',
        DATA.autocad.dxfSummary.title,
        DATA.autocad.dxfSummary.title + ' ' + dxfPlain + ' ' + DATA.autocad.dxfSummary.source,
        dxfPlain.slice(0, 140) + '…',
        { view: 'autocad', tab: 'dxf' },
        42
      );
    }
  }

  function openSearchModal() {
    elSearchModal.classList.remove('hidden');
    elSearchInput.value = '';
    renderSearchResults('');
    setTimeout(function () { elSearchInput.focus(); }, 20);
  }

  function closeSearchModal() {
    elSearchModal.classList.add('hidden');
  }

  function scoreSearchItem(item, q, terms) {
    var score = item.priority;
    var tl = item.titleLower;
    if (tl === q) {
      score += 140;
    } else if (tl.indexOf(q) === 0 || (item.kind === '61346 Kód' && q.length === 1 && tl.indexOf(q + ' ') === 0)) {
      score += 90;
    } else if (tl.indexOf(q) !== -1) {
      score += 60;
    }
    if (item.kindLower.indexOf(q) !== -1) {
      score += 50;
    }
    var titleTermHits = 0;
    for (var i = 0; i < terms.length; i++) {
      if (tl.indexOf(terms[i]) !== -1) {
        titleTermHits += 1;
        score += 15;
      }
    }
    if (terms.length > 1 && titleTermHits === terms.length) {
      score += 30;
    }
    return score;
  }

  function renderSearchResults(rawQuery) {
    var q = rawQuery.toLowerCase().trim();
    if (!q) {
      elSearchResults.innerHTML = '<p class="muted-hint">Kezdj el gépelni! Kereshetsz fogalmakra (pl. <em>szemantikai</em>, <em>gördülő gömb</em>), képletekre (<em>λ</em>, <em>THD</em>), szabványokra (<em>60364</em>, <em>5457</em>), 61346 kódokra, dokumentációrészekre vagy AutoCAD parancsokra (<em>ATTDEF</em>, <em>ByLayer</em>).</p>';
      return;
    }
    var terms = q.split(/\s+/).filter(Boolean);
    var scored = [];
    for (var i = 0; i < searchIndex.length; i++) {
      var item = searchIndex[i];
      var match = true;
      for (var t = 0; t < terms.length; t++) {
        if (item.text.indexOf(terms[t]) === -1) {
          match = false;
          break;
        }
      }
      if (match) {
        scored.push({ item: item, score: scoreSearchItem(item, q, terms) });
      }
    }
    if (scored.length === 0) {
      elSearchResults.innerHTML = '<p class="muted-hint">Nincs találat a(z) „' + esc(rawQuery) + '” kifejezésre.</p>';
      return;
    }
    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.idx - b.item.idx;
    });
    var MAX_HITS = 30;
    var hits = scored.slice(0, MAX_HITS).map(function (x) { return x.item; });
    var html = '';
    if (scored.length > MAX_HITS) {
      html += '<p class="muted-hint" style="margin:0 0 8px;font-size:0.8rem;">Összesen <strong>' + scored.length + '</strong> találat — a legrelevánsabb ' + MAX_HITS + ' látható (pontosítsd a keresést a szűkítéshez).</p>';
    }
    for (var h = 0; h < hits.length; h++) {
      html += '<button class="search-hit" data-hit-idx="' + h + '"><div class="search-hit-title"><span class="badge badge-blue" style="margin-right:6px;">' + esc(hits[h].kind) + '</span>' + esc(hits[h].title) + '</div><div class="search-hit-snippet">' + esc(hits[h].snippet) + '</div></button>';
    }
    elSearchResults.innerHTML = html;
    elSearchResults.querySelectorAll('[data-hit-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var hit = hits[Number(btn.getAttribute('data-hit-idx'))];
        closeSearchModal();
        setView(hit.action.view, hit.action);
      });
    });
  }

  // =========================================================================
  // MENTÉS / IMPORT / RESET MODAL
  // =========================================================================
  function openBackupModal() {
    elBackupText.value = STORE.exportJson();
    elBackupStatus.textContent = '';
    elBackupStatus.className = 'status-msg';
    elBackupModal.classList.remove('hidden');
  }

  function closeBackupModal() {
    elBackupModal.classList.add('hidden');
  }

  function setBackupStatus(msg, isOk) {
    elBackupStatus.textContent = msg;
    elBackupStatus.className = 'status-msg ' + (isOk ? 'ok' : 'err');
  }

  // =========================================================================
  // INICIALIZÁLÁS ÉS GLOBÁLIS ESEMÉNYKEZELŐK
  // =========================================================================
  function init() {
    applyTheme();
    buildSearchIndex();
    if (elNavQuizCount) elNavQuizCount.textContent = String(DATA.questions.length);

    // Navigáció
    document.querySelectorAll('#mainNav .nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetView = btn.getAttribute('data-view');
        if (targetView === 'quiz') {
          setView('quiz', { onlyWrong: false });
        } else {
          setView(targetView);
        }
      });
    });

    // Mobil menü
    document.getElementById('btnOpenSidebar').addEventListener('click', function () {
      elSidebar.classList.add('open');
      elBackdrop.classList.add('open');
    });
    document.getElementById('btnCloseSidebar').addEventListener('click', closeMobileSidebar);
    elBackdrop.addEventListener('click', closeMobileSidebar);

    // Témaváltó
    document.getElementById('btnToggleTheme').addEventListener('click', function () {
      var next = STORE.getState().theme === 'dark' ? 'light' : 'dark';
      STORE.setTheme(next);
      applyTheme();
    });

    // Kereső modal
    document.getElementById('btnOpenSearch').addEventListener('click', openSearchModal);
    document.getElementById('btnCloseSearch').addEventListener('click', closeSearchModal);
    elSearchModal.addEventListener('click', function (e) {
      if (e.target === elSearchModal) closeSearchModal();
    });
    elSearchInput.addEventListener('input', function () {
      renderSearchResults(elSearchInput.value);
    });

    // Mentés / Import modal
    document.getElementById('btnOpenBackup').addEventListener('click', openBackupModal);
    document.getElementById('btnCloseBackup').addEventListener('click', closeBackupModal);
    elBackupModal.addEventListener('click', function (e) {
      if (e.target === elBackupModal) closeBackupModal();
    });
    document.getElementById('btnExportFile').addEventListener('click', function () {
      try {
        var blob = new Blob([STORE.exportJson()], { type: 'application/json;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'szgterv_vizsga_haladas.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        setBackupStatus('✓ JSON fájl letöltése elindítva.', true);
      } catch (e) {
        setBackupStatus('Nem sikerült a fájl letöltése — használd a vágólapra másolást!', false);
      }
    });
    document.getElementById('btnCopyJson').addEventListener('click', function () {
      elBackupText.value = STORE.exportJson();
      elBackupText.select();
      function fallbackCopy() {
        try {
          var copied = document.execCommand && document.execCommand('copy');
          if (copied) {
            setBackupStatus('✓ JSON adat a vágólapra másolva!', true);
          } else {
            setBackupStatus('Kijelölve — nyomj Ctrl+C-t a másoláshoz.', true);
          }
        } catch (e) {
          setBackupStatus('Kijelölve — nyomj Ctrl+C-t a másoláshoz.', true);
        }
      }
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          navigator.clipboard.writeText(elBackupText.value).then(function () {
            setBackupStatus('✓ JSON adat a vágólapra másolva!', true);
          }).catch(function () {
            fallbackCopy();
          });
        } catch (e) {
          fallbackCopy();
        }
      } else {
        fallbackCopy();
      }
    });
    document.getElementById('inputImportFile').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = STORE.importJson(String(reader.result || ''));
        if (res.ok) {
          applyTheme();
          elBackupText.value = STORE.exportJson();
          setBackupStatus('✓ Haladás sikeresen betöltve fájlból!', true);
          render();
        } else {
          setBackupStatus('✕ ' + res.error, false);
        }
      };
      reader.readAsText(file, 'utf-8');
      e.target.value = '';
    });
    document.getElementById('btnImportText').addEventListener('click', function () {
      var res = STORE.importJson(elBackupText.value);
      if (res.ok) {
        applyTheme();
        setBackupStatus('✓ Beillesztett JSON sikeresen betöltve!', true);
        render();
      } else {
        setBackupStatus('✕ ' + res.error, false);
      }
    });
    document.getElementById('btnResetProgress').addEventListener('click', function () {
      if (!window.confirm('Biztosan törlöd az összes elolvasási, kvíz-, vizsga-, kártya- és AutoCAD haladásodat?')) return;
      STORE.resetAll();
      elBackupText.value = STORE.exportJson();
      setBackupStatus('✓ Haladás alaphelyzetbe állítva.', true);
      render();
    });

    // Billentyűparancsok
    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      var inField = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (elSearchModal.classList.contains('hidden')) openSearchModal();
        else closeSearchModal();
        return;
      }
      if (e.key === 'Escape') {
        if (!elSearchModal.classList.contains('hidden')) closeSearchModal();
        if (!elBackupModal.classList.contains('hidden')) closeBackupModal();
        closeMobileSidebar();
        return;
      }
      if (!inField && e.key === '/' && elSearchModal.classList.contains('hidden') && elBackupModal.classList.contains('hidden')) {
        e.preventDefault();
        openSearchModal();
        return;
      }

      // Tanulókártya billentyűvezérlés
      if (!inField && appState.view === 'flashcards' && elSearchModal.classList.contains('hidden') && elBackupModal.classList.contains('hidden')) {
        if (e.code === 'Space' || e.key === ' ') {
          e.preventDefault();
          appState.fcFlipped = !appState.fcFlipped;
          renderFlashcards();
        } else if (appState.fcFlipped && e.key === '1') {
          e.preventDefault();
          rateCurrentFlashcard(1);
        } else if (appState.fcFlipped && e.key === '2') {
          e.preventDefault();
          rateCurrentFlashcard(2);
        } else if (appState.fcFlipped && e.key === '3') {
          e.preventDefault();
          rateCurrentFlashcard(3);
        }
      }
    });

    setView('dashboard');
  }

  init();
})();
