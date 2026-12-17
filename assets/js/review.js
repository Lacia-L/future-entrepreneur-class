/* =========================================================
   复习中心 review.js
   数据：data/study/<slug>.js → window.STUDY_PACKS[slug]
   私密：data/study/<slug>.vault.js → window.STUDY_VAULT（AES-GCM 加密）
   ========================================================= */
(function () {
  'use strict';

  var SLUG = new URLSearchParams(location.search).get('course') || '';
  var BUILD_TAG = '20261217a';
  function withV(u) { return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + BUILD_TAG; }
  var META = (window.STUDY_INDEX || {})[SLUG];
  var PACK = null;
  var STORE_KEY = 'fec-review-' + SLUG;
  var VAULT_AUTH_KEY = 'fec-vault-auth-' + SLUG;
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
    prSelMulti: [],
    prSubmitted: false,
    prSession: { right: 0, wrong: 0 },
    vaultData: null,
    vaultLoading: false,
    vaultError: '',
    vaultAutoTried: false,
    prDirty: false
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
  /* 允许题干/解析里的安全 HTML（p、b、表格、图片等）直接渲染；纯文本则原样转义 */
  var ALLOW_TAGS = /^(p|br|hr|b|strong|i|em|u|s|span|div|ul|ol|li|table|thead|tbody|tr|th|td|img|sub|sup|small|h4|h5|h6|blockquote|code)$/i;
  function htmlRich(s) {
    var raw = String(s == null ? '' : s);
    raw = raw.replace(/\[\[IMG:([^\]]+)\]\]/g, function (m, url) {
      return '<img class="ans-img" src="' + url + '" alt="题目图片" loading="lazy">';
    });
    if (!/<[a-zA-Z\/][^>]*>/.test(raw)) {
      return esc(raw).replace(/\n/g, '<br>');
    }
    var out = raw
      .replace(/<\s*(script|style)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
      .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/javascript:/gi, '');
    out = out.replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g, function (m, close, tag, attrs) {
      tag = String(tag).toLowerCase();
      if (!ALLOW_TAGS.test(tag)) return '';
      if (close) return '</' + tag + '>';
      if (tag === 'br' || tag === 'hr') return '<' + tag + '>';
      if (tag === 'img') {
        var mm = attrs.match(/src\s*=\s*"([^"]*)"/i) || attrs.match(/src\s*=\s*'([^']*)'/i);
        var src = mm ? mm[1] : '';
        if (!/^(https?:\/\/|assets\/|data\/|\.\/)/i.test(src)) return '';
        return '<img class="ans-img" src="' + esc(src) + '" alt="答案图片" loading="lazy">';
      }
      var cm = attrs.match(/class\s*=\s*"([^"]*)"/i);
      return '<' + tag + (cm ? ' class="' + esc(cm[1]) + '"' : '') + '>';
    });
    out = out.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    return out;
  }
  /* ---------- 💬 助教小助手（本机 Key，不经过站点后端） ---------- */
  function aiCfg() {
    return {
      key: (localStorage.getItem('dsKey') || '').trim(),
      api: (localStorage.getItem('askApi') || '').trim().replace(/\/+$/, '')
    };
  }
  function aiQuestionText(q, isShort) {
    var lines = [String(q.stem || q.prompt || '')];
    if (!isShort && q.options && q.options.length) {
      q.options.forEach(function (o, i) { lines.push(String.fromCharCode(65 + i) + '. ' + optText(o, i)); });
    }
    if (!isShort) lines.push('正确答案：' + normAnswer(q.answer));
    if (isShort && q.answer) lines.push('参考答案：' + String(q.answer).replace(/<[^>]+>/g, ''));
    return lines.join('\n');
  }
  function aiSystem(isShort) {
    var base = '你是杭州电子科技大学经管类课程的助教，学生基础很弱（自比小学生），你要用大白话把她讲懂。';
    if (isShort) {
      return base + '请给出完整分步解法，像老师在黑板上写的一样：每一步写清「做什么—为什么这样做—算出什么」，' +
        '公式先写定义式再代数，不跳步；最后用一句话给结论。用 Markdown 小标题分段。';
    }
    return base + '请按四部分讲这道选择题，每部分用小标题：' +
      '① 一句话考点（这题在考什么）；② 为什么选这个（一步一步推，把数字代进去）；' +
      '③ 其他三个选项错在哪（逐个点名，说清错在哪个概念）；④ 记一句（一句口诀）。' +
      '不要重复题干，不要客套，直接开讲。';
  }
  function aiMd(s) {
    var raw = String(s || '');
    var lines = raw.split(/\r?\n/), out = [], buf = [];
    function inline(x) {
      x = esc(x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'));
      x = x.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      x = x.replace(/`([^`]+)`/g, '<code>$1</code>');
      return x;
    }
    function flush() { if (buf.length) { out.push('<p>' + buf.join('<br>') + '</p>'); buf = []; } }
    lines.forEach(function (ln) {
      var s2 = ln.replace(/\s+$/, '');
      if (!s2.trim()) { flush(); return; }
      var h = s2.match(/^#{1,4}\s*(.+)$/);
      if (h) { flush(); out.push('<h5>' + inline(h[1]) + '</h5>'); return; }
      var li = s2.match(/^\s*[-*·]\s+(.+)$/);
      if (li) { flush(); out.push('<div class="ai-li">· ' + inline(li[1]) + '</div>'); return; }
      var ol = s2.match(/^\s*\d+[.、)]\s+(.+)$/);
      if (ol) { flush(); out.push('<div class="ai-li">' + inline(s2) + '</div>'); return; }
      buf.push(inline(s2));
    });
    flush();
    return out.join('');
  }
  function aiCacheKey(q) { return 'aiExp-' + SLUG + '-' + q.id; }
  function aiCardHTML(q) {
    var cached = '';
    try { cached = localStorage.getItem(aiCacheKey(q)) || ''; } catch (e) {}
    return '<div class="ai-assist" data-ai-for="' + esc(q.id) + '">' +
      '<button type="button" class="btn small ai-btn" data-act="ai-ask">💬 让助教讲讲这道题</button>' +
      '<div class="ai-meta">没看懂就点它，助教会把这题拆开讲（需先填一次 DeepSeek Key，只存本机）</div>' +
      '<div class="ai-out"' + (cached ? '' : ' hidden') + '>' + (cached || '') + '</div>' +
      '</div>';
  }
  function aiFetchExplain(text, isShort) {
    var cfg = aiCfg();
    var body, url, headers = { 'Content-Type': 'application/json' };
    if (cfg.key) {
      url = 'https://api.deepseek.com/chat/completions';
      headers['Authorization'] = 'Bearer ' + cfg.key;
      body = JSON.stringify({
        model: 'deepseek-chat',
        temperature: 0.2,
        max_tokens: 2500,
        messages: [{ role: 'system', content: aiSystem(isShort) }, { role: 'user', content: '题目：\n' + text.slice(0, 1800) }]
      });
    } else if (cfg.api) {
      url = cfg.api + '/solve';
      body = JSON.stringify({ text: text, course: '', type: isShort ? '简答题' : '选择题' });
    } else {
      return Promise.reject(new Error('NO_KEY'));
    }
    return fetch(url, { method: 'POST', headers: headers, body: body }).then(function (r) {
      return r.json().then(function (d) {
        if (!r.ok) throw new Error((d && d.error && (d.error.message || d.error)) || ('HTTP ' + r.status));
        var c = cfg.key
          ? (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content)
          : (d.answer || d.content || '');
        if (!c) throw new Error('模型没有返回内容');
        return c;
      });
    });
  }
  function runAiExplain(cardEl) {
    var q = currentQuestion();
    if (!q || !cardEl) return;
    var isShort = ui.prType === 'short';
    var out = cardEl.querySelector('.ai-out');
    var btn = cardEl.querySelector('[data-act="ai-ask"]');
    if (!out) return;
    out.hidden = false;
    var cfg = aiCfg();
    if (!cfg.key && !cfg.api) {
      out.className = 'ai-out is-err';
      out.innerHTML = '<p><b>还差一步：填一次 DeepSeek Key</b>（只存在这台设备，刷新也记得）。</p>' +
        '<div class="ai-key-row"><input type="password" class="ai-key-input" placeholder="sk-... 粘贴 DeepSeek Key">' +
        '<button type="button" class="btn small" data-act="ai-save-key">保存并讲这题</button></div>' +
        '<p class="ai-tip">也可以填自己的代理地址（Worker 域名）到下面这格，二选一即可。</p>' +
        '<div class="ai-key-row"><input type="text" class="ai-api-input" placeholder="https://xxx.workers.dev（可选）">' +
        '<button type="button" class="btn small ghost" data-act="ai-save-api">保存代理</button></div>';
      return;
    }
    var cached = '';
    try { cached = localStorage.getItem(aiCacheKey(q)) || ''; } catch (e) {}
    if (cached && out.innerHTML === cached) { return; }
    btn.disabled = true;
    out.className = 'ai-out';
    out.innerHTML = '<div class="ai-loading">助教正在写讲解…（一般 5–15 秒）</div>';
    aiFetchExplain(aiQuestionText(q, isShort), isShort).then(function (md) {
      var html = aiMd(md);
      out.innerHTML = '<div class="ai-head">💬 助教讲解</div>' + html;
      try { localStorage.setItem(aiCacheKey(q), out.innerHTML); } catch (e) {}
      if (window.renderMathInElement) {
        try { window.renderMathInElement(out, { delimiters: [{ left: '\\(', right: '\\)' }, { left: '\\[', right: '\\]' }] }); } catch (e) {}
      }
      btn.disabled = false;
      btn.textContent = '💬 再讲一次';
    }).catch(function (e) {
      out.className = 'ai-out is-err';
      out.innerHTML = '<p>讲解失败：' + esc(e.message || '网络错误') + '</p><p class="ai-tip">常见原因：Key 填错、余额不足、或网络被拦。改好 Key 再点一次即可。</p>';
      btn.disabled = false;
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
        store.view = d.view || null;
      }
    } catch (e) {}
  }
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }
  /* 刷题视图进度（模式/章节/题号）本地保存；随机 20 题不保留进度 */
  function persistView() {
    if (ui.prMode === 'random') { delete store.view; saveStore(); return; }
    store.view = { prMode: ui.prMode, prChapter: ui.prChapter, prType: ui.prType, prIdx: ui.prIdx };
    saveStore();
  }
  function mcqStats() {
    var total = allMcqPool().length;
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
  function renderShell() {
    var stats = mcqStats();
    var vaultStats = (PACK.meta && PACK.meta.vaultStats) || {};
    var totalPoints = (PACK.chapters || []).reduce(function (a, c) { return a + (c.points || []).length; }, 0);
    var totalFormulas = (PACK.formulas || []).length || (PACK.chapters || []).reduce(function (a, c) { return a + (c.formulas || []).length; }, 0);
    var stat4, stat4Label;
    if (vaultStats.mcq) { stat4 = '+ ' + vaultStats.mcq; stat4Label = '学习通原题（加密）'; }
    else if (vaultStats.materials) { stat4 = vaultStats.materials + ' 项'; stat4Label = '课程资料（加密）'; }
    else if (totalFormulas) { stat4 = num(totalFormulas); stat4Label = '公式卡片'; }
    else { stat4 = num(totalPoints); stat4Label = '知识点'; }
    var html =
      '<section class="review-head">' +
        '<a class="review-back" href="index.html">← 返回课程列表</a>' +
        '<div class="review-title-row">' +
          '<span class="review-emoji" aria-hidden="true">' + (PACK.meta.emoji || '📘') + '</span>' +
          '<h1 class="review-title">' + esc(PACK.meta.name) + ' · 复习中心</h1>' +
          '<span class="review-badge">🧀 ' + (META && META.status ? esc(META.status) + ' · ' : '') + esc((META && META.updated) || '2026-11-27') + '</span>' +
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
        ((PACK.meta && PACK.meta.hasVault) ? tabBtn('vault', '🔐 资料库') : '') +
      '</nav>' +
      '<div class="rv-panel" data-panel="guide"></div>' +
      '<div class="rv-panel" data-panel="knowledge"></div>' +
      '<div class="rv-panel" data-panel="practice"></div>' +
      '<div class="rv-panel" data-panel="vault"></div>';
    mainEl.innerHTML = html;
    mainEl.addEventListener('click', onMainClick);
    mainEl.addEventListener('change', onMainChange);
    mainEl.addEventListener('input', onMainInput);
    mainEl.addEventListener('keydown', onMainKeydown);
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
        persistView();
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
    if (prevBtn) { knStep(-1); return; }
    var nextBtn = e.target.closest('[data-kn-next]');
    if (nextBtn) { knStep(1); return; }

    /* 刷题 */
    var modeBtn = e.target.closest('.pr-mode');
    if (modeBtn) {
      ui.prMode = modeBtn.getAttribute('data-mode');
      buildPracticeList();
      renderPracticeBody();
      renderPracticeNav();
      syncModeBar();
      persistView();
      return;
    }
    var opt = e.target.closest('.q-opt');
    if (opt && !ui.prSubmitted) {
      var cur = currentQuestion();
      var curAns = cur ? answerOf(cur) : '';
      var ltr = opt.getAttribute('data-opt');
      if (curAns.length > 1) {
        var pos = ui.prSelMulti.indexOf(ltr);
        if (pos >= 0) ui.prSelMulti.splice(pos, 1); else ui.prSelMulti.push(ltr);
        renderPracticeBody();
        return;
      }
      ui.prSel = ltr;
      submitAnswer();
      return;
    }
    var act = e.target.closest('[data-act]');
    if (act) {
      var a = act.getAttribute('data-act');
      if (a === 'goto') gotoQuestion(parseInt(act.getAttribute('data-idx'), 10) || 0);
      else if (a === 'jump-go') {
        var jn = document.getElementById('prJumpNum');
        var jv = parseInt(jn && jn.value, 10);
        if (!isNaN(jv)) gotoQuestion(jv - 1);
      }
      else if (a === 'submit') submitAnswer();
      else if (a === 'next') nextQuestion();
      else if (a === 'prev') prevQuestion();
      else if (a === 'restart') { ui.prIdx = 0; ui.prSel = null; ui.prSelMulti = []; ui.prSubmitted = false; ui.prSession = { right: 0, wrong: 0 }; renderPracticeBody(); renderPracticeNav(); persistView(); }
      else if (a === 'reset') resetProgress();
      else if (a === 'ai-ask') { runAiExplain(e.target.closest('.ai-assist')); }
      else if (a === 'ai-save-key') {
        var ki = e.target.closest('.ai-assist').querySelector('.ai-key-input');
        var kv = (ki && ki.value || '').trim();
        if (kv) { try { localStorage.setItem('dsKey', kv); } catch (er) {} }
        runAiExplain(e.target.closest('.ai-assist'));
      }
      else if (a === 'ai-save-api') {
        var ai2 = e.target.closest('.ai-assist').querySelector('.ai-api-input');
        var av = (ai2 && ai2.value || '').trim();
        if (av) { try { localStorage.setItem('askApi', av); } catch (er) {} }
        runAiExplain(e.target.closest('.ai-assist'));
      }
      else if (a === 'grade') {
        var g = act.getAttribute('data-grade');
        var q = currentQuestion();
        if (q) { store.short[q.id] = g; saveStore(); renderPracticeBody(); renderPracticeNav(); }
      }
      return;
    }
    if (e.target.closest('[data-vault-lock]')) {
      ui.vaultData = null;
      ui.vaultError = '';
      ui.vaultAutoTried = false;
      forgetVaultPw();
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
      renderPracticeNav();
      persistView();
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

  function onMainKeydown(e) {
    if (e.target && e.target.id === 'prJumpNum' && (e.key === 'Enter' || e.keyCode === 13)) {
      e.preventDefault();
      var n = parseInt(e.target.value, 10);
      if (!isNaN(n)) gotoQuestion(n - 1);
    }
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
      return '<details class="tpl"' + (i === 0 ? ' open' : '') + '>' +
        '<summary>' + esc(t.name) + '</summary>' +
        '<div class="tpl-body">' +
          '<p class="tpl-when">什么时候用：' + esc(t.when) + '</p>' +
          '<ol class="tpl-steps">' + (t.steps || []).map(function (s) { return '<li>' + escKeepMath(s) + '</li>'; }).join('') + '</ol>' +
          (t.example ? '<div class="tpl-example">例：' + escKeepMath(t.example) + '</div>' : '') +
        '</div></details>';
    }).join('');
    var pitfalls = (g.pitfalls || []).map(function (p) {
      return '<div class="pitfall"><h4>' + esc(p.title) + '</h4><p>' + escKeepMath(p.body) + '</p></div>';
    }).join('');
    var plan = (g.plan || []).map(function (p) {
      return '<div class="plan-item"><h4>' + esc(p.phase) + '</h4>' +
        '<ul>' + (p.tasks || []).map(function (t) { return '<li>' + escKeepMath(t) + '</li>'; }).join('') + '</ul>' +
        (p.goal ? '<div class="plan-goal">🎯 ' + esc(p.goal) + '</div>' : '') + '</div>';
    }).join('');
    var vaultStats = (PACK.meta && PACK.meta.vaultStats) || {};
    panel.innerHTML =
      '<div class="guide-hero">' +
        '<div class="guide-quote"><span class="q-mark">“</span><p>' + esc(g.oneLiner || '') + '</p></div>' +
        '<div class="rv-card guide-overview"><h2>课程画像</h2><p>' + esc(g.overview || '') + '</p></div>' +
      '</div>' +
      '<div class="rv-card"><h2>🗺️ ' + PACK.chapters.length + ' 章复习地图</h2>' +
        '<table class="chapter-table"><thead><tr><th>章节 / 考法</th><th>权重</th><th>为什么重要</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<div class="chapter-mobile">' + mobileRows + '</div>' +
      '</div>' +
      '<div class="rv-card"><h2>🧮 大题 / 公式模板</h2><div class="template-list">' + templates + '</div></div>' +
      '<div class="rv-card"><h2>⚠️ 最容易踩的 ' + (g.pitfalls || []).length + ' 个坑</h2><div class="pitfall-grid">' + pitfalls + '</div></div>' +
      '<div class="rv-card"><h2>🗓️ 三周复习安排</h2><div class="plan-list">' + plan + '</div>' +
        '<div class="guide-last">' + esc(g.lastWords || '') + '</div></div>' +
      ((PACK.meta && PACK.meta.hasVault)
        ? ((vaultStats.mcq || vaultStats.short)
          ? '<div class="rv-card rv-muted">📌 学习通原题共 ' + (vaultStats.mcq || 0) + ' 道客观题、' + (vaultStats.short || 0) + ' 道主观题，加密放在「🔐 资料库」：<b>密码每台设备只需输入一次</b>，解锁后自动并入「✏️ 刷题」与错题本；老师课件等资料清单也在资料库。</div>'
          : '<div class="rv-card rv-muted">📌 老师在学习通发布的课程资料已加密放在「🔐 资料库」，密码见交付说明。</div>')
        : '<div class="rv-card rv-muted">📌 本课程公开区由站内课程资料与学习通章节大纲整理；题目为同考点练习，不含老师原始测验。复习时以任课教师要求为准。</div>');
    renderMath(panel);
  }

  /* ---------- 知识点 ---------- */
  function chapterData(n) {
    return (PACK.chapters || []).filter(function (c) { return c.index === n; })[0];
  }
  function knStep(dir) {
    var arr = PACK.chapters || [];
    var pos = -1;
    for (var i = 0; i < arr.length; i++) { if (arr[i].index === ui.knChapter) { pos = i; break; } }
    if (pos < 0) pos = 0;
    var np = Math.max(0, Math.min(arr.length - 1, pos + dir));
    ui.knChapter = arr[np] ? arr[np].index : 1;
    ui.knQuery = '';
    renderKnowledge();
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
        '<button type="button" class="btn ghost small" data-kn-prev ' + (c === PACK.chapters[0] ? 'disabled' : '') + '>← 上一章</button>' +
        '<span class="rv-muted">第 ' + c.index + ' 章 · 目录第 ' + ((PACK.chapters.indexOf(c)) + 1) + ' / ' + PACK.chapters.length + ' 篇</span>' +
        '<button type="button" class="btn ghost small" data-kn-next ' + (c === PACK.chapters[PACK.chapters.length - 1] ? 'disabled' : '') + '>下一章 →</button>' +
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
  function allMcqPool() {
    return (PACK.questions.mcq || []).concat(vaultPool().mcq);
  }
  function buildPracticeList(keepIdx) {
    var mcq = allMcqPool();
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
      ui.prList = (PACK.questions.short || []).concat(vaultPool().short); ui.prType = 'short';
    }
    if (!keepIdx) { ui.prIdx = 0; }
    ui.prSel = null; ui.prSelMulti = []; ui.prSubmitted = false;
  }
  function currentQuestion() { return ui.prList[ui.prIdx]; }
  function renderPractice() {
    var panel = $('.rv-panel[data-panel="practice"]');
    if (!panel) return;
    maybeAutoUnlock();
    if (!ui.prList.length || ui.prDirty) buildPracticeList(true);
    if (ui.prIdx >= ui.prList.length) ui.prIdx = Math.max(0, ui.prList.length - 1);
    ui.prDirty = false;
    var stats = mcqStats();
    var vp = vaultPool();
    var vaultNote = '';
    if (PACK.meta && PACK.meta.hasVault) {
      if (ui.vaultData) {
        vaultNote = '<span class="pr-vault-note ok">✅ 学习通原题已并入刷题：客观 ' + vp.mcq.length + ' · 主观 ' + vp.short.length + '（本机已解锁）</span>';
      } else {
        vaultNote = '<button type="button" class="btn ghost small" data-jump="vault">🔒 学习通原题已加密 · 去解锁（本机只需输一次，解锁后并入刷题与错题本）</button>';
      }
    }
    var modes = [
      ['all', '全部顺序'], ['random', '随机 20 题'], ['chapter', '按章练习'], ['wrong', '错题本']
    ].concat((PACK.questions.short || []).length ? [['short', '简答专项']] : []).map(function (m) {
      return '<button type="button" class="pr-mode' + (ui.prMode === m[0] ? ' active' : '') + '" data-mode="' + m[0] + '">' + m[1] + '</button>';
    }).join('');
    var chapterSelect = '';
    if (ui.prMode === 'chapter') {
      var poolForCount = allMcqPool();
      chapterSelect = '<select id="prChapter" aria-label="选择章节">' +
        (PACK.chapters || []).map(function (c) {
          var n = poolForCount.filter(function (q) { return q.chapter === c.index; }).length;
          return '<option value="' + c.index + '"' + (c.index === ui.prChapter ? ' selected' : '') + '>第' + c.index + '章 ' + esc(c.title) + '（' + n + ' 题）</option>';
        }).join('') + '</select>';
    }
    panel.innerHTML =
      '<div class="pr-toolbar"><div class="pr-modes">' + modes + '</div>' +
        '<div class="pr-subbar">' + chapterSelect + vaultNote +
          '<div class="pr-progress">已做 <b>' + stats.done + '</b>/' + stats.total + ' · 正确率 <b>' + pct(stats.right, stats.done) + '%</b> · 错题 <b>' + stats.wrong + '</b></div>' +
          '<button type="button" class="btn ghost small" data-act="reset">清空记录</button>' +
        '</div></div>' +
      '<div id="prNav"></div>' +
      '<div id="practiceBody"></div>';
    renderPracticeBody();
    renderPracticeNav();
  }
  function navState(q) {
    if (!q) return '';
    if (ui.prType === 'short') return store.short[q.id] || '';
    var a = store.answered[q.id];
    if (!a) return '';
    return a.ok ? 'ok' : 'bad';
  }
  function renderPracticeNav() {
    var box = document.getElementById('prNav');
    if (!box) return;
    var total = ui.prList.length;
    if (!total) { box.innerHTML = ''; return; }
    var cur = Math.min(ui.prIdx, total - 1);
    var done = 0;
    var btns = ui.prList.map(function (q, i) {
      var st = navState(q);
      if (st) done++;
      var cls = 'qn-btn' + (st ? ' qn-' + st : '') + (i === ui.prIdx ? ' qn-cur' : '');
      return '<button type="button" class="' + cls + '" data-act="goto" data-idx="' + i + '" title="跳到第 ' + (i + 1) + ' 题">' + (i + 1) + '</button>';
    }).join('');
    var legend = ui.prType === 'short'
      ? '<i class="qn-dot qn-ok"></i>已掌握 <i class="qn-dot qn-bad"></i>还要再看 <i class="qn-dot"></i>没看过'
      : '<i class="qn-dot qn-ok"></i>做对 <i class="qn-dot qn-bad"></i>做错 <i class="qn-dot"></i>没做';
    box.innerHTML =
      '<div class="pr-nav">' +
        '<div class="pr-nav-head">' +
          '<span class="pr-nav-title">🧭 题号导航</span>' +
          '<span class="pr-nav-tip">直接点题号就能跳到任意一题 · ' + legend + '</span>' +
          '<span class="pr-nav-jump">跳到第 <input id="prJumpNum" type="number" min="1" max="' + total + '" value="' + (cur + 1) + '" inputmode="numeric" aria-label="跳转到第几题"> 题 ' +
            '<button type="button" class="btn ghost small" data-act="jump-go">跳转</button></span>' +
          '<span class="pr-nav-stat">本组 ' + total + ' 题 · 已做 ' + done + ' · 当前第 ' + (cur + 1) + ' 题</span>' +
        '</div>' +
        '<div class="pr-nav-grid">' + btns + '</div>' +
      '</div>';
  }
  function gotoQuestion(i) {
    var total = ui.prList.length;
    if (!total) return;
    i = Math.max(0, Math.min(total - 1, i));
    ui.prIdx = i;
    ui.prSel = null;
    ui.prSelMulti = [];
    ui.prSubmitted = false;
    renderPracticeBody();
    renderPracticeNav();
    persistView();
    try {
      var body = document.getElementById('practiceBody');
      if (body && body.scrollIntoView) body.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {}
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
  function mcqCardHTML(q) {
    var total = ui.prList.length;
    var idx = ui.prIdx;
    var allAns = answerOf(q);
    var isMulti = allAns.length > 1;
    var ans = isMulti ? allAns : normAnswer(q.answer);
    var opts = (q.options || []).map(function (o, i) {
      var letter = String.fromCharCode(65 + i);
      var extra = '';
      var pickedNow = isMulti ? ui.prSelMulti.indexOf(letter) >= 0 : (ui.prSel === letter);
      if (ui.prSubmitted) {
        if (ans.indexOf(letter) >= 0) extra = ' correct';
        else if (pickedNow) extra = ' wrong';
      } else if (pickedNow) extra = ' picked';
      return '<button type="button" class="q-opt' + extra + '" data-opt="' + letter + '"' + (ui.prSubmitted ? ' disabled' : '') + '>' +
        '<span class="letter">' + letter + '</span><span>' + richText(optText(o, i)) + '</span></button>';
    }).join('');
    var pickedText = isMulti ? ui.prSelMulti.slice().sort().join('') : ui.prSel;
    var correct = ui.prSubmitted && (isMulti ? pickedText === ans.split('').sort().join('') : ui.prSel === ans);
    var res = '';
    if (ui.prSubmitted) {
      res = '<div class="q-result show ' + (correct ? 'ok' : 'bad') + '">' +
        '<h4>' + (correct ? '✅ 答对了' : '❌ 选错了，正确答案是 ' + ans + '（你选了 ' + (pickedText || '—') + '）') + '</h4>' +
        '<div class="q-explain">' + htmlRich(q.explain || explainFor(q)) + '</div>' +
        (q.tip ? '<div class="q-tip">💡 ' + escKeepMath(q.tip) + '</div>' : '') +
        '</div>';
    }
    return '<div class="q-card">' +
      '<div class="q-top">' +
        '<span class="q-chip">' + (q.chapter != null ? '第' + q.chapter + '章 · ' + esc(chapterTitle(q.chapter)) : '学习通原题') + '</span>' +
        (q.difficulty ? '<span class="q-chip diff-' + esc(q.difficulty) + '">' + esc(q.difficulty) + '</span>' : '') +
        (q.tags || []).slice(0, 2).map(function (t) { return '<span class="q-chip">' + esc(t) + '</span>'; }).join('') +
        (function () { var prev = store.answered[q.id]; return (prev && !ui.prSubmitted) ? '<span class="q-chip ' + (prev.ok ? 'q-prev-ok' : 'q-prev-bad') + '">' + (prev.ok ? '上次 ✅ 做对' : '上次 ❌ 做错') + '</span>' : ''; })() +
        '<span class="q-index">第 ' + (idx + 1) + ' / ' + total + ' 题</span>' +
      '</div>' +
      '<div class="q-stem">' + htmlRich(q.stem) + '</div>' +
      (ui.prSubmitted ? '' : (isMulti
        ? '<p class="q-hint-inline">多选题：把对的都点上，再按下面的「提交答案」。</p>'
        : '<p class="q-hint-inline">点选项立即判分，答案和解析就在下面。</p>')) +
      '<div class="q-options' + (isMulti ? ' multi' : '') + '">' + opts + '</div>' +
      ((isMulti && !ui.prSubmitted) ? '<div class="q-submit-row"><button type="button" class="btn q-next" data-act="submit">提交答案</button></div>' : '') +
      res +
      aiCardHTML(q) +
      '<div class="q-actions">' +
        '<button type="button" class="btn ghost small" data-act="prev"' + (idx === 0 ? ' disabled' : '') + '>← 上一题</button>' +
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
        '<ol class="short-steps">' + (q.steps || []).map(function (s) { return '<li>' + htmlRich(s) + '</li>'; }).join('') + '</ol>' +
        (q.answer ? '<div class="short-final">结论：' + htmlRich(q.answer) + '</div>' : '') +
        (q.pitfalls && q.pitfalls.length ? '<div class="short-pit">易错：' + q.pitfalls.map(escKeepMath).join('；') + '</div>' : '') +
        '<div class="self-grade">' +
          '<button type="button" class="btn small' + (grade === 'ok' ? '' : ' ghost') + '" data-act="grade" data-grade="ok">✅ 掌握了</button>' +
          '<button type="button" class="btn small' + (grade === 'review' ? '' : ' ghost') + '" data-act="grade" data-grade="review">🔁 还要再看</button>' +
        '</div></div>';
    return '<div class="q-card">' +
      '<div class="q-top">' +
        '<span class="q-chip">' + (q.chapter != null ? '第' + q.chapter + '章 · ' + esc(chapterTitle(q.chapter)) : '学习通原题') + '</span>' +
        '<span class="q-chip">简答 / 推导</span>' +
        (grade ? '<span class="q-chip">' + (grade === 'ok' ? '已掌握' : '待复习') + '</span>' : '') +
        '<span class="q-index">第 ' + (idx + 1) + ' / ' + total + ' 题</span>' +
      '</div>' +
      '<h3 style="margin:0 0 10px;font-size:16px">' + esc(q.title || '计算题') + '</h3>' +
      '<div class="short-prompt">' + htmlRich(q.prompt) + '</div>' +
      '<textarea class="short-input" placeholder="可以先在草稿区写要点 / 算式，参考答案就在下面（只存在本机）">' + esc(store.ownShort[q.id] || '') + '</textarea>' +
      aiCardHTML(q) +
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
    var allAns = answerOf(q);
    var isMulti = allAns.length > 1;
    var ans = allAns;
    var picked = isMulti ? ui.prSelMulti.slice().sort().join('') : ui.prSel;
    if (!picked) return;
    var correct = isMulti ? (picked === ans.split('').sort().join('')) : (picked === ans);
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
    persistView();
    renderPracticeBody();
    renderPracticeNav();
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
    ui.prSelMulti = [];
    ui.prSubmitted = false;
    renderPracticeBody();
    renderPracticeNav();
    persistView();
  }
  function prevQuestion() {
    if (ui.prIdx === 0) return;
    ui.prIdx--;
    ui.prSel = null;
    ui.prSelMulti = [];
    ui.prSubmitted = false;
    renderPracticeBody();
    renderPracticeNav();
    persistView();
  }
  function resetProgress() {
    if (!window.confirm('清空本课程的做题记录和错题本？此操作不可恢复。')) return;
    store = { answered: {}, wrong: [], short: {}, ownShort: {}, view: null };
    saveStore();
    ui.prSession = { right: 0, wrong: 0 };
    ui.prIdx = 0; ui.prSel = null; ui.prSelMulti = []; ui.prSubmitted = false;
    if (ui.prMode === 'wrong') buildPracticeList();
    renderPractice();
  }

  /* ---------- 学习通原题（加密）并入刷题 ---------- */
  function storedVaultPw() {
    try {
      var d = JSON.parse(localStorage.getItem(VAULT_AUTH_KEY) || 'null');
      return (d && d.pw) || '';
    } catch (e) { return ''; }
  }
  function rememberVaultPw(pw) {
    try { localStorage.setItem(VAULT_AUTH_KEY, JSON.stringify({ pw: pw, ts: Date.now() })); } catch (e) {}
  }
  function forgetVaultPw() {
    try { localStorage.removeItem(VAULT_AUTH_KEY); } catch (e) {}
  }
  function ensureVaultData() {
    if (window.STUDY_VAULT) return Promise.resolve();
    return loadScript(withV('data/study/' + SLUG + '.vault.js'));
  }
  function decryptVault(pwd) {
    var v = window.STUDY_VAULT;
    if (!v) return Promise.reject(new Error('vault not loaded'));
    if (!window.crypto || !window.crypto.subtle) return Promise.reject(new Error('no webcrypto'));
    var enc = new TextEncoder();
    return window.crypto.subtle.importKey('raw', enc.encode(pwd), 'PBKDF2', false, ['deriveKey']).then(function (baseKey) {
      return window.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: b64ToBuf(v.kdf.salt), iterations: v.kdf.iter, hash: v.kdf.hash },
        baseKey, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (key) {
      return window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBuf(v.iv) }, key, b64ToBuf(v.data));
    }).then(function (pt) {
      return JSON.parse(new TextDecoder().decode(pt));
    });
  }
  function normStem(s) {
    return String(s || '').toLowerCase().replace(/\[\[img:[^\]]*\]\]/g, '图')
      .replace(/[\s，。；：、（）()【】\[\]“”‘’“”?？!！.\-—_·<>《》&;]/g, '');
  }
  var _patchMap = null;
  function explainPatch(stem) {
    if (_patchMap === null) {
      _patchMap = {};
      var arr = (window.STUDY_EXPLAIN_PATCH && window.STUDY_EXPLAIN_PATCH[SLUG]) || [];
      arr.forEach(function (it) { if (it && it.s) _patchMap[normStem(it.s)] = it.h || ''; });
    }
    return _patchMap[normStem(stem)] || '';
  }
  var _patchIdMap = null;
  function patchEntryFor(q) {
    if (_patchIdMap === null) {
      _patchIdMap = {};
      var arr = (window.STUDY_EXPLAIN_PATCH && window.STUDY_EXPLAIN_PATCH[SLUG]) || [];
      arr.forEach(function (it) { if (it && it.id) _patchIdMap[it.id] = it; });
    }
    return (q && q.id && _patchIdMap[q.id]) || null;
  }
  function explainFor(q) {
    var e = patchEntryFor(q);
    return (e && e.h) || explainPatch(q && q.stem);
  }
  function answerOf(q) {
    var e = patchEntryFor(q);
    if (e && e.a) return e.a;
    return qAnswerLetters({ answer: q.answer, options: q.options }) || normAnswer(q.answer);
  }

  function publicStemSet() {
    var set = {};
    (PACK.questions.mcq || []).forEach(function (q) { var k = normStem(q.stem); if (k) set[k] = 1; });
    (PACK.questions.short || []).forEach(function (q) { var k = normStem(q.prompt); if (k) set[k] = 1; });
    return set;
  }
  function vaultChapterOf(title) {
    var hints = (PACK.meta && PACK.meta.vaultChapterHints) || [];
    for (var i = 0; i < hints.length; i++) {
      if ((title || '').indexOf(hints[i].kw) >= 0) return hints[i].ch;
    }
    return null;
  }
  function optLetter(i) { return String.fromCharCode(65 + i) + '. '; }
  function vaultPool() {
    if (!ui.vaultData) return { mcq: [], short: [] };
    var mcq = [], shorts = [];
    var seen = publicStemSet();
    (ui.vaultData.works || []).forEach(function (w, wi) {
      var ch = vaultChapterOf(w.title);
      (w.questions || []).forEach(function (q, qi) {
        if (!q || !q.stem) return;
        var ns = normStem(q.stem);
        if (ns && seen[ns]) return; /* 与公开题相同（如已并入公开区的原题），不重复并入 */
        var t = q.type || '';
        var opts = (q.options || []).map(function (o) { return String(o); });
        var isJudge = t.indexOf('判断') >= 0;
        if (isJudge && opts.length !== 2) opts = ['对', '错'];
        var id = 'v' + wi + '-' + qi;
        var pe = patchEntryFor({ id: id });
        var letters = (pe && pe.a) || qAnswerLetters({ answer: q.answer, options: opts });
        var tag = '学习通 · ' + (w.title || '原题');
        if (letters && letters.length >= 1 && opts.length >= 2 &&
            String.fromCharCode(64 + opts.length) >= letters.charAt(letters.length - 1)) {
          mcq.push({
            id: id, chapter: ch, difficulty: '原题', tags: [tag],
            stem: String(q.stem), options: opts, answer: letters,
            explain: '', tip: '学习通原题 · ' + (w.title || '作业')
          });
          return;
        }
        var steps = [];
        if (q.answer) steps.push('参考答案：' + String(q.answer));
        if (q.myAnswer) {
          var lines = String(q.myAnswer).split('\n').filter(function (ln) { return ln.trim(); });
          if (lines.length) {
            steps.push('我的学习通作答：' + lines[0]);
            for (var li = 1; li < lines.length; li++) steps.push(lines[li]);
          }
        }
        if (!q.answer) steps.push('老师未公布参考答案，请对照教材与课件自评。');
        shorts.push({
          id: id, chapter: ch,
          title: (w.title || '学习通作业') + ' · ' + (t || '题目') + (q.number != null ? ' ' + q.number : ''),
          prompt: String(q.stem) + (opts.length ? '\n' + opts.map(function (o, i) { return optLetter(i) + optText(o, i); }).join('\n') : ''),
          steps: steps, answer: '', pitfalls: [], tags: [tag]
        });
      });
    });
    return { mcq: mcq, short: shorts };
  }
  function maybeAutoUnlock() {
    if (!PACK || !PACK.meta || !PACK.meta.hasVault) return;
    if (ui.vaultData || ui.vaultAutoTried || ui.vaultLoading) return;
    var pw = storedVaultPw();
    if (!pw) return;
    ui.vaultAutoTried = true;
    ensureVaultData().then(function () { return decryptVault(pw); }).then(function (data) {
      ui.vaultData = data;
      ui.prDirty = true;
      if (ui.tab === 'practice') renderPractice();
      else if (ui.tab === 'vault') renderVault();
    }).catch(function () {
      forgetVaultPw(); /* 密码失效则清除记忆，回落为手动输入 */
    });
  }

  /* ---------- 资料库 ---------- */
  function ensureVaultThen(fn) {
    var panel = $('.rv-panel[data-panel="vault"]');
    if (window.STUDY_VAULT) { fn(); return; }
    if (ui.vaultLoading) return;
    ui.vaultLoading = true;
    if (panel) panel.innerHTML = '<div class="review-loading"><div class="loading-cheese">🔐</div><p>正在加载加密资料库…</p><p class="vault-load-hint">资料库含原题与图片，文件较大的课程（如概率论）首次加载约需 1 分钟，完成后会缓存。</p></div>';
    loadScript(withV('data/study/' + SLUG + '.vault.js')).then(function () {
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
      var savedPw = storedVaultPw();
      if (savedPw && window.STUDY_VAULT && window.crypto && window.crypto.subtle) {
        panel.innerHTML = '<div class="review-loading"><div class="loading-cheese">🔓</div><p>正在用本机保存的密码自动解锁…</p></div>';
        decryptVault(savedPw).then(function (data) {
          ui.vaultData = data;
          ui.prDirty = true;
          renderVault();
        }).catch(function () {
          forgetVaultPw();
          renderVault();
        });
        return;
      }
      var subtle = !!(window.crypto && window.crypto.subtle);
      panel.innerHTML = '<div class="vault-lock">' +
        '<div class="lock-ico">🔐</div>' +
        '<h2>学习通原始资料 · 加密区</h2>' +
        '<p>这里存放任课老师在学习通发布的原始测验题、简答作业题干和课程资料清单，<b>只有输入密码才能解密</b>。解密在本机浏览器完成，密码和内容都不会上传。</p>' +
        '<div class="vault-form"><input id="vaultPwd" type="password" placeholder="输入资料库密码" autocomplete="current-password">' +
        '<button type="button" class="btn" data-vault-unlock>解锁</button></div>' +
        '<div class="vault-msg" id="vaultMsg">' + (subtle ? '' : '当前环境不支持 WebCrypto，请通过 http(s) 打开本页。') + '</div>' +
        '<div class="vault-note">AES-256-GCM · PBKDF2-SHA256 20 万次 · 密码只在本机浏览器中使用，不会上传<br>解锁一次后，本设备自动记住密码（可随时点「锁定并清除」撤销）；解锁后原题自动并入「✏️ 刷题」与错题本。</div>' +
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
    decryptVault(pwd).then(function (data) {
      ui.vaultData = data;
      ui.vaultError = '';
      ui.prDirty = true;
      rememberVaultPw(pwd); /* 本机记住密码：此后该设备自动解锁，无需重复输入 */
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
    var vaultCourses = slugs.filter(function (s) { return idx[s].hasVault; }).length;
    var vaultQs = slugs.reduce(function (a, s) { return a + (idx[s].vault_q || idx[s].vault_mcq || 0); }, 0);
    var mats = slugs.reduce(function (a, s) { return a + (idx[s].vault_mats || 0); }, 0);
    var cards = slugs.map(function (s) {
      var m = idx[s] || {};
      var tag = m.hasVault ? '<span class="hub-tag vault">🔐 资料库</span>' : '';
      return '<a class="hub-card" href="review.html?course=' + encodeURIComponent(s) + '"' +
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
        '<p class="review-sub">每门课都配复习指导、知识点整合、分章刷题和大题模板；任课老师在学习通发布的原始作业与课程资料收在「🔐 资料库」，输入密码才可解密，内容只在本机浏览器打开。</p>' +
        '<div class="review-stats">' +
          '<div class="rv-stat"><b>' + slugs.length + '</b><span>门课程复习包</span></div>' +
          '<div class="rv-stat"><b>' + vaultCourses + '</b><span>门含加密资料库</span></div>' +
          '<div class="rv-stat"><b>' + vaultQs + '</b><span>道学习通原题（加密）</span></div>' +
          '<div class="rv-stat"><b>' + mats + '</b><span>项课程资料（加密）</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="hub-toolbar"><input id="hubSearch" class="kn-search" type="search" placeholder="搜索课程名 / 老师，如「金融」「杨建芳」…"></div>' +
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
    if (store.view && store.view.prMode && store.view.prMode !== 'random') {
      ui.prMode = store.view.prMode;
      ui.prChapter = store.view.prChapter || 1;
      ui.prType = store.view.prType || 'mcq';
      ui.prIdx = store.view.prIdx || 0;
    }
    if (['guide', 'knowledge', 'practice', 'vault'].indexOf(hash) >= 0) ui.tab = hash;
    else if (store.view && store.view.prMode && store.view.prMode !== 'random') ui.tab = 'practice';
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
    window.STUDY_PACKS = window.STUDY_PACKS || {};
    var s = document.createElement('script');
    s.src = withV('data/study/' + SLUG + '.js');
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