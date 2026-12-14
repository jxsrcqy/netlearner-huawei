/**
 * exam-engine.js — 考试状态机
 *
 * 无状态设计，所有状态由调用方维护。
 * 提供：答题、导航、标记、判分。
 */

class ExamEngine {
  constructor(cfg) {
    this.qs = cfg.questions || [];
    this.mode = cfg.mode || 'mock-exam';
    this.timeLimit = cfg.timeLimit || 0;  // 分钟
    this.allowBack = cfg.allowBack !== undefined ? cfg.allowBack : true;
    this.target = cfg.target || null;

    this._idx = 0;
    this._ans = {};    // { qId: 'A' }
    this._marked = {}; // { qId: true }
    this._remaining = this.timeLimit * 60;
    this._start = null;
    this._status = 'pending';
    this._result = null;
    this._timer = null;
  }

  start() {
    if (this._status !== 'pending') return;
    this._status = 'in_progress';
    this._start = Date.now();
    this._idx = 0;
    if (this.timeLimit > 0) {
      this._timer = setInterval(() => {
        this._remaining--;
        if (this._remaining <= 0) { this.submit(); }
      }, 1000);
    }
    return this.current();
  }

  current() {
    return {
      q: this.qs[this._idx] || null,
      idx: this._idx,
      total: this.qs.length,
      answered: Object.keys(this._ans).length
    };
  }

  answer(qId, opt) { if (this._status === 'in_progress') this._ans[qId] = opt; }

  /** 多选 toggle：在已有答案中增/删一个选项 */
  toggleChoice(qId, opt) {
    if (this._status !== 'in_progress') return;
    let cur = this._ans[qId] || '';
    const parts = cur ? cur.split(',').filter(Boolean) : [];
    const idx = parts.indexOf(opt);
    if (idx >= 0) parts.splice(idx, 1); else parts.push(opt);
    this._ans[qId] = parts.sort().join(',');
  }

  /** 判断一道题的答案是否正确（支持多题型） */
  static check(q, ua) {
    if (ua === null || ua === undefined || ua === '') return false;
    const t = q.type || 'single';
    if (t === 'single' || t === 'drag' || t === 'boolean') return ua === q.answer;
    if (t === 'match') {
      const aParts = (q.answer || '').split(',');
      const uParts = String(ua).split(',');
      if (aParts.length !== uParts.length) return false;
      return aParts.every((v, i) => v === uParts[i]);
    }
    if (t === 'multiple') {
      const aParts = (q.answer || '').split(',').filter(Boolean).sort().join(',');
      const uParts = String(ua).split(',').filter(Boolean).sort().join(',');
      return aParts === uParts;
    }
    if (t === 'fill') {
      const norm = x => String(x).trim().toLowerCase();
      const accepted = (q.accepted && q.accepted.length) ? q.accepted : [q.answer];
      return accepted.some(a => norm(a) === norm(ua));
    }
    if (t === 'testlet') {
      try {
        const aArr = JSON.parse(q.answer);
        const uArr = JSON.parse(ua);
        if (!Array.isArray(aArr) || !Array.isArray(uArr)) return false;
        return aArr.every((a, i) => uArr[i] === a);
      } catch { return false; }
    }
    return ua === q.answer;
  }

  _isCorrect(q, ua) { return ExamEngine.check(q, ua); }

  go(dir) {
    if (this._status !== 'in_progress') return null;
    const t = dir === 'next' ? this._idx + 1 : this._idx - 1;
    if (t < 0 || t >= this.qs.length) return null;
    if (dir === 'prev' && !this.allowBack) return null;
    this._idx = t;
    return this.current();
  }

  jump(i) {
    if (this._status !== 'in_progress' || i < 0 || i >= this.qs.length) return null;
    this._idx = i;
    return this.current();
  }

  toggleMark(qId) {
    if (this._marked[qId]) { delete this._marked[qId]; return false; }
    this._marked[qId] = true; return true;
  }

  isMarked(qId) { return !!this._marked[qId]; }

  getAns(qId) { return this._ans[qId] || null; }

