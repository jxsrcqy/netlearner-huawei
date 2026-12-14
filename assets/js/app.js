/**
 * app.js — 应用主逻辑
 *
 * 版本号用于缓存爆破
 */
const APP_VER = 'v5.1-huawei-20261214';

const TRACKS = {
  datacom: { name: '数通 Datacom', short: '数通' },
  security: { name: '安全 Security', short: '安全' },
  cloud: { name: '云计算 Cloud Computing', short: '云计算' }
};
const TRACK_KEYS = ['datacom', 'security', 'cloud'];

/* ============================================================
   Data Loading (with cache busting)
   ============================================================ */

let examMetaCache = null;

function cacheBust(url) {
  return url + '?v=' + encodeURIComponent(APP_VER);
}

async function loadExamMeta() {
  if (examMetaCache) return examMetaCache;
  try {
    const r = await fetch(cacheBust('questions/index.json'));
    examMetaCache = await r.json();
    // 按 target 汇总官方考纲域权重，供学习计划生成器使用
    window.__targetWeightings = window.__targetWeightings || {};
    (examMetaCache.exams || []).forEach(e => {
      if (e.target && e.weightings && !window.__targetWeightings[e.target]) {
        window.__targetWeightings[e.target] = e.weightings;
      }
    });
    return examMetaCache;
  } catch {
    // Fallback (should not happen with local server)
    examMetaCache = {
      exams: [
        { id:'ccna-level-demo', title:'CCNA (200-301) 水平测试 · 16题', type:'level-test', target:'CCNA', vendor:'cisco', questionCount:15, timeLimit:0 },
        { id:'ccna-mock-1', title:'CCNA (200-301) 模拟考试 · 103题', type:'mock-exam', target:'CCNA', vendor:'cisco', questionCount:100, timeLimit:120 },
        { id:'ccnp-encor-level-demo', title:'CCNP ENCOR (350-401) 水平测试 · 20题', type:'level-test', target:'CCNP ENCOR', vendor:'cisco', questionCount:20, timeLimit:0 },
        { id:'ccnp-encor-mock-1', title:'CCNP ENCOR (350-401) 模拟考试 · 60题', type:'mock-exam', target:'CCNP ENCOR', vendor:'cisco', questionCount:60, timeLimit:120 },
        { id:'hcia-level-demo', title:'HCIA-Datacom (H12-811) 水平测试 · 15题', type:'level-test', target:'HCIA', vendor:'huawei', questionCount:15, timeLimit:0 },
        { id:'hcia-mock-1', title:'HCIA-Datacom (H12-811) 模拟考试 · 60题', type:'mock-exam', target:'HCIA', vendor:'huawei', questionCount:60, timeLimit:120 },
        { id:'hcip-level-demo', title:'HCIP-Datacom (H12-821) 水平测试 · 20题', type:'level-test', target:'HCIP', vendor:'huawei', questionCount:20, timeLimit:0 },
        { id:'hcip-mock-1', title:'HCIP-Datacom (H12-821) 模拟考试 · 60题', type:'mock-exam', target:'HCIP', vendor:'huawei', questionCount:60, timeLimit:120 },
      ]
    };
    return examMetaCache;
  }
}

async function loadQs(examId) {
  try {
    const r = await fetch(cacheBust(`questions/generated/${examId}.json`));
    if (!r.ok) throw Error('404');
    const d = await r.json();
    return { questions: d.questions || d, meta: d._meta || d };
  } catch {
    toast('题库加载失败，请确认 node server.js 已启动');
    return null;
  }
}

/* ============================================================
   Global State
   ============================================================ */

let engine = null;
let curQs = null;
let curMeta = null;
let curResult = null;
let vendorFilter = 'all';
let trackFilter = 'all';
let poolCache = {};
let practice = null;
let prSel = { track: 'datacom', level: 'HCIA', target: null, poolFile: null, domain: '', type: '', mode: 'seq', count: '20', rec: false };
let pendingPractice = null;
let resultFilter = 'all';

/* ============================================================
   Init
   ============================================================ */

document.addEventListener('DOMContentLoaded', async () => {
  applyTheme();
  applyLangUI();
  await loadExamMeta();
  renderHomeStats();
  renderMockList();
  updateStorageSize();
});

window.addEventListener('page-change', (e) => {
  const { page, params } = e.detail;
  if (page === 'page-home') renderHomeStats();
  if (page === 'page-level-test') resetLT();
  if (page === 'page-exam' && !params.get('file')) renderMockList();
  if (page === 'page-wrong-answers') { renderWA(); populateDomFilter(); }
  if (page === 'page-settings') updateStorageSize();
  if (page === 'page-result') renderResult();
  if (page === 'page-planner') renderPlan();
  if (page === 'page-practice') resetPracticeSetup();
  if (page === 'page-resources') renderResources();

  if (page === 'page-exam' && params.get('file')) {
    loadExam(params.get('file'));
  }
});

/* ============================================================
   HOME
   ============================================================ */

function renderHomeStats() {
  const s = was.stats();
  const recs = storage.get('recs') || [];
  const el = document.getElementById('home-stats');
  if (!el) return;
  const vendorSet = new Set((examMetaCache?.exams || []).map(e => e.vendor || 'cisco'));
  const vendorBadges = [...vendorSet].map(v =>
    `<span class="vendor-stat v-${v}">${v === 'cisco' ? 'Cisco' : 'Huawei'}</span>`
  ).join('');
  el.innerHTML = `<div class="stats">
    <div class="card stat-card"><div class="num">${s.total}</div><div class="lbl">错题</div></div>
    <div class="card stat-card"><div class="num" style="color:var(--green)">${s.byStatus.mastered || 0}</div><div class="lbl">已掌握</div></div>
    <div class="card stat-card"><div class="num">${recs.length}</div><div class="lbl">考试次数</div></div>
    <div class="card stat-card"><div class="num" style="color:var(--blue)">${recs.length ? Math.round(recs.reduce((a,r)=>a+r.score,0)/recs.length) : '--'}</div><div class="lbl">平均分</div></div>
  </div>
  ${vendorBadges ? `<div class="vendor-stats">${vendorBadges}</div>` : ''}`;
  renderHomeCoverage();
}

