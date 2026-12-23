// Infinite Parametric Drill Engine for GSAT Math A & B
// Generates mathematically verified fresh problems with clean answers and step-by-step KaTeX solutions.
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }
  function fracStr(num, den) {
    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return `${num}`;
    return num < 0 ? `-\\frac{${-num}}{${den}}` : `\\frac{${num}}{${den}}`;
  }
  function signedTerm(coef, sym, isFirst = false) {
    if (coef === 0) return "";
    const abs = Math.abs(coef);
    const sign = coef > 0 ? (isFirst ? "" : " + ") : (isFirst ? "-" : " - ");
    if (!sym) return `${sign}${abs}`;
    return `${sign}${abs === 1 ? "" : abs}${sym}`;
  }
  function shuffleChoices(correct, distractors) {
    const unique = [correct];
    for (const d of distractors) {
      if (d && !unique.includes(d)) unique.push(d);
    }
    let guard = 0;
    while (unique.length < 4 && guard < 100) {
      guard++;
      const cand = `$${randInt(1, 40)}$`;
      if (!unique.includes(cand)) unique.push(cand);
    }
    const items = unique.slice(0, 4).map((val, i) => ({ val, ok: i === 0 }));
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return {
      options: items.map((x) => x.val),
      answerIndex: items.findIndex((x) => x.ok)
    };
  }

  const GENERATORS = [
    {
      id: "gen-cubic-center",
      name: "三次函數對稱中心與一次近似",
      scope: ["數A", "數B"],
      unitId: "poly",
      badge: "雙科超高頻",
      generate() {
        const a = pick([1, 2, -1, -2]);
        const h = pick([-3, -2, -1, 1, 2, 3]);
        const p = pick([-5, -3, -2, 2, 3, 4, 5]);
        const k = randInt(-6, 6);
        // f(x) = a(x-h)^3 + p(x-h) + k = a x^3 - 3ah x^2 + (3ah^2 + p)x + (-ah^3 - ph + k)
        const c3 = a;
        const c2 = -3 * a * h;
        const c1 = 3 * a * h * h + p;
        const c0 = -a * h * h * h - p * h + k;
        const poly =
          signedTerm(c3, "x^3", true) +
          signedTerm(c2, "x^2") +
          signedTerm(c1, "x") +
          signedTerm(c0, "");
        const correct = `$(${h}, ${k})$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$(${-h}, ${k})$`,
          `$(${h}, ${-k === k ? k + 2 : -k})$`,
          `$(${-h}, ${c0})$`
        ]);
        return {
          prompt: `已知三次多項式函數 $f(x) = ${poly}$，試求 $y = f(x)$ 圖形的**對稱中心**坐標為何？`,
          options,
          answerIndex,
          hint: "對三次函數 $f(x)=ax^3+bx^2+cx+d$，對稱中心橫坐標公式為 $h = -\\frac{b}{3a}$，縱坐標即為 $k = f(h)$。",
          steps: [
            `由係數 $a = ${c3}$、$b = ${c2}$，代入對稱中心公式得 $h = -\\frac{b}{3a} = -\\frac{${c2}}{3(${c3})} = ${h}$。`,
            `將 $x = ${h}$ 代入原式求 $k = f(${h}) = ${c3}(${h})^3 ${c2 >= 0 ? "+" : ""}${c2}(${h})^2 ${c1 >= 0 ? "+" : ""}${c1}(${h}) ${c0 >= 0 ? "+" : ""}${c0} = ${k}$。`,
            `故對稱中心為 $(${h}, ${k})$（且標準式為 $f(x) = ${a}(x${h > 0 ? "-" + h : "+" + (-h)})^3 ${p >= 0 ? "+" : ""}${p}(x${h > 0 ? "-" + h : "+" + (-h)}) ${k >= 0 ? "+" : ""}${k}$，在對稱中心附近的一次近似斜率為 $${p}$）。`
          ]
        };
      }
    },
    {
      id: "gen-circle-chord",
      name: "點到直線距離與圓截弦長",
      scope: ["數A", "數B"],
      unitId: "line_circle",
      badge: "雙科主力",
      generate() {
        const triple = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13]]);
        const [A, B, norm] = triple;
        const h = randInt(-3, 3);
        const k = randInt(-3, 3);
        const d = pick([1, 2, 3, 4]);
        const sign = pick([1, -1]);
        const C = sign * d * norm - (A * h + B * k);
        // Pick radius r so r^2 - d^2 is a nice square (e.g., 3-4-5 or 5-12-13)
        const halfChord = pick([3, 4, 6]);
        const r2 = d * d + halfChord * halfChord;
        const chord = 2 * halfChord;
        const lineStr = `${A}x + ${B}y ${C >= 0 ? `+ ${C}` : `- ${-C}`} = 0`;
        const circStr = `(x ${h >= 0 ? `- ${h}` : `+ ${-h}`})^2 + (y ${k >= 0 ? `- ${k}` : `+ ${-k}`})^2 = ${r2}`;
        const correct = `$${chord}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${halfChord}$`,
          `$${chord + 2}$`,
          `$2\\sqrt{${r2}}$`
        ]);
        return {
          prompt: `坐標平面上，直線 $L: ${lineStr}$ 與圓 $\\Gamma: ${circStr}$ 相交於 $P, Q$ 兩點，試求弦長 $\\overline{PQ}$ 為何？`,
          options,
          answerIndex,
          hint: "先求圓心 $(h, k)$ 到直線 $L$ 的距離 $d$，再利用畢氏定理：弦長 $= 2\\sqrt{r^2 - d^2}$。",
          steps: [
            `圓心為 $O(${h}, ${k})$，半徑平方 $r^2 = ${r2}$。`,
            `圓心到直線 $L$ 的距離 $d = \\frac{|${A}(${h}) + ${B}(${k}) ${C >= 0 ? "+" + C : C}|}{\\sqrt{${A}^2 + ${B}^2}} = \\frac{${d * norm}}{${norm}} = ${d}$。`,
            `由畢氏定理，半弦長為 $\\sqrt{r^2 - d^2} = \\sqrt{${r2} - ${d * d}} = \\sqrt{${halfChord * halfChord}} = ${halfChord}$，故弦長 $\\overline{PQ} = 2 \\times ${halfChord} = ${chord}$。`
          ]
        };
      }
    },
    {
      id: "gen-bayes",
      name: "貝氏定理與條件機率（檢測模型）",
      scope: ["數A", "數B"],
      unitId: "prob",
      badge: "連5年必考",
      generate() {
        const pSick = pick([10, 20, 25, 30]); // %
        const pPosGivenSick = pick([80, 90, 95]); // %
        const pPosGivenHealthy = pick([5, 10, 20]); // %
        const num = pSick * pPosGivenSick;
        const den = num + (100 - pSick) * pPosGivenHealthy;
        const ansFrac = fracStr(num, den);
        const correct = `$${ansFrac}$`;
        const wrong1 = `$${fracStr(pPosGivenSick, 100)}$`;
        const wrong2 = `$${fracStr(num, 10000)}$`;
        const wrong3 = `$${fracStr((100 - pSick) * pPosGivenHealthy, den)}$`;
        const { options, answerIndex } = shuffleChoices(correct, [wrong1, wrong2, wrong3]);
        return {
          prompt: `某地區有 $${pSick}\\%$ 的人感染甲病毒。快篩試劑對感染者驗出陽性的機率為 $${pPosGivenSick}\\%$，對未感染者誤判為陽性的機率為 $${pPosGivenHealthy}\\%$。今隨機抽檢一人，**已知其快篩呈陽性**，試求此人確實感染甲病毒的條件機率為何？`,
          options,
          answerIndex,
          hint: "畫樹狀圖！分子放「感染且陽性」，分母放「所有陽性（感染陽性＋未感染陽性）」。",
          steps: [
            `感染且陽性機率：$P(S \\cap +) = ${pSick / 100} \\times ${pPosGivenSick / 100} = \\frac{${num}}{10000}$。`,
            `未感染但偽陽性機率：$P(S' \\cap +) = ${(100 - pSick) / 100} \\times ${pPosGivenHealthy / 100} = \\frac{${(100 - pSick) * pPosGivenHealthy}}{10000}$。`,
            `由貝氏定理：$P(S \\mid +) = \\frac{${num}}{${num} + ${(100 - pSick) * pPosGivenHealthy}} = \\frac{${num}}{${den}} = ${ansFrac}$。`
          ]
        };
      }
    },
    {
      id: "gen-expectation",
      name: "期望值線性性質與抽獎模型",
      scope: ["數A", "數B"],
      unitId: "prob",
      badge: "數A年年必考",
      generate() {
        const totalBalls = pick([10, 20, 25]);
        const winBalls = pick([2, 3, 4, 5]);
        const prize = pick([100, 150, 200, 250]);
        const draws = pick([4, 5, 6, 8, 10]);
        // E(1 draw) = (winBalls / totalBalls) * prize
        const num = draws * winBalls * prize;
        const ans = fracStr(num, totalBalls);
        const correct = `$${ans}$ 元`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${fracStr(winBalls * prize, totalBalls)}$ 元`,
          `$${fracStr(num + prize, totalBalls)}$ 元`,
          `$${fracStr(draws * prize, totalBalls)}$ 元`
        ]);
        return {
          prompt: `抽獎箱內共有 $${totalBalls}$ 顆球，其中 $${winBalls}$ 顆為中獎球（每抽中 1 顆可得獎金 $${prize}$ 元）。若每次抽後放回，連續獨立抽獎 $${draws}$ 次，試求總獎金的數學期望值為何？`,
          options,
          answerIndex,
          hint: "善用期望值線性性質：$E(X_1 + X_2 + \\dots + X_n) = n \\cdot E(X_1)$，先算單次期望值再乘以次數！",
          steps: [
            `單次抽獎的中獎機率為 $\\frac{${winBalls}}{${totalBalls}}$，故單次獎金期望值 $E(X_1) = ${prize} \\times \\frac{${winBalls}}{${totalBalls}} = ${fracStr(winBalls * prize, totalBalls)}$ 元。`,
            `由期望值線性性質，連續抽 $${draws}$ 次之總期望值為 $${draws} \\times E(X_1) = \\frac{${num}}{${totalBalls}} = ${ans}$ 元。`
          ]
        };
      }
    },
    {
      id: "gen-stats-linear",
      name: "數據線性轉換與迴歸直線斜率",
      scope: ["數A", "數B"],
      unitId: "stats",
      badge: "雙科必考",
      generate() {
        const a = pick([-2, -3, 2, 3, 4]);
        const b = pick([10, 20, 50, 100]);
        const c = pick([2, 3, 5, -2]);
        const d = randInt(5, 25);
        const m0 = pick([1, 2, 3]);
        // u = a x + b, v = c y + d => new slope m_vu = (c/a) * m0
        const newSlope = fracStr(c * m0, a);
        const correct = `$${newSlope}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${fracStr(Math.abs(c) * m0, Math.abs(a)) === newSlope ? fracStr(-c * m0, a) : fracStr(Math.abs(c) * m0, Math.abs(a))}$`,
          `$${fracStr(a * m0, c)}$`,
          `$${m0}$`
        ]);
        return {
          prompt: `已知二維數據 $(x_i, y_i)$ 的 $y$ 對 $x$ 迴歸直線斜率為 $${m0}$。今將資料線性轉換為 $u_i = ${a}x_i + ${b}$、$v_i = ${c}y_i + ${d}$，試求新數據 $(u_i, v_i)$ 中 $v$ 對 $u$ 的迴歸直線斜率為何？`,
          options,
          answerIndex,
          hint: "迴歸直線斜率 $m = r\\frac{\\sigma_y}{\\sigma_x}$，注意線性轉換時 $\\sigma_u = |a|\\sigma_x$、$\\sigma_v = |c|\\sigma_y$，且 $r_{uv} = \\text{sgn}(ac)\\cdot r_{xy}$，合起來剛好就是乘上 $\\frac{c}{a}$（要保留正負號！）。",
          steps: [
            `轉換後 $\\sigma_u = |${a}|\\sigma_x$、$\\sigma_v = |${c}|\\sigma_y$，且相關係數 $r_{uv} = \\text{sgn}((${a})(${c})) \\cdot r_{xy}$。`,
            `代入新斜率公式：$m_{vu} = r_{uv} \\frac{\\sigma_v}{\\sigma_u} = \\frac{${c}}{${a}} \\cdot \\left(r_{xy}\\frac{\\sigma_y}{\\sigma_x}\\right) = \\frac{${c}}{${a}} \\times ${m0} = ${newSlope}$。`,
            `切記：平移常數 $+${b}$、$+${d}$ 不影響斜率，但負倍率會使斜率變號！`
          ]
        };
      }
    },
    {
      id: "gen-recurrence",
      name: "一階線性遞迴數列（平移化等比）",
      scope: ["數A", "數B"],
      unitId: "seq",
      badge: "114-115 新星",
      generate() {
        // a_{n+1} = (1/pDen) a_n + q, fixed point c = q / (1 - 1/pDen) = q * pDen / (pDen - 1)
        const pDen = pick([2, 3, 4]);
        const c = pick([20, 40, 60, 80, 100]);
        const q = (c * (pDen - 1)) / pDen;
        if (!Number.isInteger(q)) return this.generate();
        const k0 = pick([1, 2, 3]) * pDen * pDen;
        const a1 = c + k0;
        // a_3 = c + (a1 - c) / pDen^2
        const a3 = c + k0 / (pDen * pDen);
        const correct = `$${a3}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${c}$`,
          `$${a3 + q}$`,
          `$${Math.round(a1 / (pDen * pDen))}$`
        ]);
        return {
          prompt: `某數列滿足 $a_1 = ${a1}$，且對所有正整數 $n$ 皆有 $a_{n+1} = \\frac{1}{${pDen}}a_n + ${q}$。試求第 $3$ 項 $a_3$ 之值為何？`,
          options,
          answerIndex,
          hint: "先解不動點 $c = \\frac{1}{p}c + q$，令 $b_n = a_n - c$ 即可化為公比為 $\\frac{1}{p}$ 的等比數列！",
          steps: [
            `求不動點：令 $c = \\frac{1}{${pDen}}c + ${q} \\implies \\frac{${pDen - 1}}{${pDen}}c = ${q} \\implies c = ${c}$。`,
            `原遞迴可改寫為 $a_{n+1} - ${c} = \\frac{1}{${pDen}}(a_n - ${c})$，故 $(a_n - ${c})$ 為首項 $${a1 - c}$、公比 $\\frac{1}{${pDen}}$ 的等比數列。`,
            `因此 $a_3 - ${c} = (${a1 - c}) \\times \\left(\\frac{1}{${pDen}}\\right)^2 = ${k0 / (pDen * pDen)}$，得 $a_3 = ${c} + ${k0 / (pDen * pDen)} = ${a3}$。`
          ]
        };
      }
    },
    {
      id: "gen-exp-seq",
      name: "指數函數與等差／等比轉換",
      scope: ["數A", "數B"],
      unitId: "exp_log",
      badge: "數A高頻",
      generate() {
        const d = pick([2, 3, 4]);
        const r = pick([2, 3, 4, 5]);
        const step2 = pick([2, 3]);
        const ans = Math.pow(r, step2);
        const correct = `$${ans}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${r * step2}$`,
          `$${r + step2}$`,
          `$${Math.pow(r, step2 + 1)}$`
        ]);
        return {
          prompt: `設指數函數 $f(x) = a^x$（$a > 0$）。已知實數 $c_1, c_2, c_3$ 成公差為 $${d}$ 的等差數列，且 $f(c_1), f(c_2), f(c_3)$ 成公比為 $${r}$ 的等比數列。若另一等差數列公差為 $${d * step2}$，則其函數值所成等比數列的公比為何？`,
          options,
          answerIndex,
          hint: "當自變數增加 $d$ 時，函數值乘上 $a^d$；自變數公差變為 $k$ 倍，公比會變為原公比的 $k$ 次方！",
          steps: [
            `由 $f(c_2)/f(c_1) = a^{c_2 - c_1} = a^{${d}} = ${r}$。`,
            `新數列公差為 $${d * step2} = ${step2} \\times ${d}$，故新公比為 $a^{${d * step2}} = (a^{${d}})^{${step2}} = ${r}^{${step2}} = ${ans}$。`
          ]
        };
      }
    },
    {
      id: "gen-cross-area",
      name: "空間向量外積與平行四邊形面積",
      scope: ["數A"],
      unitId: "vec3d",
      badge: "數A壓軸核心",
      generate() {
        const u = [randInt(-2, 3), randInt(-2, 3), randInt(-2, 2)];
        const v = [randInt(-2, 3), randInt(-2, 3), randInt(-2, 2)];
        const cx = u[1] * v[2] - u[2] * v[1];
        const cy = u[2] * v[0] - u[0] * v[2];
        const cz = u[0] * v[1] - u[1] * v[0];
        const areaSq = cx * cx + cy * cy + cz * cz;
        if (areaSq === 0) return this.generate();
        const correct = `$\\sqrt{${areaSq}}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$\\sqrt{${areaSq + 4}}$`,
          `$${areaSq}$`,
          `$\\frac{1}{2}\\sqrt{${areaSq}}$`
        ]);
        return {
          prompt: `空間中有兩向量 $\\vec{u} = (${u.join(", ")})$、$\\vec{v} = (${v.join(", ")})$，試求由 $\\vec{u}$ 與 $\\vec{v}$ 所張成的**平行四邊形面積**為何？`,
          options,
          answerIndex,
          hint: "平行四邊形面積即為外積向量 $\\vec{u} \\times \\vec{v}$ 的長度 $|\\vec{u} \\times \\vec{v}|$！",
          steps: [
            `計算外積：$\\vec{u} \\times \\vec{v} = ((${u[1]})(${v[2]})-(${u[2]})(${v[1]}),\\ (${u[2]})(${v[0]})-(${u[0]})(${v[2]}),\\ (${u[0]})(${v[1]})-(${u[1]})(${v[0]})) = (${cx}, ${cy}, ${cz})$。`,
            `平行四邊形面積 $= |\\vec{u} \\times \\vec{v}| = \\sqrt{(${cx})^2 + (${cy})^2 + (${cz})^2} = \\sqrt{${areaSq}}$。`
          ]
        };
      }
    },
    {
      id: "gen-matrix-area",
      name: "矩陣線性變換與面積伸縮倍率",
      scope: ["數A", "數B"],
      unitId: "matrix",
      badge: "高頻必備",
      generate() {
        const a = pick([-3, -2, 1, 2, 3]);
        const b = pick([-2, -1, 1, 2, 3]);
        const c = pick([-2, -1, 1, 2]);
        const d = pick([-3, -1, 1, 2, 3]);
        const det = a * d - b * c;
        if (det === 0) return this.generate();
        const origArea = pick([4, 5, 6, 8, 10]);
        const newArea = Math.abs(det) * origArea;
        const correct = `$${newArea}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${Math.abs(a * d + b * c) * origArea || newArea + origArea}$`,
          `$${Math.abs(det) + origArea}$`,
          `$${Math.abs(det)}$`
        ]);
        return {
          prompt: `坐標平面上有一面積為 $${origArea}$ 的多邊形區域 $\\Omega$，經二階矩陣 $A = \\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{bmatrix}$ 線性變換後得到新區域 $\\Omega'$，試求 $\\Omega'$ 的面積為何？`,
          options,
          answerIndex,
          hint: "線性變換後的面積倍率等於行列式值的絕對值 $|\\det(A)| = |ad - bc|$！",
          steps: [
            `計算行列式：$\\det(A) = (${a})(${d}) - (${b})(${c}) = ${a * d} - (${b * c}) = ${det}$。`,
            `面積伸縮倍率為 $|\\det(A)| = |${det}| = ${Math.abs(det)}$。`,
            `故變換後面積 $= ${Math.abs(det)} \\times ${origArea} = ${newArea}$。`
          ]
        };
      }
    },
    {
      id: "gen-sphere-lat",
      name: "經緯度與緯線長度換算",
      scope: ["數B"],
      unitId: "sphere_geo",
      badge: "數B連5年必考",
      generate() {
        // North lat 60 deg => cos(60) = 1/2, so same distance covers 2x longitude!
        const degEq = pick([15, 20, 25, 30, 35, 40]);
        const deg60 = degEq * 2;
        const correct = `$${deg60}^\\circ$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${degEq}^\\circ$`,
          `$${degEq / 2}^\\circ$`,
          `$${Math.round(degEq * 1.5)}^\\circ$`
        ]);
        return {
          prompt: `將地球視為半徑為 $R$ 的正球體。甲船沿**赤道**向東航行了經度 $${degEq}^\\circ$ 的距離；乙船在**北緯 $60^\\circ$** 緯線上向東航行了與甲船**相同的距離**，則乙船跨越的經度差為多少度？`,
          options,
          answerIndex,
          hint: "北緯 $\\theta$ 的緯線圓半徑為 $R\\cos\\theta$；北緯 $60^\\circ$ 的半徑為赤道的 $\\frac{1}{2}$，所以走相同弧長時跨越的經度會是赤道的 2 倍！",
          steps: [
            `北緯 $60^\\circ$ 緯線圓半徑 $r = R\\cos 60^\\circ = \\frac{1}{2}R$。`,
            `設乙船跨越經度 $\\Delta\\lambda$，兩船弧長相等：$R \\cdot ${degEq}^\\circ = \\left(\\frac{1}{2}R\\right) \\cdot \\Delta\\lambda$。`,
            `解得 $\\Delta\\lambda = 2 \\times ${degEq}^\\circ = ${deg60}^\\circ$。`
          ]
        };
      }
    },
    {
      id: "gen-perspective",
      name: "單點透視法與平行線比例",
      scope: ["數B"],
      unitId: "perspective_conic",
      badge: "數B第一主力",
      generate() {
        const px = 0;
        const py = pick([12, 15, 18, 20]);
        const y1 = pick([2, 3, 4]);
        const ratio = pick([2, 3]);
        // A1B1 at y=y1 has length L1; A2B2 at y=y2 has length L2 = L1 / ratio
        // Similar triangles from P(0, py): (py - y2) / (py - y1) = L2 / L1 = 1 / ratio
        // Choose py - y1 divisible by ratio
        const dist1 = pick([6, 9, 12]);
        const yP = y1 + dist1;
        const dist2 = dist1 / ratio;
        if (!Number.isInteger(dist2)) return this.generate();
        const y2 = yP - dist2;
        const L1 = pick([6, 12, 18]);
        const L2 = L1 / ratio;
        const correct = `$${y2}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${y1 + dist2}$`,
          `$${yP - 1}$`,
          `$${Math.round((y1 + yP) / 2)}$`
        ]);
        return {
          prompt: `在單點透視畫布的直角坐標系上，消失點為 $P(${px}, ${yP})$。某條水平線段 $A_1B_1$ 位於直線 $y = ${y1}$ 上且長度為 $${L1}$；另一條與之平行的遠方水平線段 $A_2B_2$ 在畫布上的長度縮為 $${L2}$（且 $P, A_2, A_1$ 共線、$P, B_2, B_1$ 共線）。試求線段 $A_2B_2$ 所在的水平線 $y$ 坐標為何？`,
          options,
          answerIndex,
          hint: "利用 $\\triangle PA_2B_2 \\sim \\triangle PA_1B_1$，高的比等於底邊長度的比：$\\frac{y_P - y_2}{y_P - y_1} = \\frac{L_2}{L_1}$！",
          steps: [
            `因 $A_2B_2 \\parallel A_1B_1$，由相似三角形性質得：$\\frac{${yP} - y_2}{${yP} - ${y1}} = \\frac{${L2}}{${L1}} = \\frac{1}{${ratio}}$。`,
            `算得 ${yP} - y_2 = \\frac{${dist1}}{${ratio}} = ${dist2}。`,
            `故 $y_2 = ${yP} - ${dist2} = ${y2}$。`
          ]
        };
      }
    },
    {
      id: "gen-binomial",
      name: "二項式定理指定次方係數",
      scope: ["數A", "數B"],
      unitId: "binomial",
      badge: "0題課綱防雷",
      generate() {
        const n = pick([5, 6, 7]);
        const k = pick([2, 3]);
        const a = pick([1, 2]);
        const b = pick([-2, -1, 2, 3]);
        // (ax + b)^n, find coeff of x^{n-k} => C(n, k) * a^{n-k} * b^k
        function comb(nn, kk) {
          let r = 1;
          for (let i = 1; i <= kk; i++) r = (r * (nn - i + 1)) / i;
          return r;
        }
        const cnk = comb(n, k);
        const coeff = cnk * Math.pow(a, n - k) * Math.pow(b, k);
        const targetPow = n - k;
        const expr = `(${a === 1 ? "" : a}x ${b >= 0 ? `+ ${b}` : `- ${-b}`})^{${n}}`;
        const correct = `$${coeff}$`;
        const { options, answerIndex } = shuffleChoices(correct, [
          `$${-coeff}$`,
          `$${cnk * Math.pow(b, k) === coeff ? coeff + cnk : cnk * Math.pow(b, k)}$`,
          `$${cnk * Math.pow(a, k) * Math.pow(b, n - k) === coeff ? coeff * 2 : cnk * Math.pow(a, k) * Math.pow(b, n - k)}$`
        ]);
        return {
          prompt: `試求二項式 $${expr}$ 展開式中，$x^{${targetPow}}$ 項的係數為何？`,
          options,
          answerIndex,
          hint: `寫出一般項 $C^n_k (${a === 1 ? "" : a}x)^{n-k}(${b})^k$，令 $x$ 的次方等於目標次方即可！`,
          steps: [
            `展開式的一般項為 $C^{${n}}_k (${a === 1 ? "" : a}x)^{${n}-k}(${b})^k$。`,
            `欲求 $x^{${targetPow}}$ 項，令 $${n} - k = ${targetPow} \\implies k = ${k}$。`,
            `代入得係數 $= C^{${n}}_{${k}} \\cdot (${a})^{${targetPow}} \\cdot (${b})^{${k}} = ${cnk} \\times ${Math.pow(a, targetPow)} \\times (${Math.pow(b, k)}) = ${coeff}$。`
          ]
        };
      }
    }
  ];

  window.DRILL_ENGINE = {
    generators: GENERATORS,
    getBySubject(sub) {
      return GENERATORS.filter((g) => g.scope.includes(sub));
    },
    generateById(id) {
      const g = GENERATORS.find((x) => x.id === id) || GENERATORS[0];
      return { meta: g, ...g.generate() };
    }
  };
})();
