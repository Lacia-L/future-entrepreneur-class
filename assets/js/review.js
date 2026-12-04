/* =========================================================
   复习中心 review.js
   数据：data/study/<slug>.js → window.STUDY_PACKS[slug]
   私密：data/study/<slug>.vault.js → window.STUDY_VAULT（AES-GCM 加密）
   ========================================================= */
(function () {
  'use strict';

  var SLUG = new URLSearchParams(location.search).get('course') || '';
  var META = (window.STUDY_INDEX || {})[SLUG];
  var PACK = null;
  var STORE_KEY = 'fec-review-' + SLUG;
  var mainEl = document.getElementById('reviewMain');
  var loadingEl = document.getElementById('reviewLoading');
  var errorEl = document.getElementById('reviewError');

  var store = { answered: {}, wrong: [], short: {}, ownShort: {} };
  var ui = {
    tab: 'guide',
    knChapter: 1,
    knQuery: '',
    prMode: 'all',
    prChapter: 1,
    prList: [],
    prType: 'mcq',
    prIdx: 0,
    prSel: null,
    prSelSet: [],
    prSubmitted: false,
    prSession: { right: 0, wrong: 0 },
    vaultData: null,
    vaultLoading: false,
    vaultError: ''
  };

  /* ---------- 基础工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function escKeepMath(s) { return esc(s); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function num(n) { return (n == null || isNaN(n)) ? 0 : n; }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function normAnswer(a) {
    var m = String(a || '').toUpperCase().match(/[A-D]/);
    return m ? m[0] : '';
  }
  function optText(o, i) {
    var t = String(o == null ? '' : o);
    t = t.replace(/^\s*[A-Da-dＡ-Ｄ][\.、．\)）:：]\s*/, '');
    return t;
  }
  function richText(s) {
    var t = escKeepMath(s);
    return t.replace(/\[\[IMG:([^\]]+)\]\]/g, function (m, url) {
      return '<img class="vault-img" src="' + url + '" alt="题目图片" loading="lazy">';
    });
  }
  function searchText(s) {
    return String(s == null ? '' : s).replace(/\[\[IMG:[^\]]*\]\]/g, ' ');
  }
  function qAnswerLetters(q) {
    var s = String((q && q.answer) || '').trim();
    if (!s) return '';
    var opts = (q && q.options) || [];
    if (/^[A-F]{1,6}$/i.test(s)) return s.toUpperCase();
    var compact = s.replace(/[\s,，、;；\/]/g, '');
    if (/^[A-F]+$/i.test(compact)) return compact.toUpperCase();
    if (opts.length === 2) {
      if (/^(对|正确|√|T|true)$/i.test(s)) return 'A';
      if (/^(错|错误|×|F|false)$/i.test(s)) return 'B';
    }
    return '';
  }
  function chapterTitle(n) {
    var c = (PACK.chapters || []).filter(function (x) { return x.index === n; })[0];
    return c ? c.title : '第 ' + n + ' 章';
  }
  function renderMath(scope) {
    if (!window.renderMathInElement) return;
    try {
      window.renderMathInElement(scope || mainEl, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
        throwOnError: false,
        strict: false
      });
    } catch (e) {}
  }
  function normalizeMath(s) {
    var t = String(s || '').trim();
    if (!t) return '';
    if (t.indexOf('\\(') >= 0 || t.indexOf('$') >= 0 || t.indexOf('\\[') >= 0) return t;
    return '\\(' + t + '\\)';
  }
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('加载失败：' + src)); };
      document.body.appendChild(s);
    });
  }
  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var d = JSON.parse(raw);
        store.answered = d.answered || {};
        store.wrong = Array.isArray(d.wrong) ? d.wrong : [];
        store.short = d.short || {};
        store.ownShort = d.ownShort || {};
      }
    } catch (e) {}
  }
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  function mcqStats() {
    var total = (PACK.questions.mcq || []).length;
    var done = 0, right = 0;
    Object.keys(store.answered).forEach(function (k) {
      done++;
      if (store.answered[k].ok) right++;
    });
    return { total: total, done: Math.min(done, total), right: right, wrong: store.wrong.length };
  }
  function toggleTheme() {
    var body = document.body;
    body.classList.toggle('dark');
    var dark = body.classList.contains('dark');
    var btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = dark ? '☀️' : '🌙';
    try { localStorage.setItem('fec-theme', dark ? 'dark' : 'light'); } catch (e) {}
  }
  function initTheme() {
    try {
      if (localStorage.getItem('fec-theme') === 'dark') document.body.classList.add('dark');
    } catch (e) {}
    var btn = document.getElementById('themeBtn');
    if (btn) {
      btn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
      btn.addEventListener('click', toggleTheme);
    }
  }

  /* ---------- 头部与页签 ---------- */
  /* 资料库真实内容量判定：只有确实存在原题或资料时，才展示「资料库」入口。
     这是为了防止空壳课程挂着加密徽章，点进去什么都没有。 */
  /* 资料库已关闭：原先加密存放的学习通原题与课程资料不再提供解密入口，
     课程页直接以徽标显示该课曾归档的题量与资料数，避免"输密码进去发现是空的"。 */
  function vaultRealCount() {
    var v = (PACK.meta && PACK.meta.vaultStats) || {};
    return {
      q: (v.mcq || 0) + (v.short || 0),
      mats: v.materials || 0
    };
  }
  function hasRealVault() {
    return false;   /* 入口下线 */
  }
  function vaultLabel() {
    var n = vaultRealCount();
    var parts = [];
    if (n.q) parts.push(n.q + ' 道原题');
    if (n.mats) parts.push(n.mats + ' 项资料');
    return parts.join(' + ');
  }

  function renderShell() {
    var stats = mcqStats();
    var vaultStats = (PACK.meta && PACK.meta.vaultStats) || {};
    var totalPoints = (PACK.chapters || []).reduce(function (a, c) { return a + (c.points || []).length; }, 0);
    var totalFormulas = (PACK.formulas || []).length || (PACK.chapters || []).reduce(function (a, c) { return a + (c.formulas || []).length; }, 0);
    var stat4, stat4Label;
    if (PACK.meta && PACK.meta.hasVault && vaultStats.mcq) { stat4 = '+ ' + vaultStats.mcq; stat4Label = '学习通原题'; }
    else if (PACK.meta && PACK.meta.hasVault && vaultStats.materials) { stat4 = vaultStats.materials + ' 项'; stat4Label = '课程资料'; }
    else if (totalFormulas) { stat4 = num(totalFormulas); stat4Label = '公式卡片'; }
    else { stat4 = num(totalPoints); stat4Label = '知识点'; }
    var html =
      '<section class="review-head">' +
        '<a class="review-back" href="index.html">← 返回课程列表</a>' +
        '<div class="review-title-row">' +
          '<span class="review-emoji" aria-hidden="true">' + (PACK.meta.emoji || '📘') + '</span>' +
          '<h1 class="review-title">' + esc(PACK.meta.name) + ' · 复习中心</h1>' +
          '<span class="review-badge">🧀 ' + (META && META.status ? esc(META.status) + ' · ' : '') + esc((PACK.meta && PACK.meta.updated) || '') + '</span>' +
        '</div>' +
        '<p class="review-sub">' + esc(PACK.meta.desc || '') + '</p>' +
        '<div class="review-stats">' +
          '<div class="rv-stat"><b>' + num(PACK.chapters.length) + '</b><span>章复习地图</span></div>' +
          '<div class="rv-stat"><b>' + num(PACK.questions.mcq.length) + '</b><span>公开练习</span></div>' +
          '<div class="rv-stat"><b>' + num(stats.done) + '</b><span>已完成（本机）</span></div>' +
          '<div class="rv-stat"><b>' + stat4 + '</b><span>' + stat4Label + '</span></div>' +
        '</div>' +
      '</section>' +
      '<nav class="review-tabs" aria-label="复习中心页签">' +
        tabBtn('guide', '📋 复习指导') +
        tabBtn('knowledge', '📚 知识点') +
        tabBtn('practice', '✏️ 刷题') +
        (hasRealVault() ? tabBtn('vault', '🔐 资料库') : '') +
      '</nav>' +
      '<div class="rv-panel" data-panel="guide"></div>' +
      '<div class="rv-panel" data-panel="knowledge"></div>' +
      '<div class="rv-panel" data-panel="practice"></div>' +
      '<div class="rv-panel" data-panel="vault"></div>';
    mainEl.innerHTML = html;
    mainEl.addEventListener('click', onMainClick);
    mainEl.addEventListener('change', onMainChange);
    mainEl.addEventListener('input', onMainInput);
    showTab(ui.tab);
  }
  function tabBtn(tab, label) {
    return '<button class="rv-tab' + (ui.tab === tab ? ' active' : '') + '" type="button" data-tab="' + tab + '">' + label + '</button>';
  }

  function showTab(tab) {
    ui.tab = tab;
    $all('.rv-tab', mainEl).forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === tab);
    });
    $all('.rv-panel', mainEl).forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-panel') === tab);
    });
    try { history.replaceState(null, '', '#' + tab); } catch (e) {}
    if (tab === 'guide') renderGuide();
    else if (tab === 'knowledge') renderKnowledge();
    else if (tab === 'practice') renderPractice();
    else if (tab === 'vault') ensureVaultThen(renderVault);
    window.scrollTo(0, 0);
  }

  function onMainClick(e) {
    var tabBtnEl = e.target.closest('.rv-tab');
    if (tabBtnEl) { showTab(tabBtnEl.getAttribute('data-tab')); return; }

    var jump = e.target.closest('[data-jump]');
    if (jump) {
      var to = jump.getAttribute('data-jump');
      if (to === 'practice') {
        ui.prMode = jump.getAttribute('data-mode') || 'chapter';
        ui.prChapter = parseInt(jump.getAttribute('data-chapter') || '1', 10) || 1;
        buildPracticeList();
      }
      if (to === 'knowledge') {
        ui.knChapter = parseInt(jump.getAttribute('data-chapter') || ui.knChapter, 10) || 1;
        ui.knQuery = '';
      }
      showTab(to);
      return;
    }

    if (e.target.closest('#themeBtn')) return;

    /* 知识点侧栏 */
    var chBtn = e.target.closest('.kn-ch-btn');
    if (chBtn) {
      ui.knChapter = parseInt(chBtn.getAttribute('data-chapter'), 10) || 1;
      ui.knQuery = '';
      renderKnowledge();
      return;
    }
    var prevBtn = e.target.closest('[data-kn-prev]');
    if (prevBtn) {
      ui.knChapter = Math.max(1, ui.knChapter - 1);
      renderKnowledge();
      return;
    }
    var nextBtn = e.target.closest('[data-kn-next]');
    if (nextBtn) {
      ui.knChapter = Math.min(PACK.chapters.length, ui.knChapter + 1);
      renderKnowledge();
      return;
    }

    /* 刷题 */
    var modeBtn = e.target.closest('.pr-mode');
    if (modeBtn) {
      ui.prMode = modeBtn.getAttribute('data-mode');
      buildPracticeList();
      renderPracticeBody();
      syncModeBar();
      return;
    }
    var opt = e.target.closest('.q-opt');
    if (opt && !ui.prSubmitted) {
      var letter = opt.getAttribute('data-opt');
      var curQ = currentQuestion();
      if (isMultiQ(curQ)) {
        var set = ui.prSelSet || (ui.prSelSet = []);
        var at = set.indexOf(letter);
        if (at >= 0) set.splice(at, 1); else set.push(letter);
        renderPracticeBody();
      } else {
        ui.prSel = letter;
        submitAnswer();
      }
      return;
    }
    var act = e.target.closest('[data-act]');
    if (act) {
      var a = act.getAttribute('data-act');
      if (a === 'submit') submitAnswer();
      else if (a === 'next') nextQuestion();
      else if (a === 'prev') prevQuestion();
      else if (a === 'restart') { ui.prIdx = 0; ui.prSel = null; ui.prSelSet = []; ui.prSubmitted = false; ui.prSession = { right: 0, wrong: 0 }; renderPracticeBody(); }
      else if (a === 'reset') resetProgress();
      else if (a === 'grade') {
        var g = act.getAttribute('data-grade');
        var q = currentQuestion();
        if (q) { store.short[q.id] = g; saveStore(); renderPracticeBody(); }
      }
      return;
    }
    if (e.target.closest('[data-vault-lock]')) {
      ui.vaultData = null;
      ui.vaultError = '';
      renderVault();
      return;
    }
    if (e.target.closest('[data-vault-unlock]')) unlockVault();
  }

  function onMainChange(e) {
    if (e.target.id === 'prChapter') {
      ui.prChapter = parseInt(e.target.value, 10) || 1;
      buildPracticeList();
      renderPracticeBody();
    }
    if (e.target.id === 'vaultType') filterVault();
  }

  function onMainInput(e) {
    if (e.target.id === 'knSearch') {
      ui.knQuery = e.target.value.trim();
      renderKnowledgeResultsOnly();
    }
    if (e.target.classList.contains('short-input')) {
      var q = currentQuestion();
      if (q) { store.ownShort[q.id] = e.target.value; saveStore(); }
    }
    if (e.target.id === 'vaultSearch') filterVault(e.target.value.trim());
  }

  /* ---------- 复习指导 ---------- */
  function levelClass(lv) {
    if (lv === '核心') return 'lvl-core';
    if (lv === '重点') return 'lvl-key';
    if (lv === '掌握') return 'lvl-ok';
    return 'lvl-know';
  }
  function mcqCount(n) {
    return (PACK.questions.mcq || []).filter(function (q) { return q.chapter === n; }).length;
  }
  function renderGuide() {
    var g = PACK.guide || {};
    var panel = $('.rv-panel[data-panel="guide"]');
    if (!panel) return;
    var rows = (g.chapterRows || []).map(function (r) {
      return '<tr>' +
        '<td class="ch-name"><b>第' + r.chapter + '章 ' + esc(r.title) + '</b><span>' + esc(r.exam || '') + '</span>' +
        (mcqCount(r.chapter) ? '<div class="ch-actions"><button type="button" data-jump="practice" data-mode="chapter" data-chapter="' + r.chapter + '">去刷本章 →</button></div>' : '') +
        '</td>' +
        '<td><span class="lvl ' + levelClass(r.level) + '">' + esc(r.level) + '</span></td>' +
        '<td>' + esc(r.why || '') + '</td>' +
      '</tr>';
    }).join('');
    var mobileRows = (g.chapterRows || []).map(function (r) {
      return '<div class="cm-item">' +
        '<b>第' + r.chapter + '章 ' + esc(r.title) + '</b>' +
        '<span class="lvl ' + levelClass(r.level) + '">' + esc(r.level) + '</span>' +
        '<div class="why">' + esc(r.why || '') + '</div>' +
        (mcqCount(r.chapter) ? '<div class="ch-actions"><button type="button" data-jump="practice" data-mode="chapter" data-chapter="' + r.chapter + '">去刷本章 →</button></div>' : '') +
      '</div>';
    }).join('');
    var templates = (g.templates || []).map(function (t, i) {
      var isStr = typeof t === 'string';
      var name, when, steps, example;
      if (isStr) {
        var sep = t.indexOf('：');
        name = sep > 0 ? t.slice(0, sep) : ('模板 ' + (i + 1));
        var rest = sep > 0 ? t.slice(sep + 1) : t;
        steps = rest.split(/(?=[①②③④⑤⑥⑦⑧⑨])/).filter(function (x) { return x.trim(); });
        when = ''; example = '';
      } else {
        name = t.name || ('模板 ' + (i + 1));
        when = t.when || '';
        steps = t.steps || [];
        example = t.example || '';
      }
      return '<details class="tpl"' + (i === 0 ? ' open' : '') + '>' +
        '<summary>' + esc(name) + '</summary>' +
        '<div class="tpl-body">' +
          (when ? '<p class="tpl-when">什么时候用：' + esc(when) + '</p>' : '') +
          (steps.length ? '<ol class="tpl-steps">' + steps.map(function (s) { return '<li>' + escKeepMath(s) + '</li>'; }).join('') + '</ol>' : '') +
          (example ? '<div class="tpl-example">例：' + escKeepMath(example) + '</div>' : '') +
        '</div></details>';
    }).join('');
    var pitfalls = (g.pitfalls || []).map(function (p, i) {
      if (typeof p === 'string') {
        return '<div class="pitfall"><h4>易错点 ' + (i + 1) + '</h4><p>' + escKeepMath(p) + '</p></div>';
      }
      return '<div class="pitfall"><h4>' + esc(p.title) + '</h4><p>' + escKeepMath(p.body) + '</p></div>';
    }).join('');
    var plan = (g.plan || []).map(function (p) {
      var phase = p.phase || p.day || '';
      var tasks = p.tasks || (p.task ? [p.task] : []);
      return '<div class="plan-item"><h4>' + esc(phase) + '</h4>' +
        '<ul>' + tasks.map(function (t) { return '<li>' + escKeepMath(t) + '</li>'; }).join('') + '</ul>' +
        (p.goal ? '<div class="plan-goal">🎯 ' + esc(p.goal) + '</div>' : '') + '</div>';
    }).join('');
    var vaultStats = (PACK.meta && PACK.meta.vaultStats) || {};
    panel.innerHTML =
      '<div class="guide-hero">' +
        '<div class="guide-quote"><span class="q-mark">“</span><p>' + esc(g.oneLiner || '') + '</p></div>' +
        '<div class="rv-card guide-overview"><h2>课程画像</h2><p>' + esc(g.overview || '') + '</p></div>' +
      '</div>' +
      '<div class="rv-card"><h2>🗺️ ' + PACK.chapters.length + ' 章复习地图</h2>' +
        '<table class="chapter-table"><thead><tr><th>章节 / 考法</th><th>重要度</th><th>为什么重要</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<div class="chapter-mobile">' + mobileRows + '</div>' +
      '</div>' +
      '<div class="rv-card"><h2>🧮 大题 / 公式模板</h2><div class="template-list">' + templates + '</div></div>' +
      '<div class="rv-card"><h2>⚠️ 最容易踩的 ' + (g.pitfalls || []).length + ' 个坑</h2><div class="pitfall-grid">' + pitfalls + '</div></div>' +
      '<div class="rv-card"><h2>🗓️ 三周复习安排</h2><div class="plan-list">' + plan + '</div>' +
        '<div class="guide-last">' + esc(g.lastWords || '') + '</div></div>' +
      ((PACK.files || []).length ? '<div class="rv-card"><h2>📂 老师课件（学习通原文件）</h2>' +
        '<p class="rv-muted" style="margin:0 0 12px">共 ' + (PACK.files || []).length + ' 个 PDF，取自本课学习通「各章课件」，点开即可在线看或下载。</p>' +
        '<div class="file-list">' + (PACK.files || []).map(function (f) {
          return '<a class="file-item" href="' + esc(f.url) + '" target="_blank" rel="noopener">' +
            '<span class="file-ic">📄</span><span class="file-name">' + esc(f.name) + '</span>' +
            (f.size ? '<span class="file-size">' + esc(f.size) + '</span>' : '') + '</a>';
        }).join('') + '</div></div>' : '') +
      ((PACK.meta && PACK.meta.hasVault && (vaultRealCount().q || vaultRealCount().mats))
        ? '<div class="rv-card rv-muted">📌 本课另有学习通原题 <b>' + vaultLabel() + '</b>，见上方刷题区。</div>'
        : '<div class="rv-card rv-muted">📌 题库 = 教材同考点练习 + 本课学习通 15 次课前任务检测题原题（' + num((PACK.questions.mcq || []).length) + ' 道选择题，含大量多选题与判断题 · ' + num((PACK.questions.short || []).length) + ' 道填空与大题）。复习时以任课教师要求为准。</div>');
    renderMath(panel);
  }

  /* ---------- 知识点 ---------- */
  function chapterData(n) {
    return (PACK.chapters || []).filter(function (c) { return c.index === n; })[0];
  }
  function renderKnowledge() {
    var panel = $('.rv-panel[data-panel="knowledge"]');
    if (!panel) return;
    var side = (PACK.chapters || []).map(function (c) {
      return '<button type="button" class="kn-ch-btn' + (c.index === ui.knChapter ? ' active' : '') + '" data-chapter="' + c.index + '">' +
        '<span class="num">' + c.index + '</span><span>' + esc(c.title) + '</span></button>';
    }).join('');
    panel.innerHTML =
      '<div class="kn-layout">' +
        '<aside class="kn-side"><h3>章节导航</h3>' + side + '</aside>' +
        '<div>' +
          '<div class="kn-toolbar"><input id="knSearch" class="kn-search" type="search" placeholder="搜索知识点、术语、公式…" value="' + esc(ui.knQuery) + '"></div>' +
          '<div id="knContent" class="kn-content"></div>' +
        '</div>' +
      '</div>';
    renderKnowledgeResultsOnly();
  }
  function renderKnowledgeResultsOnly() {
    var box = document.getElementById('knContent');
    if (!box) return;
    if (ui.knQuery) { renderKnowledgeSearch(box); return; }
    var c = chapterData(ui.knChapter) || (PACK.chapters || [])[0];
    if (!c) { box.innerHTML = '<p class="rv-muted">暂无知识点。</p>'; return; }
    var points = (c.points || []).map(function (p) {
      return '<div class="kn-point">' +
        '<h4><span class="code">' + esc(p.code || '') + '</span>' + esc(p.title) + '</h4>' +
        '<p class="body">' + escKeepMath(p.body || '') + '</p>' +
        (p.formula ? '<div class="kp-formula">' + normalizeMath(escKeepMath(p.formula)) + '</div>' : '') +
        (p.exam ? '<div class="kp-exam">🎯 考法：' + escKeepMath(p.exam) + '</div>' : '') +
      '</div>';
    }).join('');
    var terms = (c.terms || []).map(function (t) {
      return '<div class="term"><h4>' + esc(t.name) + '</h4><p>' + escKeepMath(t.def || t.plain || '') + '</p>' +
        (t.example ? '<p class="ex">例：' + escKeepMath(t.example) + '</p>' : '') + '</div>';
    }).join('');
    var formulas = (c.formulas || []).map(function (f) {
      return '<div class="fm-item"><b>' + esc(f.title) + '</b>' + normalizeMath(escKeepMath(f.math)) +
        (f.note ? ' <span class="note">' + esc(f.note) + '</span>' : '') + '</div>';
    }).join('');
    box.innerHTML =
      '<div class="kn-chapter-head"><div><h2>第' + c.index + '章 · ' + esc(c.title) + '</h2>' +
        '<p>' + esc(c.summary || '') + '</p></div>' +
        (mcqCount(c.index) ? '<button type="button" class="btn small" data-jump="practice" data-mode="chapter" data-chapter="' + c.index + '">刷本章题</button>' : '') +
      '</div>' +
      points +
      (terms ? '<div class="rv-section-title"><h2>🔑 本章术语</h2></div><div class="term-grid">' + terms + '</div>' : '') +
      (formulas ? '<div class="kn-formulas"><h4>🧮 本章公式</h4>' + formulas + '</div>' : '') +
      '<div class="kn-footer">' +
        '<button type="button" class="btn ghost small" data-kn-prev ' + (ui.knChapter <= 1 ? 'disabled' : '') + '>← 上一章</button>' +
        '<span class="rv-muted">第 ' + c.index + ' / ' + PACK.chapters.length + ' 章</span>' +
        '<button type="button" class="btn ghost small" data-kn-next ' + (ui.knChapter >= PACK.chapters.length ? 'disabled' : '') + '>下一章 →</button>' +
      '</div>';
    $all('.kn-ch-btn', mainEl).forEach(function (b) {
      b.classList.toggle('active', parseInt(b.getAttribute('data-chapter'), 10) === c.index);
    });
    renderMath(box);
  }
  function renderKnowledgeSearch(box) {
    var q = ui.knQuery.toLowerCase();
    var hits = [];
    (PACK.chapters || []).forEach(function (c) {
      (c.points || []).forEach(function (p) {
        var txt = (p.title + ' ' + p.body + ' ' + (p.exam || '')).toLowerCase();
        if (txt.indexOf(q) >= 0 || (c.title || '').toLowerCase().indexOf(q) >= 0) {
          hits.push({ chapter: c.index, ctitle: c.title, title: p.title, code: p.code, body: p.body });
        }
      });
      (c.terms || []).forEach(function (t) {
        if ((t.name + ' ' + t.def + ' ' + (t.example || '')).toLowerCase().indexOf(q) >= 0) {
          hits.push({ chapter: c.index, ctitle: c.title, title: t.name, code: '术语', body: t.def });
        }
      });
      (c.formulas || []).forEach(function (f) {
        if ((f.title + ' ' + f.math + ' ' + (f.note || '')).toLowerCase().indexOf(q) >= 0) {
          hits.push({ chapter: c.index, ctitle: c.title, title: f.title, code: '公式', formula: f.math, note: f.note });
        }
      });
    });
    if (!hits.length) {
      box.innerHTML = '<p class="rv-muted">没有找到「' + esc(ui.knQuery) + '」相关的知识点，换个关键词试试。</p>';
      return;
    }
    box.innerHTML = '<div class="kn-chapter-head"><div><h2>搜索结果：' + esc(ui.knQuery) + '</h2><p>共 ' + hits.length + ' 条，点击可跳到对应章节</p></div></div>' +
      hits.map(function (h) {
        return '<div class="kn-point"><h4><span class="code">第' + h.chapter + '章 ' + esc(h.code) + '</span>' + esc(h.title) + '</h4>' +
          (h.formula
            ? '<div class="kp-formula">' + normalizeMath(escKeepMath(h.formula)) + '</div>' + (h.note ? '<p class="body">' + esc(h.note) + '</p>' : '')
            : '<p class="body">' + escKeepMath(h.body) + '</p>') +
          '<div class="ch-actions"><button type="button" class="kn-jump" data-jump="knowledge" data-chapter="' + h.chapter + '">打开第 ' + h.chapter + ' 章 →</button></div></div>';
      }).join('');
    renderMath(box);
  }

  /* ---------- 刷题 ---------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function buildPracticeList() {
    var mcq = PACK.questions.mcq || [];
    if (ui.prMode === 'all') {
      ui.prList = mcq.slice(); ui.prType = 'mcq';
    } else if (ui.prMode === 'random') {
      ui.prList = shuffle(mcq).slice(0, 20); ui.prType = 'mcq';
    } else if (ui.prMode === 'chapter') {
      ui.prList = mcq.filter(function (q) { return q.chapter === ui.prChapter; }); ui.prType = 'mcq';
    } else if (ui.prMode === 'wrong') {
      ui.prList = store.wrong.map(function (id) {
        return mcq.filter(function (q) { return q.id === id; })[0];
      }).filter(Boolean);
      ui.prType = 'mcq';
    } else if (ui.prMode === 'short') {
      ui.prList = (PACK.questions.short || []).slice(); ui.prType = 'short';
    }
    ui.prIdx = 0; ui.prSel = null; ui.prSelSet = []; ui.prSubmitted = false;
  }
  function currentQuestion() { return ui.prList[ui.prIdx]; }
  function renderPractice() {
    var panel = $('.rv-panel[data-panel="practice"]');
    if (!panel) return;
    if (!ui.prList.length) buildPracticeList();
    var stats = mcqStats();
    var modes = [
      ['all', '全部顺序'], ['random', '随机 20 题'], ['chapter', '按章练习'], ['wrong', '错题本']
    ].concat((PACK.questions.short || []).length ? [['short', '简答专项']] : []).map(function (m) {
      return '<button type="button" class="pr-mode' + (ui.prMode === m[0] ? ' active' : '') + '" data-mode="' + m[0] + '">' + m[1] + '</button>';
    }).join('');
    var chapterSelect = '';
    if (ui.prMode === 'chapter') {
      chapterSelect = '<select id="prChapter" aria-label="选择章节">' +
        (PACK.chapters || []).map(function (c) {
          return '<option value="' + c.index + '"' + (c.index === ui.prChapter ? ' selected' : '') + '>第' + c.index + '章 ' + esc(c.title) + '</option>';
        }).join('') + '</select>';
    }
    panel.innerHTML =
      '<div class="pr-toolbar"><div class="pr-modes">' + modes + '</div>' +
        '<div class="pr-subbar">' + chapterSelect +
          '<div class="pr-progress">已做 <b>' + stats.done + '</b>/' + stats.total + ' · 正确率 <b>' + pct(stats.right, stats.done) + '%</b> · 错题 <b>' + stats.wrong + '</b></div>' +
          '<button type="button" class="btn ghost small" data-act="reset">清空记录</button>' +
        '</div></div>' +
      '<div id="practiceBody"></div>';
    renderPracticeBody();
  }
  function syncModeBar() {
    if (!mainEl) return;
    $all('.pr-mode', mainEl).forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-mode') === ui.prMode);
    });
    var sel = document.getElementById('prChapter');
    if (ui.prMode === 'chapter' && !sel) renderPractice();
  }
  function renderPracticeBody() {
    var body = document.getElementById('practiceBody');
    if (!body) return;
    if (ui.prIdx >= ui.prList.length) { body.innerHTML = summaryHTML(); renderMath(body); return; }
    var q = currentQuestion();
    body.innerHTML = ui.prType === 'short' ? shortCardHTML(q) : mcqCardHTML(q);
    renderMath(body);
  }
  function mcqFullAnswer(q) {
    var s = qAnswerLetters(q);
    return s || normAnswer(q.answer);
  }
  function isMultiQ(q) { return !!(q && q.multi); }
  function selOf(q) {
    if (isMultiQ(q)) return (ui.prSelSet || []).slice().sort().join('');
    return ui.prSel || '';
  }
  function mcqCardHTML(q) {
    var total = ui.prList.length;
    var idx = ui.prIdx;
    var ans = mcqFullAnswer(q);
    var multi = isMultiQ(q);
    var picked = selOf(q);
    var noAns = !ans;
    var opts = (q.options || []).map(function (o, i) {
      var letter = String.fromCharCode(65 + i);
      var extra = '';
      if (ui.prSubmitted && !noAns) {
        if (ans.indexOf(letter) >= 0) extra = ' correct';
        else if (picked.indexOf(letter) >= 0) extra = ' wrong';
      } else if (picked.indexOf(letter) >= 0) extra = ' picked';
      return '<button type="button" class="q-opt' + (multi ? ' multi' : '') + extra + '" data-opt="' + letter + '"' + (ui.prSubmitted ? ' disabled' : '') + '>' +
        '<span class="letter">' + letter + '</span><span>' + escKeepMath(optText(o, i)) + '</span></button>';
    }).join('');
    var correct = ui.prSubmitted && !noAns && picked === ans;
    var res = '';
    if (ui.prSubmitted && noAns) {
      res = '<div class="q-result show"><h4>📌 本题学习通未公布标准答案</h4>' +
        '<p>你选了 ' + (picked || '无') + '。这题属于老师未放答案的题，做题时按课件口径自行核对，不计入正确率。</p>' +
        (q.tip ? '<div class="q-tip">💡 ' + escKeepMath(q.tip) + '</div>' : '') + '</div>';
    } else if (ui.prSubmitted) {
      res = '<div class="q-result show ' + (correct ? 'ok' : 'bad') + '">' +
        '<h4>' + (correct ? '✅ 答对了' : '❌ 答案不对，正确答案是 ' + ans + '（你选了 ' + (picked || '无') + '）') + '</h4>' +
        '<p>' + escKeepMath(q.explain || '') + '</p>' +
        (q.tip ? '<div class="q-tip">💡 ' + escKeepMath(q.tip) + '</div>' : '') +
        '</div>';
    }
    var typeChip = multi ? '<span class="q-chip">多选题</span>' : (q.judge ? '<span class="q-chip">判断题</span>' : '');
    var submitBtn = (multi && !ui.prSubmitted) ? '<button type="button" class="btn" data-act="submit"' + (picked ? '' : ' disabled') + '>提交答案</button>' : '';
    return '<div class="q-card">' +
      '<div class="q-top">' +
        '<span class="q-chip">第' + q.chapter + '章 · ' + esc(chapterTitle(q.chapter)) + '</span>' +
        typeChip +
        (q.difficulty ? '<span class="q-chip diff-' + esc(q.difficulty) + '">' + esc(q.difficulty) + '</span>' : '') +
        (q.tags || []).slice(0, 2).map(function (t) { return '<span class="q-chip">' + esc(t) + '</span>'; }).join('') +
        '<span class="q-index">第 ' + (idx + 1) + ' / ' + total + ' 题</span>' +
      '</div>' +
      '<p class="q-stem">' + escKeepMath(q.stem) + '</p>' +
      (ui.prSubmitted ? '' : (noAns
        ? '<p class="q-hint-inline">本题学习通未公布标准答案：选完点「下一题」即可，不判分。</p>'
        : (multi
          ? '<p class="q-hint-inline">多选题：选出所有正确项后点「提交答案」才判分。</p>'
          : '<p class="q-hint-inline">点选项立即判分，答案和解析就在下面。</p>'))) +
      '<div class="q-options">' + opts + '</div>' +
      res +
      '<div class="q-actions">' +
        '<button type="button" class="btn ghost small" data-act="prev"' + (idx === 0 ? ' disabled' : '') + '>← 上一题</button>' +
        submitBtn +
        '<button type="button" class="btn q-next" data-act="next">' + (idx + 1 >= total ? '查看结果' : '下一题 →') + '</button>' +
      '</div>' +
    '</div>';
  }
  function shortCardHTML(q) {
    var total = ui.prList.length;
    var idx = ui.prIdx;
    var grade = store.short[q.id];
    var ansHtml = '<div class="short-answer show">' +
        '<h4>参考答案</h4>' +
        '<ol class="short-steps">' + (q.steps || []).map(function (s) { return '<li>' + escKeepMath(s) + '</li>'; }).join('') + '</ol>' +
        (q.answer ? '<div class="short-final">结论：' + escKeepMath(q.answer) + '</div>' : '') +
        (q.pitfalls && q.pitfalls.length ? '<div class="short-pit">易错：' + q.pitfalls.map(escKeepMath).join('；') + '</div>' : '') +
        '<div class="self-grade">' +
          '<button type="button" class="btn small' + (grade === 'ok' ? '' : ' ghost') + '" data-act="grade" data-grade="ok">✅ 掌握了</button>' +
          '<button type="button" class="btn small' + (grade === 'review' ? '' : ' ghost') + '" data-act="grade" data-grade="review">🔁 还要再看</button>' +
        '</div></div>';
    return '<div class="q-card">' +
      '<div class="q-top">' +
        '<span class="q-chip">第' + q.chapter + '章 · ' + esc(chapterTitle(q.chapter)) + '</span>' +
        '<span class="q-chip">简答 / 推导</span>' +
        (grade ? '<span class="q-chip">' + (grade === 'ok' ? '已掌握' : '待复习') + '</span>' : '') +
        '<span class="q-index">第 ' + (idx + 1) + ' / ' + total + ' 题</span>' +
      '</div>' +
      '<h3 style="margin:0 0 10px;font-size:16px">' + esc(q.title || '计算题') + '</h3>' +
      '<div class="short-prompt">' + escKeepMath(q.prompt) + '</div>' +
      '<textarea class="short-input" placeholder="可以先在草稿区写要点 / 算式，参考答案就在下面（只存在本机）">' + esc(store.ownShort[q.id] || '') + '</textarea>' +
      ansHtml +
      '<div class="q-actions">' +
        '<button type="button" class="btn ghost small" data-act="prev"' + (idx === 0 ? ' disabled' : '') + '>← 上一题</button>' +
        '<button type="button" class="btn q-next" data-act="next">' + (idx + 1 >= total ? '查看结果' : '下一题 →') + '</button>' +
      '</div>' +
    '</div>';
  }
  function summaryHTML() {
    var total = ui.prSession.right + ui.prSession.wrong;
    var accuracy = pct(ui.prSession.right, total);
    var ring = 'style="--pct:' + accuracy + '%"';
    if (ui.prType === 'short') {
      var ok = Object.keys(store.short).filter(function (k) { return store.short[k] === 'ok'; }).length;
      var review = Object.keys(store.short).filter(function (k) { return store.short[k] === 'review'; }).length;
      return '<div class="q-card q-summary"><div class="score-ring" ' + ring + '><b>' + (ok + review) + '</b><span>已看</span></div>' +
        '<h3>简答专项完成</h3><p>已掌握 ' + ok + ' 题，还要再看 ' + review + ' 题。简答题重点看步骤顺序与公式，不要只背结论。</p>' +
        '<button type="button" class="btn" data-act="restart">再练一遍</button></div>';
    }
    return '<div class="q-card q-summary"><div class="score-ring" ' + ring + '><b>' + accuracy + '%</b><span>正确率</span></div>' +
      '<h3>本组完成 · ' + ui.prSession.right + ' / ' + total + '</h3>' +
      '<p>' + (total ? (accuracy >= 80 ? '状态不错，错题再过一遍就可以推进下一章。' : '错题已经进错题本，建议当天重做一次。') : '还没有作答记录。') + '</p>' +
      '<div class="q-actions" style="justify-content:center">' +
        '<button type="button" class="btn" data-act="restart">再做一遍</button>' +
        '<button type="button" class="btn ghost" data-mode="wrong" data-jump="practice">去错题本</button>' +
      '</div></div>';
  }
  function submitAnswer() {
    if (ui.prSubmitted) return;
    var q = currentQuestion();
    if (!q) return;
    var picked = selOf(q);
    if (!picked) return;
    var ans = mcqFullAnswer(q);
    if (!ans) { ui.prSubmitted = true; renderPracticeBody(); return; }
    var correct = picked === ans;
    ui.prSubmitted = true;
    ui.prSession.right += correct ? 1 : 0;
    ui.prSession.wrong += correct ? 0 : 1;
    var prev = store.answered[q.id];
    store.answered[q.id] = { ok: correct, choice: picked, ts: Date.now(), first: prev ? prev.first : correct };
    var wi = store.wrong.indexOf(q.id);
    if (correct) {
      if (wi >= 0) store.wrong.splice(wi, 1);
    } else if (wi < 0) {
      store.wrong.push(q.id);
    }
    saveStore();
    renderPracticeBody();
    try {
      var resEl = document.querySelector('.q-result.show');
      if (resEl) resEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (e) {}
    var stats = mcqStats();
    var prog = $('.pr-progress');
    if (prog) prog.innerHTML = '已做 <b>' + stats.done + '</b>/' + stats.total + ' · 正确率 <b>' + pct(stats.right, stats.done) + '%</b> · 错题 <b>' + stats.wrong + '</b>';
  }
  function nextQuestion() {
    ui.prIdx++;
    ui.prSel = null;
    ui.prSelSet = [];
    ui.prSubmitted = false;
    renderPracticeBody();
  }
  function prevQuestion() {
    if (ui.prIdx === 0) return;
    ui.prIdx--;
    ui.prSel = null;
    ui.prSelSet = [];
    ui.prSubmitted = false;
    renderPracticeBody();
  }
  function resetProgress() {
    if (!window.confirm('清空本课程的做题记录和错题本？此操作不可恢复。')) return;
    store = { answered: {}, wrong: [], short: {}, ownShort: {} };
    saveStore();
    ui.prSession = { right: 0, wrong: 0 };
    ui.prIdx = 0; ui.prSel = null; ui.prSelSet = []; ui.prSubmitted = false;
    if (ui.prMode === 'wrong') buildPracticeList();
    renderPractice();
  }

  /* ---------- 资料库 ---------- */
  function ensureVaultThen(fn) {
    var panel = $('.rv-panel[data-panel="vault"]');
    if (window.STUDY_VAULT) { fn(); return; }
    if (ui.vaultLoading) return;
    ui.vaultLoading = true;
    if (panel) panel.innerHTML = '<div class="review-loading"><div class="loading-cheese">🔐</div><p>正在加载加密资料库…</p><p class="vault-load-hint">资料库含原题与图片，文件较大的课程（如概率论）首次加载约需 1 分钟，完成后会缓存。</p></div>';
    loadScript('data/study/' + SLUG + '.vault.js').then(function () {
      ui.vaultLoading = false;
      if (!window.STUDY_VAULT) { ui.vaultError = '资料库文件为空或未生成。'; }
      fn();
    }).catch(function (err) {
      ui.vaultLoading = false;
      ui.vaultError = err.message || '资料库加载失败';
      fn();
    });
  }
  function renderVault() {
    var panel = $('.rv-panel[data-panel="vault"]');
    if (!panel) return;
    if (ui.vaultError) {
      panel.innerHTML = '<div class="review-error">' + esc(ui.vaultError) + '</div>';
      return;
    }
    if (!window.STUDY_VAULT) {
      panel.innerHTML = '<div class="review-loading"><div class="loading-cheese">🔐</div><p>正在准备资料库…</p></div>';
      return;
    }
    if (!ui.vaultData) {
      var subtle = !!(window.crypto && window.crypto.subtle);
      panel.innerHTML = '<div class="vault-lock">' +
        '<div class="lock-ico">🔐</div>' +
        '<h2>学习通原始资料 · 加密区</h2>' +
        '<p>这里存放任课老师在学习通发布的原始测验题、简答作业题干和课程资料清单，<b>只有输入密码才能解密</b>。解密在本机浏览器完成，密码和内容都不会上传。</p>' +
        '<div class="vault-form"><input id="vaultPwd" type="password" placeholder="输入资料库密码" autocomplete="current-password">' +
        '<button type="button" class="btn" data-vault-unlock>解锁</button></div>' +
        '<div class="vault-msg" id="vaultMsg">' + (subtle ? '' : '当前环境不支持 WebCrypto，请通过 http(s) 打开本页。') + '</div>' +
        '<div class="vault-note">AES-256-GCM · PBKDF2-SHA256 20 万次 · 密码只在本机内存中使用，不上传<br>' +
          '密码提示：<b>本站域名里的班级名</b>（小写字母，不含空格）。' +
          '若提示无效，说明该课资料库已更新，请以站主说明为准。</div>' +
      '</div>';
      var input = document.getElementById('vaultPwd');
      if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') unlockVault(); });
      return;
    }
    var v = ui.vaultData;
    var stats = v.stats || {};
    var works = v.works || [];
    var totalQ = 0, answered = 0;
    works.forEach(function (w) {
      (w.questions || []).forEach(function (q) { totalQ++; if (q.answer) answered++; });
    });
    var worksHtml = works.map(function (w) {
      var qs = w.questions || [];
      if (!qs.length) return '';
      var status = /未交|待批阅|未批阅/.test(w.status || '') ? '<span class="vstatus">' + esc(w.status) + '</span>' : '';
      return '<details class="vault-work"><summary>' + esc(w.title) + status + '<span class="count">' + qs.length + ' 题</span></summary>' +
        qs.map(function (q) {
          var letters = qAnswerLetters(q);
          var optsHtml = '';
          if (q.options && q.options.length) {
            optsHtml = '<ul class="vopts">' + q.options.map(function (o, i) {
              var L = String.fromCharCode(65 + i);
              var hit = letters && letters.indexOf(L) >= 0;
              return '<li class="' + (hit ? 'vcorrect' : '') + '">' + (hit ? '<b>✓</b> ' : '') + richText(optText(o, i)) + '</li>';
            }).join('') + '</ul>';
          }
          var ansHtml;
          if (q.answer) {
            var ansShow = q.type === '判断题' ? q.answer : letters;
            ansHtml = '<span class="vans">正确答案：' +
              (ansShow ? '<b>' + esc(ansShow) + '</b>' : '') +
              (letters ? '' : '<span class="vans-long">' + richText(q.answer) + '</span>') + '</span>';
          } else {
            ansHtml = '<span class="vmissing">答案未公布（作业未提交）</span>';
          }
          var my = q.myAnswer ? '<div class="vmy">我的作答：' + richText(q.myAnswer) + '</div>' : '';
          return '<div class="vault-q" data-qtype="' + esc(q.type || '') + '" data-search="' + esc(searchText((q.stem || '') + ' ' + (q.options || []).join(' ') + ' ' + (q.answer || '') + ' ' + (q.myAnswer || ''))) + '">' +
            '<div class="vq-head"><span class="vq-no">' + esc(q.number) + '</span><span class="vq-type">' + esc(q.type || '') + '</span>' +
            (q.score ? '<span class="vq-score">' + q.score + ' 分</span>' : '') + '</div>' +
            '<p class="vstem">' + richText(q.stem) + '</p>' +
            optsHtml +
            '<div class="vans-row">' + ansHtml + '</div>' + my +
          '</div>';
        }).join('') + '</details>';
    }).join('');
    var mats = (v.materials || []).map(function (m) {
      var icon = /folder/i.test(m.type || '') ? '📁' : (/mp4|m4v|mov/i.test(m.type || '') ? '🎬' : '📄');
      var path = m.path ? '<span class="mpath">' + esc(m.path) + '</span>' : '';
      return '<div class="vault-mat"><span class="ico">' + icon + '</span><div class="meta"><b>' + esc(m.name) + '</b>' + path + '<span>' + esc(m.type || '') + '</span></div>' +
        (m.url ? '<a href="' + esc(m.url) + '" target="_blank" rel="noopener">打开下载页 ↗</a>' : '<span class="rv-pill">文件夹</span>') + '</div>';
    }).join('');
    var statLine = '作业 ' + (stats.works || works.length) + ' 份 · 原题 ' + (stats.questions || totalQ) + ' 道' +
      (stats.answered != null ? '（有答案 ' + stats.answered + '）' : '') +
      ' · 资料 ' + (v.materials || []).length + ' 项';
    panel.innerHTML =
      '<div class="vault-head"><div><b>已解锁 · ' + esc(v.course) + ' · ' + esc(v.teacher) + '</b>' +
        '<p>采集于 ' + esc(v.capturedAt) + ' · ' + esc(statLine) + '</p></div>' +
        '<button type="button" class="btn ghost small" data-vault-lock>锁定并清除</button></div>' +
      '<div class="vault-warn">⚠️ ' + esc(v.notice) + '</div>' +
      '<div class="vault-toolbar"><input id="vaultSearch" type="search" placeholder="搜索原题题干 / 选项 / 答案…">' +
        '<select id="vaultType" aria-label="按题型筛选"><option value="">全部题型</option>' +
        '<option value="单选题">单选题</option><option value="多选题">多选题</option><option value="判断题">判断题</option>' +
        '<option value="填空题">填空题</option><option value="主观题">简答/计算/分录</option></select></div>' +
      '<div id="vaultEmpty" class="vault-empty" hidden>没有找到匹配的原题，试试更短的关键词（如「债券」「期权」）。</div>' +
      '<div class="rv-card"><h2>📝 学习通作业原题</h2>' +
        '<p class="rv-muted" style="margin-top:-6px">按老师发布的作业分组；✓ 标出标准答案，未提交的作业会注明「答案未公布」。点击标题展开。</p>' +
        (worksHtml || '<p class="rv-muted">本课程暂未抓到作业原题。</p>') + '</div>' +
      '<div class="rv-card"><details class="vault-work vault-mats"><summary>📚 课程资料清单<span class="count">' + (v.materials || []).length + ' 项</span></summary>' +
        '<p class="rv-muted" style="padding:10px 16px 0;margin:0">下载链接指向学习通原文件，需要本人登录态；本站不在公网转存教材 PDF。</p>' +
        '<div class="vault-mat-list">' + (mats || '<p class="rv-muted" style="padding:0 16px 14px">暂无资料。</p>') + '</div></details></div>';
    renderMath(panel);
  }
  function b64ToBuf(b64) {
    var bin = atob(b64);
    var buf = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    return buf;
  }
  function unlockVault() {
    var input = document.getElementById('vaultPwd');
    var msg = document.getElementById('vaultMsg');
    var v = window.STUDY_VAULT;
    if (!input || !v) return;
    var pwd = input.value;
    if (!pwd) { if (msg) { msg.textContent = '请输入密码'; msg.className = 'vault-msg'; } return; }
    if (!window.crypto || !window.crypto.subtle) { if (msg) { msg.textContent = '当前环境不支持 WebCrypto，请用 http(s) 打开'; msg.className = 'vault-msg'; } return; }
    if (msg) { msg.textContent = '解密中…（PBKDF2 20 万次）'; msg.className = 'vault-msg ok'; }
    var enc = new TextEncoder();
    window.crypto.subtle.importKey('raw', enc.encode(pwd), 'PBKDF2', false, ['deriveKey']).then(function (baseKey) {
      return window.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: b64ToBuf(v.kdf.salt), iterations: v.kdf.iter, hash: v.kdf.hash },
        baseKey, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (key) {
      return window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBuf(v.iv) }, key, b64ToBuf(v.data));
    }).then(function (pt) {
      ui.vaultData = JSON.parse(new TextDecoder().decode(pt));
      ui.vaultError = '';
      renderVault();
    }).catch(function () {
      if (msg) { msg.textContent = '密码不对，或资料库文件损坏。'; msg.className = 'vault-msg'; }
    });
  }
  function filterVault(q) {
    var input = document.getElementById('vaultSearch');
    var query = (q != null ? q : (input ? input.value : '')).toLowerCase();
    var typeEl = document.getElementById('vaultType');
    var type = typeEl ? typeEl.value : '';
    var visible = 0;
    $all('.vault-work', mainEl).forEach(function (w) {
      if (w.classList.contains('vault-mats')) return;
      var any = false;
      $all('.vault-q', w).forEach(function (el) {
        var qt = el.getAttribute('data-qtype') || '';
        var typeOk = !type || (type === '主观题' ? ['单选题', '多选题', '判断题'].indexOf(qt) < 0 : qt === type);
        var hit = typeOk && (!query || (el.getAttribute('data-search') || '').toLowerCase().indexOf(query) >= 0);
        el.style.display = hit ? '' : 'none';
        if (hit) { any = true; visible++; }
      });
      w.style.display = (any || (!query && !type)) ? '' : 'none';
      if ((query || type) && any) w.open = true;
    });
    var empty = document.getElementById('vaultEmpty');
    if (empty) empty.hidden = (!query && !type) || visible > 0;
  }

  /* ---------- 复习中心目录 ---------- */
  function renderHub() {
    var idx = window.STUDY_INDEX || {};
    var slugs = Object.keys(idx);
    /* 真实内容量：只有原题或资料确实存在，才算「有资料库」 */
    function realQ(m) { return (m.vault_q || m.vault_mcq || 0); }
    function realMats(m) { return m.vault_mats || 0; }
    function isReal(m) { return !!m.hasVault && (realQ(m) > 0 || realMats(m) > 0); }
    var vaultCourses = slugs.filter(function (s) { return isReal(idx[s] || {}); }).length;
    var vaultQs = slugs.reduce(function (a, s) { return a + realQ(idx[s] || {}); }, 0);
    var mats = slugs.reduce(function (a, s) { return a + realMats(idx[s] || {}); }, 0);
    var emptyCount = slugs.filter(function (s) {
      var m = idx[s] || {};
      return !realQ(m) && !realMats(m);
    }).length;
    var cards = slugs.map(function (s) {
      var m = idx[s] || {};
      var tag = '';
      if (isReal(m)) {
        var parts = [];
        if (realQ(m)) parts.push(realQ(m) + ' 道原题');
        if (realMats(m)) parts.push(realMats(m) + ' 项资料');
        tag = '<span class="hub-tag vault">' + parts.join(' + ') + '</span>';
      } else {
        tag = '<span class="hub-tag plain">无老师资料</span>';
      }
      return '<a class="hub-card" href="review.html?course=' + encodeURIComponent(s) + '"' +
        ' data-rich="' + (isReal(m) ? '1' : '0') + '"' +
        ' data-search="' + esc((m.name || '') + ' ' + (m.teacher || '') + ' ' + s) + '">' +
        '<span class="hub-emoji" aria-hidden="true">' + (m.emoji || '📘') + '</span>' +
        '<span class="hub-body">' +
          '<span class="hub-name">' + esc(m.name || s) + (m.status === '样板' ? '<span class="hub-tag sample">样板</span>' : '') + tag + '</span>' +
          '<span class="hub-teacher">' + esc(m.teacher || '老师待补') + '</span>' +
          '<span class="hub-desc">' + esc(m.desc || '') + '</span>' +
        '</span>' +
        '<span class="hub-go">进入 →</span></a>';
    }).join('');
    mainEl.innerHTML =
      '<section class="review-head hub-head">' +
        '<a class="review-back" href="index.html">← 返回课程列表</a>' +
        '<div class="review-title-row">' +
          '<span class="review-emoji" aria-hidden="true">🧀</span>' +
          '<h1 class="review-title">复习中心</h1>' +
          '<span class="review-badge">🧀 全站 ' + slugs.length + ' 门</span>' +
        '</div>' +
        '<p class="review-sub">每门课都配复习指导、知识点整合、分章刷题和大题模板。课程卡片上直接标出可用题量与章节数；老师在平台未上传资料的课程标为「无老师资料」。</p>' +
        '<div class="review-stats">' +
          '<div class="rv-stat"><b>' + slugs.length + '</b><span>门课程复习包</span></div>' +
          '<div class="rv-stat"><b>' + vaultCourses + '</b><span>门含学习通原题</span></div>' +
          '<div class="rv-stat"><b>' + vaultQs + '</b><span>道学习通原题</span></div>' +
          '<div class="rv-stat"><b>' + mats + '</b><span>项课程资料</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="hub-toolbar"><input id="hubSearch" class="kn-search" type="search" placeholder="搜索课程名 / 老师，如「金融」「杨建芳」…">' +
        '<div class="hub-filters" role="group" aria-label="复习中心筛选">' +
          '<button type="button" class="hub-filter active" data-hub-filter="all">全部 ' + slugs.length + '</button>' +
          '<button type="button" class="hub-filter" data-hub-filter="rich">有资料 ' + vaultCourses + '</button>' +
          '<button type="button" class="hub-filter" data-hub-filter="plain">无老师资料 ' + emptyCount + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="hub-grid" id="hubGrid">' + cards + '</div>' +
      '<p class="hub-empty" id="hubEmpty" hidden>没有匹配的课程，换个关键词试试。</p>';
    var input = document.getElementById('hubSearch');
    if (input) {
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        var shown = 0;
        $all('.hub-card', document.getElementById('hubGrid')).forEach(function (card) {
          var hit = !q || (card.getAttribute('data-search') || '').toLowerCase().indexOf(q) >= 0;
          card.style.display = hit ? '' : 'none';
          if (hit) shown++;
        });
        document.getElementById('hubEmpty').hidden = shown > 0;
      });
    }
    /* 按「有资料 / 无老师资料」筛选 */
    var hubFilter = 'all';
    function applyHubFilter() {
      var shown = 0;
      $all('.hub-card', document.getElementById('hubGrid')).forEach(function (card) {
        var rich = card.getAttribute('data-rich') === '1';
        var ok = hubFilter === 'all' || (hubFilter === 'rich' && rich) || (hubFilter === 'plain' && !rich);
        if (!ok) { card.style.display = 'none'; return; }
        var q = input ? input.value.trim().toLowerCase() : '';
        var hitQ = !q || (card.getAttribute('data-search') || '').toLowerCase().indexOf(q) >= 0;
        card.style.display = hitQ ? '' : 'none';
        if (hitQ) shown++;
      });
      var empty = document.getElementById('hubEmpty');
      if (empty) {
        empty.hidden = shown > 0;
        empty.textContent = hubFilter === 'rich'
          ? '没有筛选出带资料的课程。'
          : '没有匹配的课程，换个关键词试试。';
      }
    }
    $all('.hub-filter').forEach(function (b) {
      b.addEventListener('click', function () {
        $all('.hub-filter').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        hubFilter = b.getAttribute('data-hub-filter');
        applyHubFilter();
      });
    });
    document.title = '复习中心 · 未来企业家班学习站';
    var backTop = document.getElementById('backTop');
    if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- 启动 ---------- */
  function init(pack) {
    PACK = pack;
    loadStore();
    initTheme();
    document.title = (pack.meta && pack.meta.name ? pack.meta.name : '课程') + ' · 复习中心 · 未来企业家班学习站';
    var hash = (location.hash || '').replace('#', '');
    if (['guide', 'knowledge', 'practice', 'vault'].indexOf(hash) >= 0) ui.tab = hash;
    if (ui.tab === 'vault' && !(PACK.meta && PACK.meta.hasVault)) ui.tab = 'guide';
    if (!PACK.guide || !PACK.chapters || !PACK.questions) {
      showError('复习包数据不完整，请检查 data/study/' + SLUG + '.js。');
      return;
    }
    loadingEl.hidden = true;
    renderShell();
    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (['guide', 'knowledge', 'practice', 'vault'].indexOf(h) >= 0 && h !== ui.tab) showTab(h);
    });
    var backTop = document.getElementById('backTop');
    if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', function () {
      if (backTop) backTop.classList.toggle('show', window.scrollY > 400);
    });
  }
  function showError(msg) {
    loadingEl.hidden = true;
    errorEl.hidden = false;
    errorEl.textContent = '😵 ' + msg + '——请返回课程列表，或检查数据文件是否已部署。';
  }
  function boot() {
    if (!SLUG) {
      initTheme();
      loadingEl.hidden = true;
      renderHub();
      return;
    }
    if (!META) {
      showError('没有找到课程「' + SLUG + '」的复习包索引。');
      return;
    }
    var s = document.createElement('script');
    s.src = 'data/study/' + SLUG + '.js';
    s.onload = function () {
      var pack = (window.STUDY_PACKS || {})[SLUG];
      if (!pack) { showError('复习包数据加载失败。'); return; }
      init(pack);
    };
    s.onerror = function () { showError('复习包脚本加载失败。'); };
    document.body.appendChild(s);
  }
  boot();
})();