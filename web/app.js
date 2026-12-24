(function () {
  const DATA = window.STUDY_DATA;
  const VARIANT_DRILLS = window.VARIANT_DRILLS || [];
  const DRILL_ENGINE = window.DRILL_ENGINE || { generators: [], getBySubject: () => [], generateById: () => null };
  const STORAGE_KEY = "gsat_math_study_state_v1";

  const defaultState = {
    subject: "數A",
    includeBInA: true, // Show 85 overlapping Math B questions as warm-up in Math A mode
    view: "dashboard",
    selectedUnitId: "trig",
    scenario: "current", // current | mastered | rote
    masteredQuestions: {}, // { qId: true }
    masteredDrills: {}, // { drillId: true }
    mistakes: {}, // { qId: true }
    blindChecked: {}, // { "數A-0": true }
    drills: {
      subTab: "tiered", // tiered | generator
      unitFilter: "trig",
      levelFilter: "0", // default to Lv.0 warm-up for confidence-building!
      answers: {}, // { drillId: chosenIdx }
      hints: {}, // { drillId: true }
      genId: "gen-cubic-center",
      genStats: { total: 0, correct: 0, streak: 0 }
    },
    practice: {
      mode: "unit", // unit | year | mistakes | exclusiveB
      filterValue: "trig",
      index: 0,
      selectedChoices: [],
      submitted: false,
      lastScore: null,
      sessionScores: {} // { qId: earnedPts }
    }
  };

  let state = loadState();
  let currentGenProblem = null;
  let currentGenChoice = null;
  let currentGenHint = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        drills: {
          ...structuredClone(defaultState.drills),
          ...(parsed.drills || {}),
          genStats: { ...structuredClone(defaultState.drills.genStats), ...((parsed.drills && parsed.drills.genStats) || {}) }
        },
        practice: { ...structuredClone(defaultState.practice), ...(parsed.practice || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateMistakeBadge();
  }

  function getSubjectQuestions(sub = state.subject) {
    return DATA.questions.filter((q) => q.subject === sub);
  }

  function getSubjectUnits(sub = state.subject) {
    const scopeKey = sub === "數A" ? "scopeA" : "scopeB";
    const countKey = sub === "數A" ? "countA" : "countB";
    return DATA.units
      .filter((u) => u[scopeKey])
      .sort((a, b) => b[countKey] - a[countKey]);
  }

  function rawToGrade(rawScore, sub = state.subject) {
    const step = DATA.gradeStats[sub].avgStep;
    if (rawScore <= 0) return 0;
    const g = Math.ceil(rawScore / step);
    return Math.min(15, Math.max(1, g));
  }

  function computePredictedScore(sub = state.subject) {
    const qs = getSubjectQuestions(sub);
    const bt = DATA.gradeStats[sub].backtest;
    const total = qs.length;
    const masteredCount = qs.filter((q) => state.masteredQuestions[q.id]).length;
    const ratio = total ? masteredCount / total : 0;

    // Blind spot bonus (up to +6 raw points on C-type) & variant drill bonus (up to +4 raw points on B-type)
    const blinds = DATA.blindSpots[sub];
    const blindDone = blinds.filter((_, i) => state.blindChecked[`${sub}-${i}`]).length;
    const blindRatio = blinds.length ? blindDone / blinds.length : 0;

    const subUnitIds = new Set(getSubjectUnits(sub).map((u) => u.id));
    const subDrills = VARIANT_DRILLS.filter((d) => subUnitIds.has(d.unitId));
    const drillsDone = subDrills.filter((d) => state.masteredDrills[d.id]).length;
    const drillRatio = subDrills.length ? drillsDone / subDrills.length : 0;

    if (state.scenario === "mastered") {
      const low = bt.estLow + blindRatio * 4.5 + drillRatio * 2.5;
      const high = Math.min(99, bt.estHigh + blindRatio * 5.5 + drillRatio * 2.5);
      return {
        low: low.toFixed(1),
        high: high.toFixed(1),
        mid: ((low + high) / 2).toFixed(1),
        gradeLow: rawToGrade(low, sub),
        gradeHigh: rawToGrade(high, sub),
        masteredCount,
        total,
        label: "若完全精熟 111–115 考古題知識點"
      };
    }
    if (state.scenario === "rote") {
      const low = sub === "數A" ? 64 : 68;
      const high = sub === "數A" ? 74 : 77;
      return {
        low: low.toFixed(1),
        high: high.toFixed(1),
        mid: ((low + high) / 2).toFixed(1),
        gradeLow: rawToGrade(low, sub),
        gradeHigh: rawToGrade(high, sub),
        masteredCount,
        total,
        label: "若僅背誦考古題原招（刷題記憶型）"
      };
    }

    // Current live progress model
    const base = 22;
    const low = base + ratio * (bt.estLow - base) + blindRatio * 4.5 + drillRatio * 4.0;
    const high = Math.min(99, base + 8 + ratio * (bt.estHigh - (base + 8)) + blindRatio * 5.5 + drillRatio * 4.0);
    return {
      low: low.toFixed(1),
      high: high.toFixed(1),
      mid: ((low + high) / 2).toFixed(1),
      gradeLow: rawToGrade(low, sub),
      gradeHigh: rawToGrade(high, sub),
      masteredCount,
      total,
      label: `依目前精熟 ${masteredCount}/${total} 考古題＋${drillsDone}/${subDrills.length} 變形類題＋${blindDone}/${blinds.length} 防雷`
    };
  }

  function updateMistakeBadge() {
    const qs = getSubjectQuestions();
    const count = qs.filter((q) => state.mistakes[q.id]).length;
    const badge = document.getElementById("mistake-badge");
    if (!badge) return;
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderMath() {
    if (window.renderMathInElement) {
      window.renderMathInElement(document.getElementById("app-main"), {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false
      });
    }
  }

  // ===== VIEW 1: DASHBOARD =====
  function renderDashboard() {
    const sub = state.subject;
    const units = getSubjectUnits(sub);
    const stats = DATA.gradeStats[sub];
    const pred = computePredictedScore(sub);
    const pct = Math.round((pred.masteredCount / pred.total) * 100);
    const countKey = sub === "數A" ? "countA" : "countB";

    return `
      <section class="card hero-predictor">
        <div class="hero-grid">
          <div>
            <span class="hero-eyebrow">111–115 實證回測模型｜${sub} 專屬分數模擬器</span>
            <h2>下一屆（116 學測）即時預估實力</h2>
            <p class="hero-desc">${pred.label}。系統根據 111–114 回測 115 之知識點覆蓋率（${sub === "數A" ? "87%" : "90%"}）與五年官方級距即時推算。</p>

            <div class="scenario-row">
              <button class="pill-btn ${state.scenario === "current" ? "active" : ""}" data-scenario="current">📈 依目前自學進度</button>
              <button class="pill-btn ${state.scenario === "mastered" ? "active" : ""}" data-scenario="mastered">🏆 全部精熟後預估</button>
              <button class="pill-btn ${state.scenario === "rote" ? "active" : ""}" data-scenario="rote">📝 僅刷題記憶型預估</button>
            </div>

            <div style="margin-top:16px;">
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;opacity:0.95;">
                <span>${sub} 歷屆 100 題精熟進度</span>
                <strong>${pred.masteredCount} / ${pred.total} 題 (${pct}%)</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
          </div>

          <div class="score-boxes">
            <div class="score-box">
              <div class="label">預估原始總分（滿分 100）</div>
              <div class="value">${pred.low}–${pred.high}</div>
              <div class="sub">歷年 15 級分均門檻：${stats.avgTop15} 分</div>
            </div>
            <div class="score-box">
              <div class="label">預估學測級分（滿分 15）</div>
              <div class="value">${pred.gradeLow === pred.gradeHigh ? pred.gradeHigh : `${pred.gradeLow}–${pred.gradeHigh}`} 級</div>
              <div class="sub">歷年平均頂標：${stats.avgTopStandard} 級分</div>
            </div>
          </div>
        </div>
      </section>

      <section class="encourage-card">
        <div style="max-width:780px;">
          <div style="font-weight:800;color:#166534;font-size:1rem;margin-bottom:4px;">🌱 信心重建・循序漸進指南（第一志願段考考不好 ≠ 學測考不好）</div>
          <p style="margin:0;font-size:0.88rem;color:#334155;">
            第一志願學校的段考難度往往是學測的 2 倍，挫折感很正常！學測數學重視「基本觀念與穩定拿分」：實證顯示，只要照著 <strong>🌱 Lv.0 暖身 → 🌿 Lv.1 基礎</strong> 穩穩拿下核心基本盤，就已具備<strong>衝擊前標～頂標（10–12 級分）</strong>的底氣；再循序完成 <strong>🌳 Lv.2 變形 → 🏔️ Lv.3 進階</strong> 與歷屆精熟，就能<strong>穩穩超越頂標，直攻 13–15 級分（滿級分）</strong>！一步一步找回手感與自信，你完全做得到。
          </p>
        </div>
        <button class="btn btn-success" id="btn-start-warmup" style="font-size:0.9rem;padding:10px 16px;">🌱 從 Lv.0 觀念暖身開始（建立自信）</button>
      </section>

      <div class="section-head">
        <h3>🎯 依命題權重排序：${sub} 單元投資報酬率總覽（點擊單元直接開始自學）</h3>
        <button class="btn btn-primary" id="btn-quick-practice">⚡ 立即開始高頻單元刷題</button>
      </div>

      <div class="grid-3">
        ${units.map((u) => {
          const uQs = getSubjectQuestions(sub).filter((q) => q.unitId === u.id);
          const uDone = uQs.filter((q) => state.masteredQuestions[q.id]).length;
          const uPct = uQs.length ? Math.round((uDone / uQs.length) * 100) : 0;
          const tag = sub === "數A" ? u.tagA : u.tagB;
          const isZero = u[countKey] === 0;
          const tagClass = isZero ? "warn" : (u.exclusiveB ? "teal" : "");
          return `
            <div class="card unit-card ${u.exclusiveB ? "exclusive" : ""}" data-open-unit="${u.id}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="tag ${tagClass}">${tag}</span>
                  <span style="font-size:0.8rem;color:${isZero ? "var(--warn)" : "var(--text-muted)"};font-weight:700;">5 年出 ${u[countKey]} 題</span>
                </div>
                <h4 style="margin:0 0 6px;font-size:1.02rem;">${u.name}</h4>
                <p style="margin:0;font-size:0.84rem;color:var(--text-muted);">${u.summary}</p>
              </div>
              <div>
                ${isZero ? `
                  <div style="font-size:0.78rem;color:var(--warn);font-weight:600;">
                    ⚠️ 111–115 未單獨命題（0 題）｜點擊熟記核心公式防雷
                  </div>
                ` : `
                  <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);margin-bottom:5px;">
                    <span>精熟進度</span>
                    <strong>${uDone}/${uQs.length} (${uPct}%)</strong>
                  </div>
                  <div class="progress-track-light">
                    <div class="progress-fill-blue" style="width:${uPct}%"></div>
                  </div>
                `}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="section-head" style="margin-top:28px;">
        <h3>📑 111–115 學年度 ${sub} 官方級距與五標對照表</h3>
      </div>
      <div class="card" style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>學年度</th>
              <th>官方級距</th>
              <th>15 級分門檻</th>
              <th>14 級分門檻</th>
              <th>頂標</th>
              <th>前標</th>
              <th>均標</th>
              <th>後標</th>
              <th>底標</th>
            </tr>
          </thead>
          <tbody>
            ${stats.years.map((y) => `
              <tr>
                <td><strong>${y.year} 學年度</strong></td>
                <td>${y.step.toFixed(5)}</td>
                <td><strong>&gt; ${y.top15.toFixed(2)} 分</strong></td>
                <td>&gt; ${y.top14.toFixed(2)} 分</td>
                <td><span class="tag success">${y.standards[0]} 級</span></td>
                <td>${y.standards[1]} 級</td>
                <td>${y.standards[2]} 級</td>
                <td>${y.standards[3]} 級</td>
                <td>${y.standards[4]} 級</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // ===== VIEW 2: UNIT CLASSROOM =====
  function renderClassroom() {
    const sub = state.subject;
    const units = getSubjectUnits(sub);
    if (!units.some((u) => u.id === state.selectedUnitId)) {
      state.selectedUnitId = units[0].id;
    }
    const unit = units.find((u) => u.id === state.selectedUnitId);
    const uQsA = getSubjectQuestions(sub)
      .filter((q) => q.unitId === unit.id)
      .sort((a, b) => b.year - a.year || a.num - b.num);
    const uQsBOverlap = (sub === "數A" && unit.scopeB)
      ? DATA.questions.filter((q) => q.subject === "數B" && q.unitId === unit.id).sort((a, b) => b.year - a.year || a.num - b.num)
      : [];
    const uQs = uQsA;
    const uDone = uQs.filter((q) => state.masteredQuestions[q.id]).length;

    // Group sidebar units by module
    const modules = [...new Set(units.map((u) => u.module))];

    return `
      <div class="classroom-layout">
        <aside class="unit-sidebar">
          ${modules.map((mod) => `
            <div class="sidebar-group-title">${mod}</div>
            ${units.filter((u) => u.module === mod).map((u) => {
              const qs = getSubjectQuestions(sub).filter((q) => q.unitId === u.id);
              const done = qs.filter((q) => state.masteredQuestions[q.id]).length;
              return `
                <button class="sidebar-unit-btn ${u.id === unit.id ? "active" : ""}" data-select-unit="${u.id}">
                  <span>${u.name}</span>
                  <span class="sidebar-count" style="${qs.length === 0 ? "color:var(--warn);" : ""}">${qs.length === 0 ? "0 題" : `${done}/${qs.length}`}</span>
                </button>
              `;
            }).join("")}
          `).join("")}
        </aside>

        <section>
          <div class="card" style="margin-bottom:18px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
              <div>
                <span class="tag ${unit.exclusiveB ? "teal" : ""}">${sub === "數A" ? unit.tagA : unit.tagB}</span>
                <span class="tag" style="margin-left:6px;">${unit.module}</span>
                <h2 style="margin:8px 0 6px;font-size:1.45rem;">${unit.name}</h2>
                <p style="margin:0;color:var(--text-muted);font-size:0.93rem;">${unit.summary}</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary" data-open-print="${unit.id}">🖨️ 列印本單元複習與試題卷</button>
                <button class="btn btn-success" data-open-drills="${unit.id}">🌱 從 Lv.0 暖身循序闖關（4 階）</button>
                ${uQs.length > 0 ? `
                  <button class="btn" data-practice-unit="${unit.id}">✍️ 刷本單元歷屆 ${uQs.length} 題</button>
                  <button class="btn" data-master-unit="${unit.id}">
                    ${uDone === uQs.length ? "✅ 已全部精熟" : "☑️ 一鍵標記全單元精熟"}
                  </button>
                ` : `
                  <span class="tag warn" style="padding:7px 12px;font-size:0.84rem;">⚠️ 111–115 歷屆 0 題（課綱內防雷單元）</span>
                `}
              </div>
            </div>

            <h4 style="margin:18px 0 6px;font-size:0.98rem;">📐 核心知識與必背公式</h4>
            <div class="formula-list">
              ${unit.formulas.map((f) => `<div class="formula-item">$$${f}$$</div>`).join("")}
            </div>

            <div class="grid-2" style="margin-top:16px;">
              <div class="sop-box">
                <h4>🧭 考場解題 SOP（看到關鍵字就出招）</h4>
                <ul>${unit.sop.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
              </div>
              <div class="trap-box">
                <h4>⚠️ 高頻失分陷阱提醒</h4>
                <ul>${unit.traps.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
              </div>
            </div>
          </div>

          <div class="section-head">
            <h3>📖 本單元歷屆試題全收錄（${sub} 共 ${uQs.length} 題${uQs.length > 0 ? "，依年份新→舊" : ""}）</h3>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              ${sub === "數A" && uQsBOverlap.length > 0 ? `
                <button class="btn ${state.includeBInA ? "btn-success" : ""}" id="btn-toggle-b-in-a">
                  ${state.includeBInA ? `✅ 已納入數 B 同單元暖身真題 (+${uQsBOverlap.length} 題)` : `🤝 納入數 B 同單元暖身真題 (+${uQsBOverlap.length} 題)`}
                </button>
              ` : ""}
              <span style="font-size:0.85rem;color:var(--text-muted);">${uQs.length > 0 ? `數 A 已精熟 ${uDone} / ${uQs.length} 題` : "近 5 年尚未單獨出題"}</span>
            </div>
          </div>

          ${sub === "數A" && state.includeBInA && uQsBOverlap.length > 0 ? `
            <div style="margin-bottom:18px;">
              <div style="font-size:0.9rem;font-weight:700;color:#0f766e;margin-bottom:10px;padding:8px 12px;background:var(--accent-soft);border-radius:10px;border:1px solid #99f6e4;">
                🌱 數 B 同單元暖身真題（${uQsBOverlap.length} 題）— 同為大考中心命題但較親切，建議數 A 考生先寫這裡建立手感！
              </div>
              ${uQsBOverlap.map((q) => renderQuestionCard(q)).join("")}
              ${uQs.length > 0 ? `
                <div style="font-size:0.9rem;font-weight:700;color:var(--primary-dark);margin:18px 0 10px;padding:8px 12px;background:var(--primary-soft);border-radius:10px;border:1px solid #bfdbfe;">
                  🔥 數 A 正式歷屆真題（${uQs.length} 題）— 進階實戰區
                </div>
              ` : ""}
            </div>
          ` : ""}

          ${uQs.length > 0 ? uQs.map((q) => renderQuestionCard(q)).join("") : `
            <div class="card" style="text-align:center;padding:34px 20px;background:var(--warn-soft);border-color:#fde68a;">
              <h4 style="margin:0 0 8px;color:#92400e;">本單元在 111–115 學年度 ${sub} 正式試卷中共有 0 題</h4>
              <p style="margin:0;font-size:0.9rem;color:#78350f;">
                此主題仍屬於 108 課綱 ${sub} 學測正式測驗範圍！如同 115 數 B 突然考出前四年沒考的「二維數據迴歸直線」，建議你務必熟記上方核心公式與解題 SOP，避免下一屆輪動突襲失分。
              </p>
            </div>
          `}
        </section>
      </div>
    `;
  }

  function renderQuestionCard(q) {
    const isMastered = !!state.masteredQuestions[q.id];
    const isMistake = !!state.mistakes[q.id];
    return `
      <article class="q-card ${isMastered ? "mastered" : ""}" id="card-${q.id}">
        <div class="q-header">
          <div class="q-meta">
            <span class="tag">${q.year} 學測 ${q.subject}</span>
            <span class="tag teal">第 ${q.num} 題｜${q.type} (${q.points}分)</span>
            ${isMastered ? `<span class="tag success">✅ 已精熟</span>` : ""}
            ${isMistake ? `<span class="tag danger">🔖 錯題本</span>` : ""}
          </div>
          <div class="q-actions">
            <button class="btn ${isMastered ? "btn-success" : ""}" data-toggle-master="${q.id}">
              ${isMastered ? "✅ 已精熟" : "⬜ 標記精熟"}
            </button>
            <button class="btn ${isMistake ? "btn-warn" : ""}" data-toggle-mistake="${q.id}">
              ${isMistake ? "🔖 移除錯題" : "🔖 加入錯題本"}
            </button>
          </div>
        </div>

        <div class="q-text">${escapeHtml(q.text)}</div>

        <div class="q-actions">
          <button class="btn btn-primary" data-toggle-reveal="ans-${q.id}">💡 顯示考點解析與官方答案</button>
          ${q.pdfExam ? `<a class="btn" href="${encodeURI(q.pdfExam)}" target="_blank">📄 原卷 PDF（看圖表）</a>` : ""}
          ${q.num >= 18 && q.pdfRubric ? `<a class="btn" href="${encodeURI(q.pdfRubric)}" target="_blank">📋 非選評分原則 PDF</a>` : ""}
        </div>

        <div id="ans-${q.id}" class="reveal-panel hidden">
          <div style="margin-bottom:6px;"><strong>✅ 官方參考答案：</strong>${q.answer}</div>
          <div><strong>🔑 核心考點與解題關鍵：</strong>${q.concept}</div>
        </div>
      </article>
    `;
  }

  // ===== VIEW 3: INTERACTIVE PRACTICE =====
  function getPracticePool() {
    const sub = state.subject;
    const all = getSubjectQuestions(sub);
    const p = state.practice;
    if (p.mode === "year") {
      const yr = Number(p.filterValue) || 115;
      return all.filter((q) => q.year === yr).sort((a, b) => a.num - b.num);
    }
    if (p.mode === "mistakes") {
      return all.filter((q) => state.mistakes[q.id]);
    }
    if (p.mode === "exclusiveB") {
      return DATA.questions.filter((q) => q.subject === "數B" && (q.unitId === "sphere_geo" || q.unitId === "perspective_conic"));
    }
    // default: unit
    const units = getSubjectUnits(sub);
    const uid = units.some((u) => u.id === p.filterValue) ? p.filterValue : units[0].id;
    return all.filter((q) => q.unitId === uid).sort((a, b) => b.year - a.year || a.num - b.num);
  }

  function parseOfficialChoices(ansStr) {
    const matches = ansStr.match(/\(([1-5])\)/g);
    if (!matches) return [];
    return matches.map((m) => m.replace(/[()]/g, ""));
  }

  function gradeChoiceQuestion(q, selected) {
    const official = parseOfficialChoices(q.answer);
    if (!official.length) return null;
    if (q.type.includes("多選")) {
      // CEEC 108 GSAT rule: 5 pts, each mismatch (missing or extra) deducts 2 pts: 0 wrong=5, 1 wrong=3, 2 wrong=1, >=3 wrong=0
      let wrongCount = 0;
      for (const opt of ["1", "2", "3", "4", "5"]) {
        const inOff = official.includes(opt);
        const inSel = selected.includes(opt);
        if (inOff !== inSel) wrongCount++;
      }
      const pts = wrongCount === 0 ? 5 : wrongCount === 1 ? 3 : wrongCount === 2 ? 1 : 0;
      return { pts, max: q.points, wrongCount, official };
    } else {
      const ok = selected.length === 1 && selected[0] === official[0];
      return { pts: ok ? q.points : 0, max: q.points, wrongCount: ok ? 0 : 1, official };
    }
  }

  function renderPractice() {
    const sub = state.subject;
    const units = getSubjectUnits(sub);
    const p = state.practice;
    const pool = getPracticePool();
    if (p.index >= pool.length) p.index = 0;
    const q = pool[p.index];

    const sessionEarned = Object.values(p.sessionScores).reduce((a, b) => a + b, 0);
    const sessionCount = Object.keys(p.sessionScores).length;

    return `
      <section class="card" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button class="btn ${p.mode === "unit" ? "btn-primary" : ""}" data-pmode="unit">📚 依單元刷題</button>
            <button class="btn ${p.mode === "year" ? "btn-primary" : ""}" data-pmode="year">📝 依年份整卷模擬</button>
            <button class="btn ${p.mode === "mistakes" ? "btn-primary" : ""}" data-pmode="mistakes">🔖 錯題本專攻</button>
            ${sub === "數B" ? `<button class="btn ${p.mode === "exclusiveB" ? "btn-primary" : ""}" data-pmode="exclusiveB">🌟 數B 專屬必拿衝刺</button>` : ""}
          </div>

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            ${p.mode === "unit" ? `
              <select id="practice-filter" class="btn" style="padding:7px 10px;">
                ${units.map((u) => {
                  const cnt = sub === "數A" ? u.countA : u.countB;
                  return `<option value="${u.id}" ${p.filterValue === u.id ? "selected" : ""} ${cnt === 0 ? "disabled" : ""}>${u.name} (${cnt}題${cnt === 0 ? " - 未命題" : ""})</option>`;
                }).join("")}
              </select>
            ` : ""}
            ${p.mode === "year" ? `
              <select id="practice-filter" class="btn" style="padding:7px 10px;">
                ${[115, 114, 113, 112, 111].map((yr) => `<option value="${yr}" ${Number(p.filterValue) === yr ? "selected" : ""}>${yr} 學年度 ${sub}（20題）</option>`).join("")}
              </select>
            ` : ""}
            <span class="tag success">本次作答：${sessionCount} 題｜累積得分 ${sessionEarned} 分</span>
          </div>
        </div>
      </section>

      ${!q ? `
        <div class="card" style="text-align:center;padding:48px 20px;">
          <h3>目前清單中沒有題目</h3>
          <p style="color:var(--text-muted);">若是「錯題本專攻」，請先在單元教室或刷題時將不熟的題目加入錯題本！</p>
        </div>
      ` : renderPracticeQuestion(q, p.index, pool.length)}
    `;
  }

  function renderPracticeQuestion(q, idx, total) {
    const p = state.practice;
    const isChoice = q.type.includes("單選") || q.type.includes("多選");
    const isMulti = q.type.includes("多選");
    const officialChoices = parseOfficialChoices(q.answer);
    const unitObj = DATA.units.find((u) => u.id === q.unitId);

    let feedbackHtml = "";
    if (p.submitted) {
      if (isChoice && p.lastScore) {
        const cls = p.lastScore.pts === p.lastScore.max ? "ok" : p.lastScore.pts > 0 ? "partial" : "bad";
        feedbackHtml = `
          <div class="feedback-banner ${cls}">
            ${p.lastScore.pts === p.lastScore.max ? "🎉 完全正確！" : p.lastScore.pts > 0 ? "⚡ 部分得分（依大考中心多選倒扣計分）" : "❌ 答錯了，建議加入錯題本並複習考點！"}
            本題得分：<strong>${p.lastScore.pts} / ${p.lastScore.max} 分</strong>（官方答案：${q.answer}）
          </div>
        `;
      }
    }

    return `
      <div class="card">
        <div class="q-header">
          <div class="q-meta">
            <span class="tag">${idx + 1} / ${total}</span>
            <span class="tag">${q.year} 學測 ${q.subject} 第 ${q.num} 題</span>
            <span class="tag teal">${q.type}（${q.points} 分）</span>
            <span class="tag">${unitObj ? unitObj.name : q.unitRaw}</span>
          </div>
          <div class="q-actions">
            <button class="btn" id="btn-prev-q" ${idx === 0 ? "disabled" : ""}>← 上一題</button>
            <button class="btn" id="btn-next-q" ${idx >= total - 1 ? "disabled" : ""}>下一題 →</button>
          </div>
        </div>

        <div class="q-text">${escapeHtml(q.text)}</div>

        <div style="margin:12px 0;">
          ${isChoice ? `
            <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:6px;">
              ${isMulti ? "多選題（請點選所有正確選項，依大考中心規定錯 1 選項扣 2 分）：" : "單選題（請點選 1 個正確選項）："}
            </div>
            <div class="choice-grid">
              ${["1", "2", "3", "4", "5"].map((opt) => {
                let cls = "";
                const sel = p.selectedChoices.includes(opt);
                if (p.submitted) {
                  if (officialChoices.includes(opt)) cls = "correct";
                  else if (sel) cls = "wrong";
                } else if (sel) {
                  cls = "selected";
                }
                return `<button class="choice-btn ${cls}" data-choice="${opt}" ${p.submitted ? "disabled" : ""}>(${opt})</button>`;
              }).join("")}
            </div>
            ${!p.submitted ? `<button class="btn btn-primary" id="btn-submit-choice">✅ 送出對答案</button>` : ""}
          ` : `
            <div style="font-size:0.88rem;color:var(--text-muted);margin-bottom:10px;">
              本題為<strong>${q.type}</strong>，建議在紙上完整演算後，點擊下方核對官方答案與評分原則並自評得分：
            </div>
            ${!p.submitted ? `
              <button class="btn btn-primary" id="btn-reveal-self">👀 展開官方答案與解析並自評</button>
            ` : `
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                <button class="btn btn-success" data-self-score="${q.points}">✅ 我完全答對（+${q.points} 分並標記精熟）</button>
                <button class="btn btn-warn" data-self-score="${Math.round(q.points * 0.5)}">⚡ 寫出部分步驟（+${Math.round(q.points * 0.5)} 分）</button>
                <button class="btn" data-self-score="0">❌ 不會／算錯（+0 分並加入錯題本）</button>
              </div>
            `}
          `}
        </div>

        ${feedbackHtml}

        ${p.submitted ? `
          <div class="reveal-panel">
            <div style="margin-bottom:6px;"><strong>✅ 官方參考答案：</strong>${q.answer}</div>
            <div style="margin-bottom:10px;"><strong>🔑 核心考點與解題關鍵：</strong>${q.concept}</div>
            <div class="q-actions">
              <button class="btn ${state.masteredQuestions[q.id] ? "btn-success" : ""}" data-toggle-master="${q.id}">
                ${state.masteredQuestions[q.id] ? "✅ 已精熟" : "⬜ 標記精熟"}
              </button>
              <button class="btn ${state.mistakes[q.id] ? "btn-warn" : ""}" data-toggle-mistake="${q.id}">
                ${state.mistakes[q.id] ? "🔖 已在錯題本" : "🔖 加入錯題本"}
              </button>
              ${q.pdfExam ? `<a class="btn" href="${encodeURI(q.pdfExam)}" target="_blank">📄 開啟原卷 PDF</a>` : ""}
              ${q.num >= 18 && q.pdfRubric ? `<a class="btn" href="${encodeURI(q.pdfRubric)}" target="_blank">📋 非選評分原則 PDF</a>` : ""}
              ${idx < total - 1 ? `<button class="btn btn-primary" id="btn-next-q-2">繼續下一題 →</button>` : ""}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  // ===== VIEW 4: VARIANT DRILLS & INFINITE GENERATOR =====
  function renderDrills() {
    const sub = state.subject;
    const ds = state.drills;
    const units = getSubjectUnits(sub);
    const subUnitIds = new Set(units.map((u) => u.id));
    const subDrills = VARIANT_DRILLS.filter((d) => subUnitIds.has(d.unitId));
    const masteredCnt = subDrills.filter((d) => state.masteredDrills[d.id]).length;

    return `
      <section class="card" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="tag success">🌱 循序漸進・不傷自信心｜從暖身到進階四段闖關</span>
            <h2 style="margin:6px 0 4px;font-size:1.35rem;">🧪 同概念變形訓練中心（${sub}）</h2>
            <p style="margin:0;color:var(--text-muted);font-size:0.88rem;">
              每個單元都從超友善的 <strong>Lv.0 觀念暖身</strong> 開始，一步步進階到 Lv.1 基礎 → Lv.2 變形 → Lv.3 進階整合，先穩穩累積成就感，再把高頻題刷到反射動作！
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn ${ds.subTab === "tiered" ? "btn-primary" : ""}" data-drill-tab="tiered">
              🪜 四階循序闖關庫（${masteredCnt}/${subDrills.length}）
            </button>
            <button class="btn ${ds.subTab === "generator" ? "btn-primary" : ""}" data-drill-tab="generator">
              ⚡ 無限隨機刷題機（連勝 ${ds.genStats.streak} 🔥）
            </button>
          </div>
        </div>
      </section>

      ${ds.subTab === "tiered" ? renderTieredDrills(units, subDrills) : renderInfiniteGenerator(sub)}
    `;
  }

  function renderTieredDrills(units, subDrills) {
    const ds = state.drills;
    if (ds.unitFilter !== "all" && !units.some((u) => u.id === ds.unitFilter)) {
      ds.unitFilter = units[0].id;
    }
    const filtered = subDrills.filter((d) => {
      if (ds.unitFilter !== "all" && d.unitId !== ds.unitFilter) return false;
      if (ds.levelFilter !== "all" && String(d.level) !== String(ds.levelFilter)) return false;
      return true;
    });
    const keys = ["A", "B", "C", "D"];
    const ladderMeta = [
      { lvl: "0", icon: "🌱", name: "Lv.0 觀念暖身", sub: "一步到位・建立信心" },
      { lvl: "1", icon: "🌿", name: "Lv.1 基礎直球", sub: "穩拿學測基本分" },
      { lvl: "2", icon: "🌳", name: "Lv.2 條件變形", sub: "看穿陷阱與逆推" },
      { lvl: "3", icon: "🏔️", name: "Lv.3 進階整合", sub: "跨單元衝刺頂標" }
    ];

    const unitDrills = ds.unitFilter === "all" ? subDrills : subDrills.filter((d) => d.unitId === ds.unitFilter);

    return `
      <div class="card" style="margin-bottom:14px;padding:14px 18px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <label style="font-size:0.86rem;font-weight:700;">選擇單元：</label>
          <select id="drill-unit-filter" class="btn" style="padding:7px 10px;">
            ${units.map((u) => {
              const done = subDrills.filter((d) => d.unitId === u.id && state.masteredDrills[d.id]).length;
              return `<option value="${u.id}" ${ds.unitFilter === u.id ? "selected" : ""}>${u.name}（已完成 ${done}/4 階）</option>`;
            }).join("")}
            <option value="all" ${ds.unitFilter === "all" ? "selected" : ""}>全部 ${units.length} 個單元（共 ${subDrills.length} 題）</option>
          </select>
          <button class="btn ${ds.levelFilter === "all" ? "btn-primary" : ""}" data-set-lvl="all">📋 顯示全部難度</button>
        </div>
        <span style="font-size:0.84rem;color:var(--text-muted);">目前顯示 <strong>${filtered.length}</strong> 題</span>
      </div>

      <div class="ladder-bar">
        ${ladderMeta.map((lm) => {
          const lvlItems = unitDrills.filter((d) => String(d.level) === lm.lvl);
          const lvlDone = lvlItems.filter((d) => state.masteredDrills[d.id]).length;
          const cleared = lvlItems.length > 0 && lvlDone === lvlItems.length;
          const active = String(ds.levelFilter) === lm.lvl;
          return `
            <button class="ladder-step ${active ? "active" : ""} ${cleared ? "cleared" : ""}" data-set-lvl="${lm.lvl}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.9rem;">${lm.icon} ${lm.name}</strong>
                <span style="font-size:0.75rem;font-weight:700;color:${cleared ? "var(--success)" : "var(--text-muted)"};">${cleared ? "✅ 過關" : `${lvlDone}/${lvlItems.length}`}</span>
              </div>
              <div style="font-size:0.76rem;color:var(--text-muted);margin-top:2px;">${lm.sub}</div>
            </button>
          `;
        }).join("")}
      </div>

      ${filtered.map((d) => {
        const unitObj = DATA.units.find((u) => u.id === d.unitId);
        const chosen = ds.answers[d.id];
        const answered = chosen !== undefined;
        const isCorrect = answered && chosen === d.answerIndex;
        const lvlClass = d.level === 0 ? "teal" : d.level === 1 ? "success" : d.level === 2 ? "warn" : "danger";
        const nextLvl = d.level < 3 ? d.level + 1 : null;
        return `
          <article class="q-card ${state.masteredDrills[d.id] ? "mastered" : ""}">
            <div class="q-header">
              <div class="q-meta">
                <span class="tag ${lvlClass}">${d.levelTag}</span>
                <span class="tag">${unitObj ? unitObj.name : d.unitId}</span>
                <strong style="font-size:0.96rem;">${escapeHtml(d.title)}</strong>
                ${state.masteredDrills[d.id] ? `<span class="tag success">✅ 已過關</span>` : ""}
              </div>
              <div class="q-actions">
                <button class="btn" data-drill-hint="${d.id}">💡 給我起手提示</button>
                ${answered ? `<button class="btn" data-drill-retry="${d.id}">🔄 再試一次</button>` : ""}
              </div>
            </div>

            <div class="q-text">${d.prompt}</div>

            <div class="drill-option-list">
              ${d.options.map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (idx === d.answerIndex) cls = "correct";
                  else if (idx === chosen) cls = "wrong";
                }
                return `
                  <button class="drill-opt-btn ${cls}" data-drill-pick="${d.id}" data-opt-idx="${idx}" ${answered ? "disabled" : ""}>
                    <span class="drill-opt-key">${keys[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${ds.hints[d.id] ? `<div class="hint-box"><strong>💡 起手拆題提示：</strong>${d.hint}</div>` : ""}

            ${answered ? `
              <div class="feedback-banner ${isCorrect ? "ok" : "bad"}">
                ${isCorrect
                  ? `🎉 太棒了，你穩穩拿下這關！${nextLvl !== null ? "手感正在上來，準備好就能挑戰下一階！" : "你已經完成這個單元的最高階整合題了，超強！"}`
                  : `💡 沒關係！這題剛好幫你抓到一個小盲點（正確答案為 (${keys[d.answerIndex]}) ${d.options[d.answerIndex]}）。看懂底下 3 個步驟後按「🔄 再試一次」，馬上就能把它變成自己的分數 💪`}
              </div>
              <div class="steps-box">
                <strong>📝 溫柔分步詳解：</strong>
                <ol>${d.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
                ${isCorrect && nextLvl !== null && ds.levelFilter !== "all" ? `
                  <div style="margin-top:12px;">
                    <button class="btn btn-primary" data-set-lvl="${nextLvl}">✨ 趁熱打鐵：進入下一階（Lv.${nextLvl}）→</button>
                  </div>
                ` : ""}
              </div>
            ` : ""}
          </article>
        `;
      }).join("")}
    `;
  }

  function renderInfiniteGenerator(sub) {
    const ds = state.drills;
    const gens = DRILL_ENGINE.getBySubject(sub);
    if (!gens.some((g) => g.id === ds.genId)) {
      ds.genId = gens[0].id;
      currentGenProblem = null;
    }
    if (!currentGenProblem || currentGenProblem.meta.id !== ds.genId) {
      currentGenProblem = DRILL_ENGINE.generateById(ds.genId);
      currentGenChoice = null;
      currentGenHint = false;
    }
    const prob = currentGenProblem;
    const answered = currentGenChoice !== null;
    const isCorrect = answered && currentGenChoice === prob.answerIndex;
    const acc = ds.genStats.total ? Math.round((ds.genStats.correct / ds.genStats.total) * 100) : 0;
    const keys = ["A", "B", "C", "D"];

    return `
      <div class="grid-4" style="margin-bottom:18px;">
        ${gens.map((g) => `
          <button class="gen-chip ${g.id === ds.genId ? "active" : ""}" data-select-gen="${g.id}">
            <span class="tag teal" style="margin-bottom:5px;">${g.badge}</span>
            <div style="font-size:0.88rem;font-weight:700;color:var(--text);">${g.name}</div>
          </button>
        `).join("")}
      </div>

      <div class="card">
        <div class="q-header">
          <div class="q-meta">
            <span class="tag teal">⚡ 動態隨機題</span>
            <strong style="font-size:1.02rem;">${prob.meta.name}</strong>
          </div>
          <div class="q-actions">
            <span class="tag success">累積 ${ds.genStats.total} 題｜正確率 ${acc}%｜連勝 ${ds.genStats.streak} 🔥</span>
            <button class="btn btn-primary" id="btn-gen-next">🔄 換一題（新數字）</button>
          </div>
        </div>

        <div class="q-text">${prob.prompt}</div>

        <div class="drill-option-list">
          ${prob.options.map((opt, idx) => {
            let cls = "";
            if (answered) {
              if (idx === prob.answerIndex) cls = "correct";
              else if (idx === currentGenChoice) cls = "wrong";
            }
            return `
              <button class="drill-opt-btn ${cls}" data-gen-pick="${idx}" ${answered ? "disabled" : ""}>
                <span class="drill-opt-key">${keys[idx]}</span>
                <span>${opt}</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="q-actions" style="margin-top:8px;">
          <button class="btn" id="btn-gen-hint">💡 考場拆題提示</button>
          ${answered ? `<button class="btn btn-primary" id="btn-gen-next-2">🔄 再來一題同概念新數字 →</button>` : ""}
        </div>

        ${currentGenHint ? `<div class="hint-box"><strong>💡 考場拆題提示：</strong>${prob.hint}</div>` : ""}

        ${answered ? `
          <div class="feedback-banner ${isCorrect ? "ok" : "bad"}">
            ${isCorrect ? `🎉 太棒了，完全正確！目前連勝 ${ds.genStats.streak} 題，趁熱打鐵再刷一題！` : `💡 沒關係，差一點點而已！正確答案為 (${keys[prob.answerIndex]}) ${prob.options[prob.answerIndex]}，看完底下步驟後按「換一題」再練一次就熟了 💪`}
          </div>
          <div class="steps-box">
            <strong>📝 動態逐步詳解：</strong>
            <ol>${prob.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
          </div>
        ` : ""}
      </div>
    `;
  }

  // ===== VIEW 5: BLIND SPOTS =====
  function renderBlindSpots() {
    const sub = state.subject;
    const list = DATA.blindSpots[sub];
    const done = list.filter((_, i) => state.blindChecked[`${sub}-${i}`]).length;
    return `
      <section class="card" style="margin-bottom:18px;">
        <span class="tag warn">實證回測防雷指南｜補齊最後 10–13 分</span>
        <h2 style="margin:8px 0 6px;">🛡️ 116 學測 ${sub}「衝刺 15 級分」防雷盲區清單</h2>
        <p style="margin:0;color:var(--text-muted);font-size:0.93rem;">
          根據我們以 111–114 回測 115 的研究：精熟考古題已可覆蓋 <strong>${sub === "數A" ? "87%" : "90%"}</strong> 考點，但每年都會出現 1–2 題「前四年未出、但在 108 課綱內」的冷門突襲題或原創壓軸題。每完成一項補強並勾選，首頁的「預估分數模擬器」將同步提升！
        </p>
        <div style="margin-top:12px;font-size:0.88rem;font-weight:700;color:var(--accent);">
          已完成補強：${done} / ${list.length} 項
        </div>
      </section>

      ${list.map((b, i) => {
        const key = `${sub}-${i}`;
        const checked = !!state.blindChecked[key];
        return `
          <label class="blind-card ${checked ? "checked" : ""}">
            <input type="checkbox" data-blind-key="${key}" ${checked ? "checked" : ""} />
            <div>
              <h4 style="margin:0 0 4px;font-size:1.02rem;">${b.title}</h4>
              <p style="margin:0 0 6px;font-size:0.88rem;color:var(--text-muted);"><strong>為何是盲區：</strong>${b.reason}</p>
              <p style="margin:0;font-size:0.88rem;color:#0f766e;"><strong>✅ 補強行動：</strong>${b.action}</p>
            </div>
          </label>
        `;
      }).join("")}
    `;
  }

  // ===== RENDER & EVENT BINDING =====
  function render() {
    // Sync top controls
    document.querySelectorAll(".sub-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.subject === state.subject);
    });
    document.querySelectorAll(".nav-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === state.view);
    });
    updateMistakeBadge();

    const main = document.getElementById("app-main");
    if (state.view === "dashboard") main.innerHTML = renderDashboard();
    else if (state.view === "classroom") main.innerHTML = renderClassroom();
    else if (state.view === "practice") main.innerHTML = renderPractice();
    else if (state.view === "drills") main.innerHTML = renderDrills();
    else if (state.view === "blindspots") main.innerHTML = renderBlindSpots();

    bindDynamicEvents();
    renderMath();
  }

  function bindDynamicEvents() {
    const main = document.getElementById("app-main");

    // Scenario buttons
    main.querySelectorAll("[data-scenario]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scenario = btn.dataset.scenario;
        saveState();
        render();
      });
    });

    // Open unit from dashboard
    main.querySelectorAll("[data-open-unit]").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedUnitId = card.dataset.openUnit;
        state.view = "classroom";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Quick practice button
    const quickBtn = document.getElementById("btn-quick-practice");
    if (quickBtn) {
      quickBtn.addEventListener("click", () => {
        const topUnit = getSubjectUnits()[0];
        state.practice.mode = "unit";
        state.practice.filterValue = topUnit.id;
        state.practice.index = 0;
        state.practice.selectedChoices = [];
        state.practice.submitted = false;
        state.view = "practice";
        saveState();
        render();
      });
    }

    // Sidebar unit switch
    main.querySelectorAll("[data-select-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedUnitId = btn.dataset.selectUnit;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Practice unit from classroom
    main.querySelectorAll("[data-practice-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practice.mode = "unit";
        state.practice.filterValue = btn.dataset.practiceUnit;
        state.practice.index = 0;
        state.practice.selectedChoices = [];
        state.practice.submitted = false;
        state.view = "practice";
        saveState();
        render();
      });
    });

    // Mark whole unit mastered
    main.querySelectorAll("[data-master-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.masterUnit;
        const qs = getSubjectQuestions().filter((q) => q.unitId === uid);
        const allDone = qs.every((q) => state.masteredQuestions[q.id]);
        qs.forEach((q) => {
          if (allDone) delete state.masteredQuestions[q.id];
          else state.masteredQuestions[q.id] = true;
        });
        saveState();
        render();
      });
    });

    // Reveal answer panel
    main.querySelectorAll("[data-toggle-reveal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.toggleReveal);
        if (target) {
          target.classList.toggle("hidden");
          renderMath();
        }
      });
    });

    // Toggle mastered
    main.querySelectorAll("[data-toggle-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleMaster;
        if (state.masteredQuestions[id]) delete state.masteredQuestions[id];
        else state.masteredQuestions[id] = true;
        saveState();
        render();
      });
    });

    // Toggle mistake
    main.querySelectorAll("[data-toggle-mistake]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleMistake;
        if (state.mistakes[id]) delete state.mistakes[id];
        else state.mistakes[id] = true;
        saveState();
        render();
      });
    });

    // Practice mode buttons
    main.querySelectorAll("[data-pmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practice.mode = btn.dataset.pmode;
        if (btn.dataset.pmode === "year") state.practice.filterValue = 115;
        if (btn.dataset.pmode === "unit") state.practice.filterValue = getSubjectUnits()[0].id;
        state.practice.index = 0;
        state.practice.selectedChoices = [];
        state.practice.submitted = false;
        saveState();
        render();
      });
    });

    const pFilter = document.getElementById("practice-filter");
    if (pFilter) {
      pFilter.addEventListener("change", () => {
        state.practice.filterValue = pFilter.value;
        state.practice.index = 0;
        state.practice.selectedChoices = [];
        state.practice.submitted = false;
        saveState();
        render();
      });
    }

    // Practice choices
    main.querySelectorAll("[data-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pool = getPracticePool();
        const q = pool[state.practice.index];
        const opt = btn.dataset.choice;
        if (q.type.includes("多選")) {
          const arr = state.practice.selectedChoices;
          const idx = arr.indexOf(opt);
          if (idx >= 0) arr.splice(idx, 1);
          else arr.push(opt);
        } else {
          state.practice.selectedChoices = [opt];
        }
        render();
      });
    });

    const submitChoice = document.getElementById("btn-submit-choice");
    if (submitChoice) {
      submitChoice.addEventListener("click", () => {
        const pool = getPracticePool();
        const q = pool[state.practice.index];
        if (!state.practice.selectedChoices.length) {
          alert("請先點選至少一個選項！");
          return;
        }
        const res = gradeChoiceQuestion(q, state.practice.selectedChoices);
        state.practice.submitted = true;
        state.practice.lastScore = res;
        if (res) {
          state.practice.sessionScores[q.id] = res.pts;
          if (res.pts === res.max) state.masteredQuestions[q.id] = true;
          else state.mistakes[q.id] = true;
        }
        saveState();
        render();
      });
    }

    const revealSelf = document.getElementById("btn-reveal-self");
    if (revealSelf) {
      revealSelf.addEventListener("click", () => {
        state.practice.submitted = true;
        state.practice.lastScore = null;
        render();
      });
    }

    main.querySelectorAll("[data-self-score]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pool = getPracticePool();
        const q = pool[state.practice.index];
        const pts = Number(btn.dataset.selfScore);
        state.practice.sessionScores[q.id] = pts;
        if (pts === q.points) state.masteredQuestions[q.id] = true;
        else if (pts === 0) state.mistakes[q.id] = true;
        if (state.practice.index < pool.length - 1) {
          state.practice.index++;
          state.practice.selectedChoices = [];
          state.practice.submitted = false;
        }
        saveState();
        render();
      });
    });

    const prevQ = document.getElementById("btn-prev-q");
    if (prevQ) {
      prevQ.addEventListener("click", () => {
        if (state.practice.index > 0) {
          state.practice.index--;
          state.practice.selectedChoices = [];
          state.practice.submitted = false;
          render();
        }
      });
    }

    const goNext = () => {
      const pool = getPracticePool();
      if (state.practice.index < pool.length - 1) {
        state.practice.index++;
        state.practice.selectedChoices = [];
        state.practice.submitted = false;
        render();
      }
    };
    const nextQ = document.getElementById("btn-next-q");
    const nextQ2 = document.getElementById("btn-next-q-2");
    if (nextQ) nextQ.addEventListener("click", goNext);
    if (nextQ2) nextQ2.addEventListener("click", goNext);

    // Blind spots checkboxes
    main.querySelectorAll("[data-blind-key]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const k = chk.dataset.blindKey;
        if (chk.checked) state.blindChecked[k] = true;
        else delete state.blindChecked[k];
        saveState();
        render();
      });
    });

    // Warm-up button from dashboard
    const warmupBtn = document.getElementById("btn-start-warmup");
    if (warmupBtn) {
      warmupBtn.addEventListener("click", () => {
        const topUnit = getSubjectUnits()[0];
        state.drills.subTab = "tiered";
        state.drills.unitFilter = topUnit.id;
        state.drills.levelFilter = "0";
        state.view = "drills";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Toggle Math B overlap warm-up questions inside Math A classroom
    const toggleBInA = document.getElementById("btn-toggle-b-in-a");
    if (toggleBInA) {
      toggleBInA.addEventListener("click", () => {
        state.includeBInA = !state.includeBInA;
        saveState();
        render();
      });
    }

    // Open print configuration modal for current unit
    main.querySelectorAll("[data-open-print]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPrintModal(btn.dataset.openPrint);
      });
    });

    // Open drills directly from unit classroom (start at Lv.0 warm-up!)
    main.querySelectorAll("[data-open-drills]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drills.subTab = "tiered";
        state.drills.unitFilter = btn.dataset.openDrills;
        state.drills.levelFilter = "0";
        state.view = "drills";
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Ladder level buttons
    main.querySelectorAll("[data-set-lvl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drills.levelFilter = btn.dataset.setLvl;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Drills sub-tabs
    main.querySelectorAll("[data-drill-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drills.subTab = btn.dataset.drillTab;
        saveState();
        render();
      });
    });

    const dUnit = document.getElementById("drill-unit-filter");
    if (dUnit) {
      dUnit.addEventListener("change", () => {
        state.drills.unitFilter = dUnit.value;
        saveState();
        render();
      });
    }
    const dLevel = document.getElementById("drill-level-filter");
    if (dLevel) {
      dLevel.addEventListener("change", () => {
        state.drills.levelFilter = dLevel.value;
        saveState();
        render();
      });
    }

    main.querySelectorAll("[data-drill-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.drillHint;
        state.drills.hints[id] = !state.drills.hints[id];
        saveState();
        render();
      });
    });

    main.querySelectorAll("[data-drill-retry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete state.drills.answers[btn.dataset.drillRetry];
        saveState();
        render();
      });
    });

    main.querySelectorAll("[data-drill-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.drillPick;
        const idx = Number(btn.dataset.optIdx);
        const drill = VARIANT_DRILLS.find((x) => x.id === id);
        state.drills.answers[id] = idx;
        if (drill && idx === drill.answerIndex) {
          state.masteredDrills[id] = true;
        }
        saveState();
        render();
      });
    });

    // Infinite generator events
    main.querySelectorAll("[data-select-gen]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drills.genId = btn.dataset.selectGen;
        currentGenProblem = DRILL_ENGINE.generateById(state.drills.genId);
        currentGenChoice = null;
        currentGenHint = false;
        saveState();
        render();
      });
    });

    main.querySelectorAll("[data-gen-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (currentGenChoice !== null) return;
        const idx = Number(btn.dataset.genPick);
        currentGenChoice = idx;
        state.drills.genStats.total++;
        if (currentGenProblem && idx === currentGenProblem.answerIndex) {
          state.drills.genStats.correct++;
          state.drills.genStats.streak++;
        } else {
          state.drills.genStats.streak = 0;
        }
        saveState();
        render();
      });
    });

    const genHintBtn = document.getElementById("btn-gen-hint");
    if (genHintBtn) {
      genHintBtn.addEventListener("click", () => {
        currentGenHint = !currentGenHint;
        render();
      });
    }

    const nextGen = () => {
      currentGenProblem = DRILL_ENGINE.generateById(state.drills.genId);
      currentGenChoice = null;
      currentGenHint = false;
      render();
    };
    const genNext1 = document.getElementById("btn-gen-next");
    const genNext2 = document.getElementById("btn-gen-next-2");
    if (genNext1) genNext1.addEventListener("click", nextGen);
    if (genNext2) genNext2.addEventListener("click", nextGen);
  }

  // ===== PRINTABLE UNIT WORKSHEET BUILDER =====
  let printUnitId = null;

  function openPrintModal(unitId) {
    printUnitId = unitId;
    const sub = state.subject;
    const unit = DATA.units.find((u) => u.id === unitId);
    if (!unit) return;
    const uQs = getSubjectQuestions(sub).filter((q) => q.unitId === unitId);
    const uQsB = (sub === "數A" && unit.scopeB)
      ? DATA.questions.filter((q) => q.subject === "數B" && q.unitId === unitId)
      : [];
    const uDrills = VARIANT_DRILLS.filter((d) => d.unitId === unitId);

    document.getElementById("print-modal-subtitle").textContent =
      `考科：${sub}｜單元：${unit.name}（含 ${uDrills.length} 題四階類題、${uQs.length} 題${sub}歷屆${uQsB.length ? `、${uQsB.length} 題數B暖身真題` : ""}）`;

    const bWrap = document.getElementById("popt-b-wrap");
    if (sub === "數A" && uQsB.length > 0) {
      bWrap.classList.remove("hidden");
      document.getElementById("popt-b").checked = !!state.includeBInA;
    } else {
      bWrap.classList.add("hidden");
      document.getElementById("popt-b").checked = false;
    }

    document.getElementById("print-modal").classList.remove("hidden");
  }

  function closePrintModal() {
    document.getElementById("print-modal").classList.add("hidden");
  }

  function buildAndPrintWorksheet() {
    const sub = state.subject;
    const unit = DATA.units.find((u) => u.id === printUnitId);
    if (!unit) return;

    const incReview = document.getElementById("popt-review").checked;
    const incDrills = document.getElementById("popt-drills").checked;
    const incB = document.getElementById("popt-b").checked && sub === "數A" && unit.scopeB;
    const incPast = document.getElementById("popt-past").checked;
    const incAns = document.getElementById("popt-answers").checked;
    const incSpace = document.getElementById("popt-space").checked;

    const uDrills = VARIANT_DRILLS.filter((d) => d.unitId === unit.id).sort((a, b) => a.level - b.level);
    const uQsB = incB
      ? DATA.questions.filter((q) => q.subject === "數B" && q.unitId === unit.id).sort((a, b) => b.year - a.year || a.num - b.num)
      : [];
    const uQs = incPast
      ? getSubjectQuestions(sub).filter((q) => q.unitId === unit.id).sort((a, b) => b.year - a.year || a.num - b.num)
      : [];

    const keys = ["A", "B", "C", "D"];
    let html = `
      <div class="ps-header">
        <div>
          <h1>學測數學分單元複習與實戰試題卷｜${unit.name}</h1>
          <div class="ps-meta">適用考科：${sub}（${unit.module}）｜${sub === "數A" ? unit.tagA : unit.tagB}｜108 課綱 111–115 歷屆精選</div>
        </div>
        <div class="ps-meta" style="text-align:right;white-space:nowrap;">
          日期：____ / ____ / ____<br/>
          自我檢核得分：______ 分
        </div>
      </div>
    `;

    if (incReview) {
      html += `
        <div class="ps-section-title">壹、核心觀念與必背公式複習講義</div>
        <div class="ps-review-box">
          <div style="font-size:9.5pt;margin-bottom:6px;color:#334155;"><strong>單元導讀：</strong>${escapeHtml(unit.summary)}</div>
          ${unit.formulas.map((f) => `<div class="ps-formula">$$${f}$$</div>`).join("")}
          <div class="ps-two-col">
            <div>
              <strong style="font-size:9.6pt;">🧭 考場解題 SOP</strong>
              <ul style="margin:4px 0 0;padding-left:16px;font-size:9.2pt;">
                ${unit.sop.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              </ul>
            </div>
            <div>
              <strong style="font-size:9.6pt;">⚠️ 高頻失分陷阱</strong>
              <ul style="margin:4px 0 0;padding-left:16px;font-size:9.2pt;">
                ${unit.traps.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `;
    }

    if (incDrills && uDrills.length > 0) {
      html += `<div class="ps-section-title">貳、四階循序漸進練習題（從暖身到進階，共 ${uDrills.length} 題）</div>`;
      html += uDrills.map((d, i) => `
        <div class="ps-q">
          <div class="ps-q-head">
            <span>【階梯第 ${i + 1} 題】${d.levelTag}｜${escapeHtml(d.title)}</span>
            <span>作答：( &nbsp;&nbsp;&nbsp;&nbsp; )</span>
          </div>
          <div class="ps-q-body">${d.prompt}</div>
          <div class="ps-opts">
            ${d.options.map((opt, oi) => `<div>(${keys[oi]}) ${opt}</div>`).join("")}
          </div>
          ${incSpace ? `<div class="ps-work-space">計算與演算區</div>` : ""}
        </div>
      `).join("");
    }

    if (incB && uQsB.length > 0) {
      html += `<div class="ps-section-title">參、數 B 同單元暖身歷屆真題（大考中心暖身橋樑，共 ${uQsB.length} 題）</div>`;
      html += uQsB.map((q, i) => `
        <div class="ps-q">
          <div class="ps-q-head">
            <span>【暖身真題 ${i + 1}】${q.year} 學測數 B 第 ${q.num} 題（${q.type}，${q.points} 分）</span>
            <span>作答：____________</span>
          </div>
          <div class="ps-q-body">${escapeHtml(q.text)}</div>
          ${incSpace ? `<div class="ps-work-space">計算與演算區</div>` : ""}
        </div>
      `).join("");
    }

    if (incPast) {
      html += `<div class="ps-section-title">${incB && uQsB.length > 0 ? "肆" : "參"}、${sub} 正式歷屆試題（111–115 學年度，共 ${uQs.length} 題）</div>`;
      if (uQs.length === 0) {
        html += `<div class="ps-q"><div class="ps-q-body">本單元在 111–115 學年度 ${sub} 正式試卷中尚未單獨命題（0 題），屬 108 課綱防雷考點，請確實熟練上方核心講義與四階練習題！</div></div>`;
      } else {
        html += uQs.map((q, i) => `
          <div class="ps-q">
            <div class="ps-q-head">
              <span>【歷屆第 ${i + 1} 題】${q.year} 學測 ${q.subject} 第 ${q.num} 題（${q.type}，${q.points} 分）</span>
              <span>作答：____________</span>
            </div>
            <div class="ps-q-body">${escapeHtml(q.text)}</div>
            ${incSpace ? `<div class="ps-work-space">計算與演算區</div>` : ""}
          </div>
        `).join("");
      }
    }

    if (incAns) {
      html += `<div class="ps-page-break"></div>`;
      html += `<div class="ps-section-title">附錄：參考答案、核心考點與分步詳解（${unit.name}）</div>`;

      if (incDrills && uDrills.length > 0) {
        html += `<h4 style="margin:8px 0 4px;font-size:10.5pt;">一、四階循序練習題詳解</h4>`;
        html += uDrills.map((d, i) => `
          <div class="ps-ans-item">
            <div><strong>【階梯第 ${i + 1} 題｜${d.levelTag}】答案：(${keys[d.answerIndex]}) ${d.options[d.answerIndex]}</strong></div>
            <ol>${d.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
          </div>
        `).join("");
      }

      if (incB && uQsB.length > 0) {
        html += `<h4 style="margin:12px 0 4px;font-size:10.5pt;">二、數 B 同單元暖身真題答案與考點</h4>`;
        html += uQsB.map((q, i) => `
          <div class="ps-ans-item">
            <strong>【暖身真題 ${i + 1}｜${q.year} 數B Q${q.num}】官方答案：${q.answer}</strong><br/>
            <span>核心考點：${q.concept}</span>
          </div>
        `).join("");
      }

      if (incPast && uQs.length > 0) {
        html += `<h4 style="margin:12px 0 4px;font-size:10.5pt;">${incB && uQsB.length > 0 ? "三" : "二"}、${sub} 正式歷屆試題答案與考點</h4>`;
        html += uQs.map((q, i) => `
          <div class="ps-ans-item">
            <strong>【歷屆第 ${i + 1} 題｜${q.year} ${q.subject} Q${q.num}】官方答案：${q.answer}</strong><br/>
            <span>核心考點：${q.concept}</span>
          </div>
        `).join("");
      }
    }

    const sheet = document.getElementById("print-sheet");
    sheet.innerHTML = html;
    if (window.renderMathInElement) {
      window.renderMathInElement(sheet, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false
      });
    }
    closePrintModal();
    setTimeout(() => window.print(), 180);
  }

  document.getElementById("btn-close-print-modal").addEventListener("click", closePrintModal);
  document.getElementById("btn-cancel-print").addEventListener("click", closePrintModal);
  document.getElementById("btn-do-print").addEventListener("click", buildAndPrintWorksheet);
  document.getElementById("print-modal").addEventListener("click", (e) => {
    if (e.target.id === "print-modal") closePrintModal();
  });

  // Static topbar & nav listeners
  document.querySelectorAll(".sub-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.subject = btn.dataset.subject;
      state.practice.index = 0;
      state.practice.selectedChoices = [];
      state.practice.submitted = false;
      if (state.practice.mode === "exclusiveB" && state.subject === "數A") {
        state.practice.mode = "unit";
      }
      saveState();
      render();
    });
  });

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.view = tab.dataset.view;
      saveState();
      render();
    });
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("確定要清除所有已精熟標記、錯題本與防雷進度嗎？")) {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(defaultState);
      render();
    }
  });

  // Initial render (wait briefly if KaTeX deferred script is still loading)
  window.addEventListener("DOMContentLoaded", () => {
    render();
    setTimeout(renderMath, 400);
  });
})();