  submit() {
    if (this._status === 'submitted') return this._result;
    this._status = 'submitted';
    if (this._timer) { clearInterval(this._timer); this._timer = null; }

    const spent = this._start ? Math.floor((Date.now() - this._start) / 1000) : 0;
    const domains = {};
    let correct = 0, incorrect = 0, unanswered = 0;
    const wrong = [];

    this.qs.forEach(q => {
      if (!domains[q.domain]) domains[q.domain] = { total: 0, correct: 0 };
      domains[q.domain].total++;

      const ua = this._ans[q.id];
      if (!ua) {
        incorrect++; unanswered++;
        wrong.push(this._makeWrong(q, null));
      } else if (this._isCorrect(q, ua)) {
        correct++; domains[q.domain].correct++;
      } else {
        incorrect++;
        wrong.push(this._makeWrong(q, ua));
      }
    });

    Object.keys(domains).forEach(d => {
      domains[d].pct = Math.round((domains[d].correct / domains[d].total) * 100);
    });

    const total = this.qs.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const level = score >= 85 ? 'advanced' : score >= 60 ? 'intermediate' : 'beginner';
    const review = this.qs.map(q => {
      const ua = this._ans[q.id] || null;
      return {
        id: q.id, type: q.type || 'single', domain: q.domain || 'Other',
        text: q.text || '', options: q.options || [], answer: q.answer,
        explanation: q.explanation || '', userAnswer: ua,
        isCorrect: ua ? this._isCorrect(q, ua) : false,
        leftItems: q.leftItems || null, rightItems: q.rightItems || null,
        accepted: q.accepted || null
      };
    });

    this._result = {
      id: 'exam_' + Date.now(),
      type: this.mode,
      target: this.target || (window.examMetaCache?.exams?.find(e => e.poolFile === this.qs[0]?.source)?.target) || 'Huawei',
      examTitle: this.examTitle || '',
      date: new Date().toISOString(),
      score, total, correct, incorrect, unanswered,
      timeSpentSeconds: spent,
      domains, level,
      wrongQuestions: wrong,
      review
    };
    return this._result;
  }

  _makeWrong(q, ua) {
    return {
      id: q.id, type: q.type || 'single', questionText: q.text,
      options: q.options || (q.leftItems ? q.leftItems.slice() : []),
      correctAnswer: q.answer, userAnswer: ua, explanation: q.explanation,
      domain: q.domain, difficulty: q.difficulty, source: q.source || this.mode,
      tags: q.tags || [], timestamp: Date.now(),
      status: 'need_review', reviewCount: 0, lastReviewDate: null,
      leftItems: q.leftItems || null, rightItems: q.rightItems || null,
      accepted: q.accepted || null
    };
  }

  status() {
    const answered = [], marked = [], unanswered = [];
    this.qs.forEach(q => {
      if (this._ans[q.id]) answered.push(q.id); else unanswered.push(q.id);
      if (this._marked[q.id]) marked.push(q.id);
    });
    return { answered, marked, unanswered, idx: this._idx, total: this.qs.length };
  }

  timeLeft() { return Math.max(0, this._remaining); }
  state() { return this._status; }

  /**
   * 各认证默认题型比例（与真实考试对标）
   */
  static get TYPE_WEIGHTINGS() {
    return {
      // CCNA 200-301 真实题型分布：~100题/120min, 单选40% 多选25% 拖拽排序15% 拖拽匹配10% 填空5% 场景5%
      'CCNA':        { single:0.40, multiple:0.25, drag:0.15, match:0.10, fill:0.05, testlet:0.05 },
      // CCNP ENCOR 350-401: 单选35% 多选25% 拖拽排序15% 拖拽匹配10% 填空10% 场景5%
      'CCNP ENCOR':  { single:0.35, multiple:0.25, drag:0.15, match:0.10, fill:0.10, testlet:0.05 },
      // HCIA-Datacom: 单选45% 多选25% 判断20% 拖拽10%
      'HCIA':        { single:0.45, multiple:0.25, boolean:0.20, drag:0.10 },
      // HCIP-Datacom: 单选35% 多选25% 拖拽15% 填空15% 判断10%
      'HCIP':        { single:0.35, multiple:0.25, drag:0.15, fill:0.15, boolean:0.10 },
      'HCIA-Datacom': { single:0.42, multiple:0.26, boolean:0.22, fill:0.04, drag:0.03, match:0.03 },
      'HCIP-Datacom': { single:0.35, multiple:0.25, drag:0.15, fill:0.15, boolean:0.10 },
      'HCIE-Datacom': { single:0.50, multiple:0.30, boolean:0.20 },
      'HCIA-Security': { single:0.70, multiple:0.30 },
      'HCIP-Security': { single:0.65, multiple:0.35 },
      'HCIE-Security': { single:0.70, multiple:0.30 },
      'HCIA-Cloud Computing': { single:0.58, multiple:0.42 },
      'HCIP-Cloud Computing': { single:0.70, multiple:0.30 },
      'HCIE-Cloud Computing': { single:0.70, multiple:0.30 },
    };
  }

