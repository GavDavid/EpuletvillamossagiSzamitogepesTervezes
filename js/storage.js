(function () {
  'use strict';

  var STORAGE_KEY = 'bme_szgterv_vizsgafelkeszito_v1';

  function defaultState() {
    return {
      version: 1,
      theme: 'light',
      readTopics: {},
      weakTopics: {},
      quizStats: {},
      examHistory: [],
      flashcards: {},
      autocadChecks: {},
      blueChecks: {}
    };
  }

  function safeCloneDefaults(raw) {
    var base = defaultState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return base;
    }
    if (raw.theme === 'dark' || raw.theme === 'light') {
      base.theme = raw.theme;
    }
    var mapFields = ['readTopics', 'weakTopics', 'autocadChecks', 'blueChecks'];
    for (var i = 0; i < mapFields.length; i++) {
      var key = mapFields[i];
      if (raw[key] && typeof raw[key] === 'object' && !Array.isArray(raw[key])) {
        var keys = Object.keys(raw[key]);
        for (var j = 0; j < keys.length; j++) {
          var k = keys[j];
          if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype' && raw[key][k] === true) {
            base[key][k] = true;
          }
        }
      }
    }
    if (raw.quizStats && typeof raw.quizStats === 'object' && !Array.isArray(raw.quizStats)) {
      var qKeys = Object.keys(raw.quizStats);
      for (var q = 0; q < qKeys.length; q++) {
        var qk = qKeys[q];
        var entry = raw.quizStats[qk];
        if (qk !== '__proto__' && qk !== 'constructor' && qk !== 'prototype' && entry && typeof entry === 'object') {
          var att = Math.max(0, Number(entry.attempts) || 0);
          var cor = Math.min(att, Math.max(0, Number(entry.correct) || 0));
          base.quizStats[qk] = {
            attempts: att,
            correct: cor,
            lastCorrect: Boolean(entry.lastCorrect)
          };
        }
      }
    }
    if (raw.flashcards && typeof raw.flashcards === 'object' && !Array.isArray(raw.flashcards)) {
      var fKeys = Object.keys(raw.flashcards);
      for (var f = 0; f < fKeys.length; f++) {
        var fk = fKeys[f];
        var fe = raw.flashcards[fk];
        if (fk !== '__proto__' && fk !== 'constructor' && fk !== 'prototype' && fe && typeof fe === 'object') {
          var lvl = Number(fe.level);
          base.flashcards[fk] = {
            level: (lvl === 1 || lvl === 2 || lvl === 3) ? lvl : 0,
            reviews: Math.max(0, Number(fe.reviews) || 0),
            dueAt: Number(fe.dueAt) || 0
          };
        }
      }
    }
    if (Array.isArray(raw.examHistory)) {
      for (var e = 0; e < Math.min(raw.examHistory.length, 50); e++) {
        var item = raw.examHistory[e];
        if (item && typeof item === 'object') {
          var tot = Math.max(1, Number(item.total) || 1);
          var sc = Math.min(tot, Math.max(0, Number(item.score) || 0));
          base.examHistory.push({
            date: String(item.date || ''),
            mode: String(item.mode || ''),
            score: sc,
            total: tot,
            percent: Math.min(100, Math.max(0, Number(item.percent) || 0)),
            durationSec: Math.max(0, Number(item.durationSec) || 0)
          });
        }
      }
    }
    return base;
  }

  var state = defaultState();

  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        state = safeCloneDefaults(JSON.parse(raw));
      } else {
        state = defaultState();
      }
    } catch (e) {
      state = defaultState();
    }
    return state;
  }

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  load();

  window.APP_STORAGE = {
    getState: function () {
      return state;
    },
    setTheme: function (theme) {
      state.theme = theme === 'dark' ? 'dark' : 'light';
      save();
    },
    toggleTopicRead: function (topicId) {
      var k = String(topicId);
      if (state.readTopics[k]) {
        delete state.readTopics[k];
      } else {
        state.readTopics[k] = true;
      }
      save();
    },
    toggleTopicWeak: function (topicId) {
      var k = String(topicId);
      if (state.weakTopics[k]) {
        delete state.weakTopics[k];
      } else {
        state.weakTopics[k] = true;
      }
      save();
    },
    recordAnswer: function (qId, isCorrect) {
      if (!state.quizStats[qId]) {
        state.quizStats[qId] = { attempts: 0, correct: 0, lastCorrect: false };
      }
      state.quizStats[qId].attempts += 1;
      if (isCorrect) {
        state.quizStats[qId].correct += 1;
      }
      state.quizStats[qId].lastCorrect = Boolean(isCorrect);
      save();
    },
    getWrongQuestionIds: function () {
      var ids = [];
      var keys = Object.keys(state.quizStats);
      for (var i = 0; i < keys.length; i++) {
        if (state.quizStats[keys[i]] && state.quizStats[keys[i]].lastCorrect === false) {
          ids.push(keys[i]);
        }
      }
      return ids;
    },
    getTopicAccuracy: function (topicId, questions) {
      var attempted = 0;
      var lastRight = 0;
      for (var i = 0; i < questions.length; i++) {
        if (questions[i].topicId !== topicId) continue;
        var st = state.quizStats[questions[i].id];
        if (st && st.attempts > 0) {
          attempted += 1;
          if (st.lastCorrect) lastRight += 1;
        }
      }
      return {
        attempted: attempted,
        lastRight: lastRight,
        percent: attempted > 0 ? Math.round((lastRight / attempted) * 100) : null
      };
    },
    getOverallAccuracy: function () {
      var attempts = 0;
      var correct = 0;
      var keys = Object.keys(state.quizStats);
      for (var i = 0; i < keys.length; i++) {
        attempts += state.quizStats[keys[i]].attempts;
        correct += state.quizStats[keys[i]].correct;
      }
      return {
        attempts: attempts,
        correct: correct,
        percent: attempts > 0 ? Math.round((correct / attempts) * 100) : null
      };
    },
    addExamResult: function (result) {
      state.examHistory.unshift(result);
      if (state.examHistory.length > 30) {
        state.examHistory = state.examHistory.slice(0, 30);
      }
      save();
    },
    rateFlashcard: function (cardId, rating) {
      if (!state.flashcards[cardId]) {
        state.flashcards[cardId] = { level: 0, reviews: 0, dueAt: 0 };
      }
      state.flashcards[cardId].level = rating;
      state.flashcards[cardId].reviews += 1;
      state.flashcards[cardId].dueAt = Date.now();
      save();
    },
    toggleAutocadCheck: function (stepId) {
      if (state.autocadChecks[stepId]) {
        delete state.autocadChecks[stepId];
      } else {
        state.autocadChecks[stepId] = true;
      }
      save();
    },
    toggleBlueCheck: function (key) {
      if (state.blueChecks[key]) {
        delete state.blueChecks[key];
      } else {
        state.blueChecks[key] = true;
      }
      save();
    },
    exportJson: function () {
      return JSON.stringify(state, null, 2);
    },
    importJson: function (jsonText) {
      try {
        var parsed = JSON.parse(jsonText);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { ok: false, error: 'Érvénytelen JSON formátum (objektum szükséges).' };
        }
        state = safeCloneDefaults(parsed);
        save();
        return { ok: true };
      } catch (e) {
        return { ok: false, error: 'Hibás JSON szintaxis: ' + e.message };
      }
    },
    resetAll: function () {
      var curTheme = state.theme;
      state = defaultState();
      state.theme = curTheme;
      save();
    }
  };
})();