function renderHomeCoverage() {
  const el = document.getElementById('home-coverage');
  if (!el || !examMetaCache) return;
  const levels = ['HCIA', 'HCIP', 'HCIE'];
  const lvlTests = examMetaCache.exams.filter(e => e.type === 'level-test');
  let html = '<div class="coverage-grid">';
  TRACK_KEYS.forEach(t => {
    html += `<div class="cov-col"><div class="cov-track">${TRACKS[t].name}</div>`;
    levels.forEach(lv => {
      const e = lvlTests.find(x => x.track === t && x.level === lv);
      if (!e) return;
      html += `<div class="cov-card" onclick="openPractice('${t}','${lv}')">
        <div class="cov-top"><span class="level-pill lv-${lv.toLowerCase()}">${lv}</span><span class="cov-count">${e.poolCount} 题</span></div>
        <div class="cov-name">${esc(e.title.replace(' 水平测试 · 20题', ''))}</div>
        <div class="cov-go">进入题库练习 →</div>
      </div>`;
    });
    html += '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
}

/* ============================================================
   LEVEL TEST
   ============================================================ */

function resetLT() {
  document.getElementById('lt-setup').style.display = 'block';
  document.getElementById('lt-exam').style.display = 'none';
  engine = null;

  const container = document.getElementById('lt-buttons');
  if (!container || !examMetaCache) return;
  const lts = examMetaCache.exams.filter(e => e.type === 'level-test');

  let html = `<div class="vendor-filter">
    <button class="vf-btn ${trackFilter === 'all' ? 'active' : ''}" onclick="filterLT('all')">全部方向</button>
    ${TRACK_KEYS.map(t => `<button class="vf-btn ${trackFilter === t ? 'active' : ''}" onclick="filterLT('${t}')">${TRACKS[t].short}</button>`).join('')}
  </div>`;

  TRACK_KEYS.forEach(t => {
    const list = lts.filter(e => e.track === t && (trackFilter === 'all' || trackFilter === t));
    if (!list.length) return;
    html += `<div class="vendor-section track-${t}">
      <h3 class="vendor-heading">${TRACKS[t].name}</h3>
      <div class="card-grid">
        ${list.map(e => `<div class="card card-feature" onclick="startLT('${e.target}')">
          <div class="level-pill lv-${e.level.toLowerCase()}">${e.level}</div>
          <h3>${e.title.replace(' 水平测试 · 20题', '')}</h3>
          <p>题库 ${e.poolCount} 题 · 水平测试 20 题</p>
        </div>`).join('')}
      </div>
    </div>`;
  });
  container.innerHTML = html;
}

function filterLT(t) { trackFilter = t; resetLT(); }

async function startLT(target) {
  if (!examMetaCache) return;
  stopTimer();
  const lts = examMetaCache.exams.filter(e => e.type === 'level-test');
  const match = lts.find(e => e.target === target);
  if (!match) { toast(target + ' 暂未开放'); return; }

  // 大池抽取模式
  if (match.poolFile) {
    const poolData = await loadQs(match.poolFile);
    if (!poolData) return;
    const pool = (poolData.questions || []).filter(q => q.type === 'single' || q.type === 'multiple');
    const qs = ExamEngine.pickFromPool(pool, match.questionCount || 10, match.weightings, ExamEngine.LEVEL_TEST_WEIGHTINGS[target] || { single: 0.65, multiple: 0.35 });
    if (!qs.length) { toast('题库为空'); return; }
    curQs = qs;
    curMeta = { title: match.title };
    document.getElementById('lt-setup').style.display = 'none';
    document.getElementById('lt-exam').style.display = 'block';
    document.getElementById('lt-title').textContent = match.title.replace(' 水平测试 · 20题', '') + ' 水平测试';
    engine = new ExamEngine({ questions: curQs, mode: 'level-test', timeLimit: 0, allowBack: true, target: match.target, examTitle: match.title });
    engine.start();
    renderLT();
    return;
  }

  // 兼容模式：加载固定文件
  const data = await loadQs(match.id);
  if (!data) return;

  curQs = data.questions;
  curMeta = data.meta;

  document.getElementById('lt-setup').style.display = 'none';
  document.getElementById('lt-exam').style.display = 'block';
  document.getElementById('lt-title').textContent = target + ' 水平测试';

  engine = new ExamEngine({ questions: curQs, mode: 'level-test', timeLimit: 0, allowBack: true });
  engine.start();
  renderLT();
}

function renderLT() {
  const s = engine.current();
  if (!s.q) return;
  const q = s.q;
  const body = document.getElementById('lt-body');
  const t = q.type || 'single';
  const sel = engine.getAns(q.id);

  const dc = domainClass(q.domain);
  const typeLabel = { single:'单选题', multiple:'多选题' };

  let optsHtml = '';
  if (t === 'multiple') {
    const selParts = sel ? sel.split(',') : [];
    optsHtml = q.options.map(o => {
      const k = o.charAt(0);
      const active = selParts.includes(k);
      return `<div class="option ${active?'sel':''}" onclick="multiLT('${q.id}','${k}')">${o}${active?' ✓':''}</div>`;
    }).join('');
    optsHtml += '<div style="margin-top:8px;font-size:12px;color:var(--text-muted)">多选：点击选择多个选项</div>';
  } else {
    optsHtml = q.options.map(o => {
      const k = o.charAt(0);
      return `<div class="option ${sel===k?'sel':''}" onclick="ansLT('${q.id}','${k}')">${o}</div>`;
    }).join('');
  }

  body.innerHTML = `<div class="card">
    <div style="font-size:13px;color:var(--text-muted);margin-bottom:10px">
      <span class="domain-badge ${dc}">${q.domain}</span>
      <span style="margin-left:6px">${typeLabel[t]||'单选题'} · 第 ${s.idx+1}/${s.total} 题</span>
    </div>
    ${qText(q)}
    ${optsHtml}
  </div>
  <div style="text-align:center;margin-top:12px">
    ${s.idx < s.total-1
      ? `<button class="btn btn-primary" id="lt-next" style="display:${sel?'':'none'}" onclick="nLT()">下一题 →</button>`
      : `<button class="btn btn-primary" id="lt-sub" style="display:${sel?'':'none'}" onclick="subLT()">📝 提交</button>`
    }
  </div>`;
}

function ansLT(id, k) {
  engine.answer(id, k);
  // 单选题答完立即跳到下一题
  const cur = engine.current();
  if (cur.q && cur.q.type !== 'multiple' && cur.idx < cur.total - 1) {
    engine.go('next');
  }
  renderLT();
}
function multiLT(id, k) { engine.toggleChoice(id, k); renderLT(); }
function nLT() { engine.go('next'); renderLT(); }

function subLT() {
  const st = engine.status();
  if (st.unanswered.length > 0) {
    confirm('确认交卷？', `${st.unanswered.length} 题未答，将计为错误。`, () => doSubLT());
  } else {
    doSubLT();
  }
}

function doSubLT() {
  const r = engine.submit();
  curResult = r;
  saveRec(r);
  was.batchAdd(r.wrongQuestions);
  const plan = generatePlan(r.level, r.target, getWeak(r));
  storage.set('plan', plan);
  sessionStorage.setItem('lr', JSON.stringify(r));
  router.go('/result');
}

/* ============================================================
   MOCK EXAM
   ============================================================ */

function setVendorFilter(v) { trackFilter = v; renderMockList(); }

function renderMockList() {
  const el = document.getElementById('mock-list');
  if (!el || !examMetaCache) return;
  const all = examMetaCache.exams.filter(e => e.type === 'mock-exam');

  let html = `<div class="vendor-filter">
    <button class="vf-btn ${trackFilter === 'all' ? 'active' : ''}" onclick="setVendorFilter('all')">全部方向</button>
    ${TRACK_KEYS.map(t => `<button class="vf-btn ${trackFilter === t ? 'active' : ''}" onclick="setVendorFilter('${t}')">${TRACKS[t].short}</button>`).join('')}
  </div>`;

  TRACK_KEYS.forEach(t => {
    const list = all.filter(e => e.track === t && (trackFilter === 'all' || trackFilter === t));
    if (!list.length) return;
    html += `<div class="vendor-section track-${t}">
      <h3 class="vendor-heading">${TRACKS[t].name}</h3>
      <div class="card-grid">
        ${list.map(e => `<div class="card card-feature" onclick="loadExam('${e.id}')">
          <div class="level-pill lv-${e.level.toLowerCase()}">${e.level}</div>
          <h3>${e.title.replace(' 模拟考试', '')}</h3>
          <p>${e.questionCount} 题 · ${e.timeLimit} 分钟 · 题库 ${e.poolCount} 题</p>
        </div>`).join('')}
      </div>
    </div>`;
  });
  el.innerHTML = html;
  document.getElementById('mock-exam').style.display = 'none';
  el.style.display = 'block';
}

function backMock() {
  stopTimer();
  engine = null;
  document.getElementById('mock-exam').style.display = 'none';
  document.getElementById('mock-list').style.display = 'block';
}

async function loadExam(id) {
  stopTimer();
  // Check if this exam uses a pool
  const meta = examMetaCache?.exams.find(e => e.id === id);
  if (meta?.poolFile) {
    const poolData = await loadQs(meta.poolFile);
    if (!poolData) return;
    const pool = poolData.questions || [];
    const qs = ExamEngine.pickFromPool(pool, meta.questionCount || 60, meta.weightings, ExamEngine.TYPE_WEIGHTINGS[meta.target] || { single: 0.5, multiple: 0.3, boolean: 0.1, fill: 0.05, drag: 0.05 });
    if (!qs.length) { toast('题库为空'); return; }
    curQs = qs;
    document.getElementById('mock-list').style.display = 'none';
    document.getElementById('mock-exam').style.display = 'block';
    document.getElementById('exam-name').textContent = meta.title || id;
    engine = new ExamEngine({ questions: curQs, mode: 'mock-exam', timeLimit: meta.timeLimit || 90, allowBack: true, target: meta.target, examTitle: meta.title });
    engine.start();
    renderQ();
    startTimer();
    return;
  }

  // Legacy: load fixed exam file
  const data = await loadQs(id);
  if (!data) return;

  curQs = data.questions;
  curMeta = data.meta;

  document.getElementById('mock-list').style.display = 'none';
  document.getElementById('mock-exam').style.display = 'block';
  document.getElementById('exam-name').textContent = data.meta.title || id;

  engine = new ExamEngine({ questions: curQs, mode: 'mock-exam', timeLimit: data.meta.timeLimit || 120, allowBack: true });
  engine.start();
  renderQ();
  startTimer();
}

function renderQ() {
  const s = engine.current();
  if (!s.q) return;
  const q = s.q;
  const body = document.getElementById('exam-body');
  const t = q.type || 'single';

  document.getElementById('exam-pos').textContent = `${s.idx+1}/${s.total}`;
  document.getElementById('pf').style.width = `${((s.idx+1)/s.total)*100}%`;

  const dc = domainClass(q.domain);
  const ans = engine.getAns(q.id);
  const typeLabel = { single:'单选题', multiple:'多选题', fill:'填空题', drag:'拖拽题', boolean:'判断题' };

  let optsHtml = renderOpts(q, ans);
  
  body.innerHTML = `<div class="q-card">
    <div class="q-meta">
      <span class="domain-badge ${dc}">${q.domain}</span>
      <span style="font-size:11px;color:var(--text-muted);margin-left:6px">${typeLabel[t]||'单选题'}</span>
      ${engine.isMarked(q.id) ? '<span style="color:var(--orange);font-size:12px">● 已标记</span>' : ''}
    </div>
    ${qText(q)}
    ${optsHtml}
  </div>`;
  if (t === 'fill') {
    const inp = document.getElementById('fill-input');
    if (inp) { inp.focus(); inp.addEventListener('keydown', e => { if (e.key==='Enter') fillEx(q.id); }); }
  }
  updateSheet();
}

function multiEx(id, k) { engine.toggleChoice(id, k); renderQ(); }
function fillEx(id) {
  const v = document.getElementById('fill-input')?.value?.trim();
  if (v !== undefined) engine.answer(id, v);
  renderQ();
}
/* dragEx replaced by selectDrag/moveDrag/resetDrag - see below */

function ansEx(id, k) {
  engine.answer(id, k);
  const cur = engine.current();
  // 单选题/判断题答完自动跳到下一题
  if (cur.q && (cur.q.type === 'single' || cur.q.type === 'boolean') && cur.idx < cur.total - 1) {
    engine.go('next');
  }
  renderQ();
}

/* ============================================================
   Match (拖拽匹配) — 下拉选择
   ============================================================ */

function matchSelect(el) {
  const qId = el.dataset.q;
  const ri = parseInt(el.dataset.ri);
  const li = el.value;
  const q = engine.current().q;
  if (!q || q.id !== qId) return;
  
  let matches = engine.getAns(qId) ? engine.getAns(qId).split(',') : [];
  while (matches.length < (q.rightItems || []).length) matches.push('');
  
  if (li === '') {
    // 清空该槽位
    matches[ri] = '';
  } else {
    // 如果这个选项已经放在别处，先移除
    const prevIdx = matches.indexOf(li);
    if (prevIdx >= 0) matches[prevIdx] = '';
    // 放到目标槽位
    matches[ri] = li;
  }
  
  engine.answer(qId, matches.join(','));
  renderQ();
}

function resetMatch(qId) {
  const q = engine.current().q;
  if (!q || q.id !== qId) return;
  const empty = (q.rightItems || []).map(() => '');
  engine.answer(qId, empty.join(','));
  renderQ();
}

/* ============================================================
   Testlet (场景题) 交互
   ============================================================ */

function getTestletAns(qId) {
  try { return JSON.parse(engine.getAns(qId) || '[]'); } catch { return []; }
}

function saveTestletAns(qId, ansArr) {
  engine.answer(qId, JSON.stringify(ansArr));
  renderQ();
}

function ansTestlet(qId, qi, k) {
  const arr = getTestletAns(qId);
  arr[qi] = k;
  saveTestletAns(qId, arr);
}

function multiTestlet(qId, qi, k) {
  const arr = getTestletAns(qId);
  let current = (arr[qi] || '').split(',').filter(Boolean);
  const idx = current.indexOf(k);
  if (idx >= 0) current.splice(idx, 1); else current.push(k);
  arr[qi] = current.sort().join(',');
  saveTestletAns(qId, arr);
}

/* ============================================================
   Drag (排序拖拽) — 点击选中 + 上下移动 + 拖拽
   ============================================================ */

let _dragSelectedPos = null;

function selectDrag(pos) {
  _dragSelectedPos = _dragSelectedPos === pos ? null : pos;
  renderQ();
}

function moveDrag(qId, dir) {
  if (_dragSelectedPos === null) return;
  const newPos = _dragSelectedPos + dir;
  const q = engine.current().q;
  const opts = q.optionsEn || q.options;
  if (newPos < 0 || newPos >= opts.length) return;
  
  let order = (engine.getAns(qId) || '').split(',').filter(Boolean).map(Number);
  if (!order.length) order = opts.map((_, i) => i);
  
  // Swap
  [order[_dragSelectedPos], order[newPos]] = [order[newPos], order[_dragSelectedPos]];
  engine.answer(qId, order.join(','));
  _dragSelectedPos = newPos;
  renderQ();
}

function resetDrag(qId) {
  const q = engine.current().q;
  const opts = q.optionsEn || q.options;
  const order = opts.map((_, i) => i);
  engine.answer(qId, order.join(','));
  _dragSelectedPos = null;
  renderQ();
}

function dragStart(e, pos) {
  e.dataTransfer.setData('text/plain', pos);
  _dragSelectedPos = pos;
}

function dragDrop(e, targetPos) {
  e.preventDefault();
  const sourcePos = parseInt(e.dataTransfer.getData('text/plain'));
  if (sourcePos === targetPos) return;
  
  const q = engine.current().q;
  const opts = q.optionsEn || q.options;
  let order = (engine.getAns(q.id) || '').split(',').filter(Boolean).map(Number);
  if (!order.length) order = opts.map((_, i) => i);
  
  // Move source to target position
  const [item] = order.splice(sourcePos, 1);
  order.splice(targetPos, 0, item);
  engine.answer(q.id, order.join(','));
  _dragSelectedPos = targetPos;
  renderQ();
}

function examGo(dir) { engine.go(dir); renderQ(); }
function examMark() { const q = engine.current().q; if(q) { engine.toggleMark(q.id); renderQ(); } }

let _timerTick = null, _timerCheck = null;

function stopTimer() {
  if (_timerTick) { clearInterval(_timerTick); _timerTick = null; }
  if (_timerCheck) { clearInterval(_timerCheck); _timerCheck = null; }
}

function startTimer() {
  stopTimer();
  const tick = () => {
    if (!engine) return;
    const rem = Math.max(0, engine.timeLeft());
    const m = Math.floor(rem / 60);
    const sec = rem % 60;
    const el = document.getElementById('exam-timer');
    if (!el) return;
    el.textContent = `⏱ ${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    el.className = 'timer';
    if (rem <= 300) el.classList.add('timer-critical');
    else if (rem <= 900) el.classList.add('timer-warning');
  };
  tick();
  _timerTick = setInterval(tick, 1000);

  _timerCheck = setInterval(() => {
    if (engine && engine.state() === 'submitted') { stopTimer(); handleSub(); }
  }, 1000);
}

function toggleSheet() {
  const el = document.getElementById('sheet-box');
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
  if (el.style.display === 'block') updateSheet();
}

function updateSheet() {
  const st = engine.status();
  const grid = document.getElementById('sheet-grid');
  if (!grid) return;
  document.getElementById('sheet-cnt').textContent = `已答 ${st.answered.length}/${st.total}`;
  grid.innerHTML = curQs.map((q,i) => {
    const cls = [];
    if (i === st.idx) cls.push('cur');
    if (engine.getAns(q.id)) cls.push('done');
    if (engine.isMarked(q.id)) cls.push('marked');
    return `<div class="si ${cls.join(' ')}" onclick="jumpQ(${i})">${i+1}</div>`;
  }).join('');
}

function jumpQ(i) { engine.jump(i); renderQ(); document.getElementById('sheet-box').style.display='none'; }

function confirmSubmit() {
  const st = engine.status();
  confirm('确认交卷？', `${st.unanswered.length} 题未答，将计为错误。`, () => { engine.submit(); handleSub(); });
}

function handleSub() {
  stopTimer();
  const r = engine._result;
  curResult = r;
  saveRec(r);
  was.batchAdd(r.wrongQuestions);
  sessionStorage.setItem('lr', JSON.stringify(r));
  router.go('/result');
}

/* ============================================================
   RESULT
   ============================================================ */

function escapeHtml(s) {
  return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}
const esc = escapeHtml;

function optLabel(q, a) {
  if (a === null || a === undefined || a === '') return '未作答';
  const t = q.type || 'single';
  if (t === 'multiple') {
    return String(a).split(',').filter(Boolean).map(x => {
      const o = (q.options || []).find(o => o.startsWith(x + '.'));
      return o || x;
    }).join('；');
  }
  if (t === 'fill' || t === 'boolean') return String(a);
  if (t === 'drag') {
    const opts = q.options || [];
    return String(a).split(',').map(i => opts[Number(i)] || i).join(' → ');
  }
  if (t === 'match') {
    const li = q.leftItems || [], ri = q.rightItems || [];
    return String(a).split(',').map((v, i) => `${ri[i] || ('项' + (i + 1))} → ${li[Number(v)] || v}`).join('；');
  }
  const o = (q.options || []).find(o => o.startsWith(a + '.'));
  return o || String(a);
}

function setResultFilter(f) { resultFilter = f; renderResult(); }

function renderResult() {
  const raw = sessionStorage.getItem('lr');
  const box = document.getElementById('result-box');
  if (!raw) { box.innerHTML = '<div class="empty"><div class="icon">📊</div><p>暂无结果</p></div>'; return; }

  const r = JSON.parse(raw);
  curResult = r;
  const levelLabel = r.score >= 85 ? '🏆 高级' : r.score >= 60 ? '📌 中级' : '📖 初级';
  const t = Math.floor(r.timeSpentSeconds / 60);
  const ts = r.timeSpentSeconds % 60;
  const palette = ['#c62828', '#1565c0', '#2e7d32', '#6a1b9a', '#e65100', '#00695c', '#ad1457', '#4527a0', '#00838f', '#5d4037', '#37474f', '#9e9d24'];

  const review = r.review || [];
  const wrongReview = review.filter(it => !it.isCorrect);
  const shown = resultFilter === 'wrong' ? wrongReview : review;

  box.innerHTML = `<div class="result">
    <div class="big">${r.score}%</div>
    <div class="label">${levelLabel}${r.target ? ' · ' + esc(r.target) : ''}</div>
    <div class="sub">${r.correct}/${r.total} 正确 · ${t}m ${ts}s · 正确率 ${r.score}%</div>
  </div>
  <div class="ds-grid">${Object.entries(r.domains).map(([n, d], i) =>
    `<div class="ds-card" style="background:${palette[i % palette.length]}">
      <div class="pct">${d.pct}%</div>
      <div class="name">${esc(n)}</div>
      <div class="cnt">${d.correct}/${d.total}</div>
    </div>`
  ).join('')}</div>
  <div style="text-align:center;margin-top:16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
    <button class="btn btn-primary" onclick="goPlan()">📋 学习计划</button>
    <button class="btn" onclick="router.go('/practice')">📚 题库练习</button>
    <button class="btn" onclick="router.go('/wrong-answers')">❌ 错题本</button>
    <button class="btn" onclick="router.go('/exam')">◷ 再考一次</button>
  </div>
  ${review.length ? `<div class="review-head">
      <h3>逐题解析</h3>
      <div class="fbar" style="margin:0">
        <button class="btn btn-sm ${resultFilter === 'all' ? 'btn-primary' : ''}" onclick="setResultFilter('all')">全部 ${review.length}</button>
        <button class="btn btn-sm ${resultFilter === 'wrong' ? 'btn-primary' : ''}" onclick="setResultFilter('wrong')">只看错题 ${wrongReview.length}</button>
      </div>
    </div>
    <div class="review-list">${shown.length ? shown.map((it) => {
      const idx = review.indexOf(it) + 1;
      return `<div class="card review-item ${it.isCorrect ? 'ok' : 'bad'}">
        <div class="q-meta">
          <span class="domain-badge ${domainClass(it.domain)}">${esc(it.domain)}</span>
          <span class="review-tag ${it.isCorrect ? 'ok' : 'bad'}">${it.isCorrect ? '正确' : (it.userAnswer ? '错误' : '未作答')}</span>
          <span class="text-muted" style="font-size:12px">第 ${idx} 题</span>
        </div>
        <div class="q-text" style="font-size:14px">${esc(it.text)}</div>
        <div class="review-ans">你的答案：<b class="${it.isCorrect ? 'ans-ok' : 'ans-bad'}">${esc(optLabel(it, it.userAnswer))}</b>　正确答案：<b class="ans-ok">${esc(optLabel(it, it.answer))}</b></div>
        <div class="review-exp"><b>基础解答：</b>${esc(it.explanation || '暂无解析')}</div>
      </div>`;
    }).join('') : '<div class="empty"><p>本次没有错题，继续加油！</p></div>'}</div>` : ''}`;
}

function getWeak(r) {
  if (!r.domains) return [];
  return Object.entries(r.domains).filter(([_,d]) => d.pct < 60).map(([n]) => n);
}

function goPlan() {
  const r = curResult;
  if (!r) { router.go('/planner'); return; }
  const p = generatePlan(r.level, r.target || 'CCNA', getWeak(r));
  storage.set('plan', p);
  router.go('/planner');
}

/* ============================================================
   PRACTICE (题库练习)
   ============================================================ */

function shuffleArr(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function flattenPool(pool) {
  return (pool || []).map(q => {
    if (q.variants && q.variants.length) {
      const v = q.variants[0];
      return {
        ...q,
        text: v.text, options: v.options || [], answer: v.answer,
        explanation: v.explanation || q.explanation || '',
        type: q.type || v.type || 'single',
        leftItems: v.leftItems || q.leftItems, rightItems: v.rightItems || q.rightItems,
        accepted: v.accepted || q.accepted, placeholder: v.placeholder || q.placeholder
      };
    }
    return q;
  });
}

async function loadPoolCached(poolFile) {
  if (poolCache[poolFile]) return poolCache[poolFile];
  const d = await loadQs(poolFile);
  if (!d) return [];
  poolCache[poolFile] = flattenPool(d.questions || []);
  return poolCache[poolFile];
}

function openPractice(track, level) {
  pendingPractice = { track, level };
  router.go('/practice');
}

function resetPracticeSetup() {
  practice = null;
  const setup = document.getElementById('pr-setup');
  const run = document.getElementById('pr-run');
  const done = document.getElementById('pr-done');
  if (!setup) return;
  setup.style.display = 'block';
  run.style.display = 'none';
  done.style.display = 'none';
  if (pendingPractice) {
    prSel.track = pendingPractice.track;
    prSel.level = pendingPractice.level;
    pendingPractice = null;
  }
  renderPracticeSetup();
}

function prSetTrack(t) { prSel.track = t; prSel.domain = ''; prSel.type = ''; renderPracticeSetup(); }
function prSetLevel(l) { prSel.level = l; prSel.domain = ''; prSel.type = ''; renderPracticeSetup(); }

async function renderPracticeSetup() {
  const box = document.getElementById('pr-setup-body');
  if (!box || !examMetaCache) return;
  const meta = examMetaCache.exams.find(e => e.type === 'level-test' && e.track === prSel.track && e.level === prSel.level);
  if (!meta) { box.innerHTML = '<p class="text-muted">暂无该科目题库</p>'; return; }
  prSel.target = meta.target;
  prSel.poolFile = meta.poolFile;
  const pool = await loadPoolCached(meta.poolFile);
  const usable = pool.filter(q => ['single', 'multiple', 'boolean', 'fill'].includes(q.type));
  const domains = [...new Set(usable.map(q => q.domain))];
  if (prSel.domain && !domains.includes(prSel.domain)) prSel.domain = '';
  const types = [...new Set(usable.map(q => q.type))];
  const counts = {};
  usable.forEach(q => counts[q.domain] = (counts[q.domain] || 0) + 1);
  const filtered = usable.filter(q => (!prSel.domain || q.domain === prSel.domain) && (!prSel.type || q.type === prSel.type));
  const typeLabel = { single: '单选题', multiple: '多选题', boolean: '判断题', fill: '填空题' };

  box.innerHTML = `<div class="pr-tabs">
      ${TRACK_KEYS.map(t => `<button class="pr-tab ${prSel.track === t ? 'active' : ''}" onclick="prSetTrack('${t}')">${TRACKS[t].short}</button>`).join('')}
    </div>
    <div class="pr-tabs pr-tabs-level">
      ${['HCIA', 'HCIP', 'HCIE'].map(l => `<button class="pr-tab ${prSel.level === l ? 'active' : ''}" onclick="prSetLevel('${l}')">${l}</button>`).join('')}
    </div>
    <div class="card">
      <div class="pr-sel-row">
        <label>章节 / 知识域
          <select onchange="prSel.domain=this.value; renderPracticeSetup()">
            <option value="">全部（${usable.length} 题）</option>
            ${domains.map(d => `<option value="${esc(d)}" ${prSel.domain === d ? 'selected' : ''}>${esc(d)}（${counts[d]}）</option>`).join('')}
          </select>
        </label>
        <label>题型
          <select onchange="prSel.type=this.value; renderPracticeSetup()">
            <option value="">全部题型</option>
            ${types.map(t => `<option value="${t}" ${prSel.type === t ? 'selected' : ''}>${typeLabel[t] || t}</option>`).join('')}
          </select>
        </label>
        <label>顺序
          <select onchange="prSel.mode=this.value">
            <option value="seq" ${prSel.mode === 'seq' ? 'selected' : ''}>顺序练习</option>
            <option value="random" ${prSel.mode === 'random' ? 'selected' : ''}>随机练习</option>
          </select>
        </label>
        <label>题量
          <select onchange="prSel.count=this.value">
            ${['20', '50', '100', 'all'].map(c => `<option value="${c}" ${prSel.count === c ? 'selected' : ''}>${c === 'all' ? '全部' : c + ' 题'}</option>`).join('')}
          </select>
        </label>
      </div>
      <label class="pr-check"><input type="checkbox" ${prSel.rec ? 'checked' : ''} onchange="prSel.rec=this.checked"> 背题模式（直接显示答案与解析）</label>
      <div class="pr-info">当前可练 <b>${filtered.length}</b> 题 · 该科目共 ${pool.length} 题（拖拽 / 匹配题请在模拟考试中练习）</div>
      <div style="text-align:center;margin-top:12px">
        <button class="btn btn-primary" ${filtered.length ? '' : 'disabled'} onclick="startPractice()">开始练习</button>
      </div>
    </div>`;
}

async function startPractice() {
  const meta = examMetaCache?.exams.find(e => e.type === 'level-test' && e.target === prSel.target);
  if (!meta) return;
  let list = (await loadPoolCached(meta.poolFile)).filter(q => ['single', 'multiple', 'boolean', 'fill'].includes(q.type));
  if (prSel.domain) list = list.filter(q => q.domain === prSel.domain);
  if (prSel.type) list = list.filter(q => q.type === prSel.type);
  if (!list.length) { toast('没有符合条件的题目'); return; }
  if (prSel.mode === 'random') list = shuffleArr(list);
  if (prSel.count !== 'all') list = list.slice(0, Math.min(parseInt(prSel.count, 10), list.length));

  practice = {
    meta, list, idx: 0, picks: {}, submitted: {}, correct: 0,
    rec: !!prSel.rec,
    title: meta.title.replace(' 水平测试 · 20题', '')
  };
  engine = new ExamEngine({ questions: list, mode: 'practice', timeLimit: 0, allowBack: true, target: meta.target, examTitle: meta.title });
  document.getElementById('pr-setup').style.display = 'none';
  document.getElementById('pr-run').style.display = 'block';
  document.getElementById('pr-done').style.display = 'none';
  renderPractice();
}

function renderPractice() {
  if (!practice) return;
  const q = practice.list[practice.idx];
  if (!q) return;
  const body = document.getElementById('pr-body');
  const doneCount = Object.keys(practice.submitted).length;
  document.getElementById('pr-title').textContent = practice.title;
  document.getElementById('pr-pos').textContent = `${practice.idx + 1} / ${practice.list.length}`;
  document.getElementById('pr-score').textContent = `已答 ${doneCount} · 正确 ${practice.correct}`;
  document.getElementById('pr-pf').style.width = `${((practice.idx + 1) / practice.list.length) * 100}%`;

  const submitted = practice.rec || Object.prototype.hasOwnProperty.call(practice.submitted, q.id);
  const ua = practice.rec ? q.answer : practice.submitted[q.id];
  const picked = practice.picks[q.id];
  const typeLabel = { single: '单选题', multiple: '多选题', boolean: '判断题', fill: '填空题' };

  let optsHtml = '';
  if (q.type === 'fill') {
    optsHtml = `<input id="pr-fill" class="fill-input" type="text" value="${esc(picked || '')}" placeholder="${esc(q.placeholder || '在此输入答案...')}" ${submitted ? 'disabled' : ''} onkeydown="if(event.key==='Enter')prSubmit()">`;
  } else {
    const selArr = q.type === 'multiple' ? (picked ? picked.split(',') : []) : [];
    const correctKeys = String(q.answer).split(',');
    optsHtml = (q.options || []).map(o => {
      const k = o.charAt(0);
      const active = q.type === 'multiple' ? selArr.includes(k) : (picked === k);
      let cls = 'option';
      if (active) cls += ' sel';
      if (submitted) {
        if (correctKeys.includes(k)) cls += ' opt-correct';
        else if (active) cls += ' opt-wrong';
      }
      const click = submitted ? '' : (q.type === 'multiple' ? `prToggle('${k}')` : `prPick('${k}')`);
      return `<div class="${cls}" ${click ? `onclick="${click}"` : ''}>${esc(o)}${active && q.type === 'multiple' ? ' ✓' : ''}</div>`;
    }).join('');
  }

  let banner = '';
  if (submitted) {
    const ok = ExamEngine.check(q, ua);
    if (practice.rec) {
      banner = `<div class="pr-banner rec"><b>答案：</b>${esc(optLabel(q, q.answer))}<div class="pr-exp"><b>基础解答：</b>${esc(q.explanation || '暂无解析')}</div></div>`;
    } else {
      banner = `<div class="pr-banner ${ok ? 'ok' : 'bad'}"><b>${ok ? '✓ 回答正确' : '✗ 回答错误'}</b>　正确答案：${esc(optLabel(q, q.answer))}<div class="pr-exp"><b>基础解答：</b>${esc(q.explanation || '暂无解析')}</div></div>`;
    }
  }

  const isLast = practice.idx === practice.list.length - 1;
  let actions = '';
  if (practice.rec || submitted) {
    actions = `<div class="qa">
      <div class="qa-l"><button class="btn btn-sm" ${practice.idx === 0 ? 'disabled' : ''} onclick="prPrev()">← 上一题</button></div>
      <div class="qa-r"><button class="btn btn-sm btn-primary" onclick="${isLast ? 'finishPractice()' : 'prNext()'}">${isLast ? '完成练习' : '下一题 →'}</button></div>
    </div>`;
  } else {
    actions = `<div class="qa">
      <div class="qa-l"><button class="btn btn-sm" ${practice.idx === 0 ? 'disabled' : ''} onclick="prPrev()">← 上一题</button></div>
      <div class="qa-r"><button class="btn btn-primary" onclick="prSubmit()">提交答案</button></div>
    </div>`;
  }

  body.innerHTML = `<div class="q-card">
      <div class="q-meta">
        <span class="domain-badge ${domainClass(q.domain)}">${esc(q.domain)}</span>
        <span style="font-size:11px;color:var(--text-muted);margin-left:6px">${typeLabel[q.type] || '单选题'}</span>
      </div>
      <div class="q-text">${esc(q.text)}</div>
      ${optsHtml}
    </div>
    ${banner}
    ${actions}`;

  if (q.type === 'fill' && !submitted) {
    const inp = document.getElementById('pr-fill');
    if (inp) inp.addEventListener('input', () => { practice.picks[q.id] = inp.value; });
  }
}

function prPick(k) {
  const q = practice.list[practice.idx];
  if (Object.prototype.hasOwnProperty.call(practice.submitted, q.id) || practice.rec) return;
  practice.picks[q.id] = k;
  renderPractice();
}

function prToggle(k) {
  const q = practice.list[practice.idx];
  if (Object.prototype.hasOwnProperty.call(practice.submitted, q.id) || practice.rec) return;
  let arr = (practice.picks[q.id] || '').split(',').filter(Boolean);
  const i = arr.indexOf(k);
  if (i >= 0) arr.splice(i, 1); else arr.push(k);
  practice.picks[q.id] = arr.sort().join(',');
  renderPractice();
}

function prSubmit() {
  if (!practice) return;
  const q = practice.list[practice.idx];
  if (practice.rec || Object.prototype.hasOwnProperty.call(practice.submitted, q.id)) return;
  let ua = practice.picks[q.id] || '';
  if (q.type === 'fill') {
    const inp = document.getElementById('pr-fill');
    if (inp) ua = inp.value.trim();
  }
  if (!ua) { toast('请先选择或填写答案'); return; }
  const ok = ExamEngine.check(q, ua);
  practice.submitted[q.id] = ua;
  if (ok) practice.correct++;
  else was.batchAdd([engine._makeWrong(q, ua)]);
  renderPractice();
}

function prNext() { if (practice.idx < practice.list.length - 1) { practice.idx++; renderPractice(); } }
function prPrev() { if (practice.idx > 0) { practice.idx--; renderPractice(); } }

function finishPractice() {
  if (!practice) return;
  const total = practice.list.length;
  const done = Object.keys(practice.submitted).length;
  const acc = done ? Math.round((practice.correct / done) * 100) : 0;
  document.getElementById('pr-run').style.display = 'none';
  document.getElementById('pr-done').style.display = 'block';
  document.getElementById('pr-done-body').innerHTML = `<div class="card" style="text-align:center">
    <h2 style="margin-bottom:8px">练习完成</h2>
    <div class="result" style="margin:8px 0 14px"><div class="big">${acc}%</div><div class="label">${practice.title}</div><div class="sub">已答 ${done}/${total} · 正确 ${practice.correct} · 错题已自动收入错题本</div></div>
    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-primary" onclick="resetPracticeSetup()">再来一组</button>
      <button class="btn" onclick="router.go('/wrong-answers')">查看错题本</button>
      <button class="btn" onclick="router.go('/exam')">去模拟考试</button>
    </div>
  </div>`;
}

/* ============================================================
   WRONG ANSWERS
   ============================================================ */

/* ============================================================
   RESOURCES（学习资源：华为官方书籍 / 视频 / 认证页）
   ============================================================ */

function renderResources() {
  const box = document.getElementById('res-body');
  const R = window.HW_RESOURCES;
  if (!box) return;
  if (!R) {
    box.innerHTML = '<div class="empty"><div class="icon">📚</div><p>资源数据未加载</p></div>';
    return;
  }

  const entryCard = (e) => `
    <a class="res-entry" href="${e.u}" target="_blank" rel="noopener">
      <div class="res-entry-top"><span class="res-tag tag-${e.tag === '视频' ? 'video' : e.tag === '书籍' ? 'book' : 'doc'}">${e.tag}</span><span class="res-entry-go">↗</span></div>
      <div class="res-entry-t">${e.t}</div>
      <div class="res-entry-d">${e.d}</div>
    </a>`;

  const certRow = (c) => `
    <a class="res-link-row" href="${c.u}" target="_blank" rel="noopener">
      <span class="res-ico">🎓</span>
      <div class="res-row-main"><div class="res-row-t">${c.t}</div><div class="res-row-d">${c.d || ''}</div></div>
      <span class="res-row-go">打开官网 →</span>
    </a>`;

  const bookRow = (b) => {
    const inner = `
      <div class="res-row-main"><div class="res-row-t">${b.t}</div><div class="res-row-d">${b.m || ''}</div></div>
      ${b.u ? '<span class="res-row-go">官方详情 →</span>' : '<span class="res-row-go muted">馆藏书目</span>'}`;
    return b.u
      ? `<a class="res-book" href="${b.u}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="res-book static">${inner}</div>`;
  };

  const videoRow = (v) => `
    <a class="res-link-row res-video" href="${v.u}" target="_blank" rel="noopener">
      <span class="res-ico res-play">▶</span>
      <div class="res-row-main"><div class="res-row-t">${v.t}</div><div class="res-row-d">${v.d || ''}</div></div>
      <span class="res-row-go">去学习 →</span>
    </a>`;

  const trackHtml = (key) => {
    const tr = R.tracks[key];
    if (!tr) return '';
    return `
      <section class="res-track res-track-${key}">
        <div class="res-track-head">
          <span class="res-track-name">${tr.name}</span>
          <span class="res-track-sub">${tr.sub || ''}</span>
        </div>
        ${(tr.certs || []).length ? `<h4 class="res-h">官方认证与考纲</h4><div class="res-list">${tr.certs.map(certRow).join('')}</div>` : ''}
        <h4 class="res-h">官方教材 · 华为 ICT 认证系列丛书</h4>
        <div class="res-books">${(tr.books || []).map(bookRow).join('')}</div>
        <h4 class="res-h">官方视频课程</h4>
        <div class="res-list">${(tr.videos || []).map(videoRow).join('')}</div>
      </section>`;
  };

  box.innerHTML = `
    <div class="res-note">
      <span>以下链接均来自华为官方站点（华为人才在线 e.huawei.com、华为 ICT 学院、华为人才在线公开课），点击将在新标签页打开。最后核对日期：${R.updated}。</span>
      <span class="res-note-warn">提示：官方课程与教材版本会随认证改版更新（如 HCIA-Datacom V2.0），学习前请以认证详情页的最新考纲为准。</span>
    </div>
    <div class="res-entry-grid">${(R.official || []).map(entryCard).join('')}</div>
    ${TRACK_KEYS.map(trackHtml).join('')}`;
}

function renderWA() {
  const dom = document.getElementById('wa-dom')?.value || '';
  const st = document.getElementById('wa-st')?.value || '';
  const filter = {};
  if (dom) filter.domain = dom;
  if (st) filter.status = st;

  const items = was.getAll(Object.keys(filter).length ? filter : null);
  const s = was.stats();

  document.getElementById('wa-stats').innerHTML = `<div class="stats">
    <div class="card stat-card"><div class="num">${s.total}</div><div class="lbl">总错题</div></div>
    <div class="card stat-card"><div class="num" style="color:var(--red)">${s.byStatus.need_review||0}</div><div class="lbl">需复习</div></div>
    <div class="card stat-card"><div class="num" style="color:var(--orange)">${s.byStatus.almost||0}</div><div class="lbl">基本掌握</div></div>
    <div class="card stat-card"><div class="num" style="color:var(--green)">${s.byStatus.mastered||0}</div><div class="lbl">已掌握</div></div>
  </div>`;

  const list = document.getElementById('wa-list');
  if (!items.length) {
    list.innerHTML = '<div class="empty"><div class="icon">✅</div><p>暂无错题</p><button class="btn btn-primary" onclick="router.go(\'/level-test\')">去测试</button></div>';
    return;
  }

  list.innerHTML = items.map(i => {
    const sc = i.status || 'need_review';
    const opts = i.options || [];
    const uaTxt = i.userAnswer ? (opts.find(o=>o.startsWith(i.userAnswer+'.'))||i.userAnswer) : '未答';
    const caTxt = opts.find(o=>o.startsWith(String(i.correctAnswer)+'.')) || i.correctAnswer;
    const qtype = i.type || 'single';
    return `<div class="card wi ${sc}" style="margin-bottom:10px">
      <div class="q-meta">
        <span class="domain-badge ${domainClass(i.domain)}">${esc(i.domain)}</span>
        <span style="font-size:12px;color:var(--text-muted)">${i.reviewCount||0}次复习</span>
      </div>
      <div class="q-text" style="font-size:14px">${esc(i.questionText)}</div>
      <div class="wa-display wa-user">❌ 你的答案: ${esc(qtype === 'match' || qtype === 'drag' ? '见解析' : uaTxt)}</div>
      <div class="wa-display wa-correct">✅ 正确答案: ${esc(qtype === 'match' || qtype === 'drag' ? '见解析' : caTxt)}</div>
      <p style="font-size:13px;color:var(--text-secondary);margin:6px 0;line-height:1.6">${esc(i.explanation||'')}</p>
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px">
        <button class="btn btn-sm ${i.status==='need_review'?'btn-primary':''}" onclick="was.updateStatus('${i.id}','need_review');renderWA()">📖 仍需复习</button>
        <button class="btn btn-sm ${i.status==='almost'?'btn-primary':''}" onclick="was.updateStatus('${i.id}','almost');renderWA()">📌 基本掌握</button>
        <button class="btn btn-sm ${i.status==='mastered'?'btn-primary':''}" onclick="was.updateStatus('${i.id}','mastered');renderWA()">✅ 已掌握</button>
        <button class="btn btn-sm btn-danger" onclick="was.remove('${i.id}');renderWA()">🗑️</button>
      </div>
    </div>`;
  }).join('');
}

function populateDomFilter() {
  const sel = document.getElementById('wa-dom');
  if (!sel) return;
  const items = was.getAll();
  const doms = [...new Set(items.map(i => i.domain))];
  sel.innerHTML = '<option value="">全部域</option>' + doms.map(d => `<option value="${d}">${d}</option>`).join('');
}

function clearWA() {
  confirm('清空错题本？', '建议先导出备份。', () => { was.clear(); renderWA(); toast('已清空'); });
}

async function startWR() {
  const items = was.reviewItems();
  if (!items.length) { toast('没有需要复习的错题'); return; }
  curQs = items.map(i => ({
    id: i.id, text: i.questionText, options: i.options || [],
    answer: i.correctAnswer, explanation: i.explanation, type: i.type || 'single',
    leftItems: i.leftItems || null, rightItems: i.rightItems || null, accepted: i.accepted || null,
    domain: i.domain, difficulty: i.difficulty, source: i.source, tags: i.tags || []
  }));
  sessionStorage.setItem('rq', JSON.stringify(curQs));
  router.go('/exam?file=wrong-review');
}

/* ============================================================
   PLANNER
   ============================================================ */

function renderPlan() {
  const p = storage.get('plan');
  if (!p || !p.weeklyPlans) {
    document.getElementById('planner-empty').style.display = 'block';
    document.getElementById('planner-box').style.display = 'none';
    return;
  }
  document.getElementById('planner-empty').style.display = 'none';
  document.getElementById('planner-box').style.display = 'block';
  document.getElementById('plan-title').textContent = p.title;
  document.getElementById('plan-sub').textContent = p.subtitle;
  document.getElementById('plan-weeks').innerHTML = p.weeklyPlans.map(w => `
    <div class="card wc">
      <div class="wh"><h3>${w.title}</h3><span class="h">⏱ ~${w.estimatedHours}h</span></div>
      ${(w.tasks||[]).filter(t=>t.day<=7).sort((a,b)=>a.day-b.day).map(t =>
        `<div class="ti"><span class="day">${t.dayLabel||'D'+t.day}</span><span class="tp tp-${t.type}">${t.type==='read'?'阅读':t.type==='practice'?'练习':'实验'}</span><span>${t.description}</span><span style="font-size:12px;color:var(--text-muted);margin-left:auto">${t.minutes}min</span></div>`
      ).join('')}
      ${w.milestone ? `<div style="margin-top:6px;font-size:12px;color:var(--green)">🎯 ${w.milestone}</div>` : ''}
    </div>
  `).join('');
}

function clearPlan() { confirm('清除计划？', '', () => { storage.remove('plan'); renderPlan(); }); }

/* ============================================================
   SETTINGS
   ============================================================ */

function setTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const s = storage.get('settings') || {};
  s.theme = t;
  storage.set('settings', s);
  document.querySelectorAll('.theme-opt').forEach(b => b.classList.toggle('active', b.dataset.t === t));
}

function applyTheme() {
  const s = storage.get('settings');
  setTheme(s?.theme || 'dark');
}

function applyLangUI() {
  const s = storage.get('settings');
  const lang = s?.lang || 'en';
  document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.l === lang));
}