  /**
   * 水平测试题型比例（仅单选+多选，适合新手）
   */
  static get LEVEL_TEST_WEIGHTINGS() {
    return {
      'CCNA':        { single:0.60, multiple:0.40 },
      'CCNP ENCOR':  { single:0.55, multiple:0.45 },
      'HCIA':        { single:0.65, multiple:0.35 },
      'HCIP':        { single:0.55, multiple:0.45 },
      'HCIA-Datacom': { single:0.65, multiple:0.35 },
      'HCIP-Datacom': { single:0.55, multiple:0.45 },
      'HCIE-Datacom': { single:0.55, multiple:0.45 },
      'HCIA-Security': { single:0.65, multiple:0.35 },
      'HCIP-Security': { single:0.60, multiple:0.40 },
      'HCIE-Security': { single:0.60, multiple:0.40 },
      'HCIA-Cloud Computing': { single:0.60, multiple:0.40 },
      'HCIP-Cloud Computing': { single:0.60, multiple:0.40 },
      'HCIE-Cloud Computing': { single:0.60, multiple:0.40 },
    };
  }

  /**
   * 从大池子按域配比（weightings）和题型配比抽取 N 题。
   * 同时兼容「concept + variants」题库与「逐题平铺」题库。
   */
  static pickFromPool(pool, count, weightings, typeWeightings) {
    if (!pool || !pool.length) return [];
    count = Math.max(1, count || 1);

    const shuffle = arr => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const keyOf = q => q.conceptId || q.id;
    const materialize = q => {
      if (q.variants && q.variants.length > 0) {
        const v = q.variants[Math.floor(Math.random() * q.variants.length)];
        return {
          ...q, text: v.text, options: v.options, answer: v.answer,
          explanation: v.explanation || q.explanation,
          textEn: v.textEn, optionsEn: v.optionsEn, textCn: v.textCn, optionsCn: v.optionsCn,
          leftItems: v.leftItems, rightItems: v.rightItems,
          scenario: v.scenario, testletQuestions: v.testletQuestions, variants: undefined
        };
      }
      return { ...q, variants: undefined };
    };

    const domainEntries = Object.entries(weightings || {}).filter(([, w]) => w > 0);
    if (!domainEntries.length) return [];
    const totalWeight = domainEntries.reduce((s, [, w]) => s + w, 0);

    const byDomain = {};
    pool.forEach(q => {
      const d = q.domain || 'Other';
      if (!byDomain[d]) byDomain[d] = [];
      byDomain[d].push(q);
    });

    const used = new Set();
    const result = [];
    const pick = q => { used.add(keyOf(q)); result.push(materialize(q)); };
    const typeEntries = typeWeightings ? Object.entries(typeWeightings).filter(([, w]) => w > 0) : null;
    const totalTypeWeight = typeEntries ? typeEntries.reduce((s, [, w]) => s + w, 0) : 0;

    domainEntries.forEach(([domain, weight]) => {
      const need = Math.round(count * (weight / totalWeight));
      if (need <= 0) return;
      const domainPool = byDomain[domain] || [];
      let picked = 0;

      if (typeEntries) {
        typeEntries.forEach(([type, tw]) => {
          const tn = Math.round(need * (tw / totalTypeWeight));
          if (tn <= 0) return;
          let got = 0;
          const cands = shuffle(domainPool.filter(q => (q.type || 'single') === type && !used.has(keyOf(q))));
          for (const q of cands) {
            if (got >= tn) break;
            pick(q); got++; picked++;
          }
        });
      }

      if (picked < need) {
        const cands = shuffle(domainPool.filter(q => !used.has(keyOf(q))));
        for (const q of cands) {
          if (picked >= need) break;
          pick(q); picked++;
        }
      }
    });

    if (result.length < count) {
      const rest = shuffle(pool.filter(q => !used.has(keyOf(q))));
      for (const q of rest) {
        if (result.length >= count) break;
        pick(q);
      }
    }
    if (result.length > count) result.length = count;
    return shuffle(result);
  }
}