/* ============================================================
   Language setting (EN / Bilingual)
   ============================================================ */

function getLang() {
  const s = storage.get('settings');
  return s?.lang || 'en';
}

function setLang(l) {
  const s = storage.get('settings') || {};
  s.lang = l;
  storage.set('settings', s);
  document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.l === l));
  // Re-render current question if in an exam
  if (engine && engine.current().q) {
    if (document.getElementById('mock-exam')?.style.display !== 'none') renderQ();
    if (document.getElementById('lt-exam')?.style.display !== 'none') renderLT();
  }
}

function qText(q) {
  const lang = getLang();
  // testlet 题不需要单独的题干，文本在 renderOpts 里处理
  if (q.type === 'testlet') return '';
  if (lang === 'bilingual') {
    const en = q.textEn || q.text;
    const cn = q.textCn || en;
    if (en !== cn) {
      return `<div class="q-text-en">${en}</div><div class="q-text-cn">${cn}</div>`;
    }
  }
  return `<div class="q-text">${q.textEn || q.text}</div>`;
}

function renderOpts(q, selAns) {
  const t = q.type || 'single';
  const opts = q.optionsEn || q.options;
  
  let html;
  
  // ---- match: 拖拽匹配 ----
  if (t === 'match') {
    const leftItems = q.leftItems || [];
    const rightItems = q.rightItems || [];
    const matches = selAns ? selAns.split(',') : [];
    // Build match state: for each right slot, which left index is placed there
    const placed = {};
    matches.forEach((li, ri) => { if (li !== '') placed[ri] = parseInt(li); });
    const usedLeft = new Set(Object.values(placed));
    
    html = '<div class="match-area">';
    html += '<div class="match-cols"><div class="match-left"><div class="match-col-header">选项</div>';
    leftItems.forEach((item, i) => {
      const isUsed = usedLeft.has(i);
      // Show the matched description name if placed
      let matchedTo = '';
      if (isUsed) {
        for (const [ri, li] of Object.entries(placed)) {
          if (li === i) { matchedTo = rightItems[parseInt(ri)]; break; }
        }
      }
      html += `<div class="match-item ${isUsed?'used':''}">${item}${isUsed ? '<br><span class="match-matched">→ '+matchedTo+'</span>' : ''}</div>`;
    });
    html += '</div><div class="match-right"><div class="match-col-header">请为每条描述选择对应的选项</div>';
    rightItems.forEach((item, i) => {
      const li = placed[i];
      html += `<div class="match-slot">
        <div class="match-desc">${item}</div>
        <select class="match-select" data-q="${q.id}" data-ri="${i}" onchange="matchSelect(this)">
          <option value="">-- 请选择 --</option>
          ${leftItems.map((liItem, liIdx) => {
            const selected = placed[i] === liIdx ? 'selected' : '';
            const disabled = usedLeft.has(liIdx) && placed[i] !== liIdx ? 'disabled' : '';
            return `<option value="${liIdx}" ${selected} ${disabled}>${liItem}</option>`;
          }).join('')}
        </select>
      </div>`;
    });
    html += '</div></div>';
    html += `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
      <span style="font-size:12px;color:var(--text-muted)">为每条描述从下拉框中选择对应的选项</span>
      <button class="btn btn-sm" onclick="resetMatch('${q.id}')">重置</button>
    </div>`;
    
  // ---- testlet: 场景题 ----
  } else if (t === 'testlet') {
    const scenario = q.scenario || '';
    const questions = q.testletQuestions || [];
    let ansArr = [];
    try { ansArr = selAns ? JSON.parse(selAns) : []; } catch {}
    
    html = `<div class="testlet-scenario">${scenario.replace(/'([^']+)'/g, "<code>$1</code>")}</div>`;
    questions.forEach((sq, qi) => {
      const sqAns = ansArr[qi] || '';
      const sqType = sq.type || 'single';
      const isMulti = sqType === 'multiple';
      const selParts = sqAns ? sqAns.split(',') : [];
      
      html += `<div class="testlet-q">
        <div class="testlet-q-header">问题 ${qi+1}:</div>
        <div class="q-text">${sq.text}</div>`;
      
      (sq.options || []).forEach(o => {
        const k = o.charAt(0);
        const active = isMulti ? selParts.includes(k) : sqAns === k;
        const click = isMulti ? `multiTestlet('${q.id}',${qi},'${k}')` : `ansTestlet('${q.id}',${qi},'${k}')`;
        html += `<div class="option ${active?'sel':''}" onclick="${click}">${o}${isMulti && active?' ✓':''}</div>`;
      });
      
      if (isMulti) html += '<div style="font-size:12px;color:var(--text-muted);margin:4px 0">多选：点击选择多个选项</div>';
      html += '</div>';
    });
    html += `<div style="margin-top:8px;font-size:12px;color:var(--text-muted)">场景题：阅读场景，回答所有子问题</div>`;
  
  // ---- single / boolean ----
  } else if (t === 'single' || t === 'boolean') {
    html = '';
    opts.forEach(o => {
      const k = o.charAt(0);
      const isSel = selAns === k;
      html += `<div class="option ${isSel?'sel':''}" onclick="ansEx('${q.id}','${k}')">${o}</div>`;
    });
  } else if (t === 'multiple') {
    const selParts = selAns ? selAns.split(',') : [];
    html = '';
    opts.forEach(o => {
      const k = o.charAt(0);
      const active = selParts.includes(k);
      html += `<div class="option ${active?'sel':''}" onclick="multiEx('${q.id}','${k}')">${o}${active?' ✓':''}</div>`;
    });
    html += '<div style="margin-top:8px;font-size:12px;color:var(--text-muted)">多选：点击选择多个选项</div>';
  } else if (t === 'fill') {
    html = `<input id="fill-input" type="text" class="fill-input" value="${selAns||''}" placeholder="在此输入答案..." autocomplete="off" style="width:100%;padding:12px 16px;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text-primary);font-size:16px;font-family:inherit">
      <div style="margin-top:8px;display:flex;gap:6px">
        <button class="btn btn-sm btn-primary" onclick="fillEx('${q.id}')">确认答案</button>
      </div>`;
  } else if (t === 'drag') {
    const order = selAns ? selAns.split(',').map(Number) : opts.map((_,i) => i);
    html = `<div class="drag-list" data-q="${q.id}">`;
    order.forEach((itemIdx, pos) => {
      const isSel = _dragSelectedPos === pos;
      html += `<div class="drag-item ${isSel?'sel':''}" data-pos="${pos}" draggable="true"
        ondragstart="dragStart(event,${pos})" ondrop="dragDrop(event,${pos})" ondragover="event.preventDefault()"
        onclick="selectDrag(${pos})">
        <span class="drag-pos">${pos+1}</span>
        <span class="drag-text">${opts[itemIdx]}</span>
      </div>`;
    });
    html += `</div>`;
    html += `<div style="display:flex;gap:6px;margin-top:8px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-sm ${_dragSelectedPos===null?'disabled':''}" onclick="moveDrag('${q.id}',-1)" ${_dragSelectedPos===null?'disabled':''}>▲ 上移</button>
      <button class="btn btn-sm ${_dragSelectedPos===null?'disabled':''}" onclick="moveDrag('${q.id}',1)" ${_dragSelectedPos===null?'disabled':''}>▼ 下移</button>
      <button class="btn btn-sm" onclick="resetDrag('${q.id}')">↺ 重置</button>
    </div>`;
    html += `<div style="font-size:12px;color:var(--text-muted);margin-top:6px;text-align:center">点击选中项目，再用上下按钮移动；或直接拖拽到目标位置</div>`;
  }
  return html;
}

function updateStorageSize() {
  const st = storage.stats();
  const el = document.getElementById('sz');
  if (el) el.textContent = (st.totalSize / 1024).toFixed(1) + ' KB';
}

async function importData() {
  try { const r = await storage.import(); toast(`导入 ${r.count} 项`); renderHomeStats(); renderWA(); updateStorageSize(); }
  catch(e) { if (e.message !== '取消') toast(e.message); }
}

function clearAll() { confirm('清除所有数据？', '建议先导出备份。', () => { storage.clear(); toast('已清除'); renderHomeStats(); renderWA(); updateStorageSize(); }); }

/* ============================================================
   HELPERS
   ============================================================ */

function domainClass(d) {
  const m = {
    'Network Fundamentals':'dn-nf','Network Access':'dn-na','IP Connectivity':'dn-ic',
    'IP Services':'dn-is','Security Fundamentals':'dn-sf','Automation':'dn-ap',
    'Architecture':'dn-na','Virtualization':'dn-is','Infrastructure':'dn-ic',
    'Network Assurance':'dn-ap','Security':'dn-sf',
    'Ethernet Switching':'dn-na','IP Routing':'dn-ic',
    'WAN Technologies':'dn-is','Network Management':'dn-ap',
    'Advanced IP Routing':'dn-ic','Switching':'dn-na',
    'MPLS/VPN':'dn-sf','Network Reliability':'dn-ap',
    'SDN & Automation':'dn-ap'
  };
  return m[d] || 'dn-nf';
}

function saveRec(r) {
  const recs = storage.get('recs') || [];
  recs.unshift({ id:r.id, type:r.type, target:r.target, date:r.date, score:r.score, total:r.total, correct:r.correct, timeSpentSeconds:r.timeSpentSeconds, level:r.level });
  if (recs.length > 50) recs.length = 50;
  storage.set('recs', recs);
}

/* ============================================================
   Modal / Toast
   ============================================================ */

function confirm(title, msg, onOk) {
  document.getElementById('modal-t').textContent = title;
  document.getElementById('modal-msg').textContent = msg;
  document.getElementById('modal').classList.add('open');
  document.getElementById('modal-confirm').onclick = () => { closeModal(); if (onOk) onOk(); };
}

function closeModal() { document.getElementById('modal').classList.remove('open'); }

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 2500);
}

/* ============================================================
   Handle wrong-review redirect
   ============================================================ */

window.addEventListener('page-change', (e) => {
  if (e.detail.page === 'page-exam') {
    const rq = sessionStorage.getItem('rq');
    if (rq && !e.detail.params.get('file')) {
      sessionStorage.removeItem('rq');
      curQs = JSON.parse(rq);
      document.getElementById('mock-list').style.display = 'none';
      document.getElementById('mock-exam').style.display = 'block';
      document.getElementById('exam-name').textContent = `错题重练 (${curQs.length} 题)`;
      engine = new ExamEngine({ questions: curQs, mode: 'wrong-review', timeLimit: 0, allowBack: true });
      engine.start();
      renderQ();
    }
  }
});
