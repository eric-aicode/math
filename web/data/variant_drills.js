// Auto-merged 84 4-stage progressive drills (Lv.0 Warmup -> Lv.1 Basic -> Lv.2 Variant -> Lv.3 Integrated)
window.VARIANT_DRILLS = [
  {
    "id": "drill-trig-0",
    "unitId": "trig",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "直角三角形基本三角比",
    "prompt": "在直角三角形 $ABC$ 中，$\\angle C = 90^\\circ$，兩股長分別為 $\\overline{AC} = 3$、$\\overline{BC} = 4$，斜邊 $\\overline{AB} = 5$。試問 $\\sin A$ 之值為何？",
    "options": [
      "$\\frac{3}{5}$",
      "$\\frac{3}{4}$",
      "$\\frac{4}{5}$",
      "$\\frac{4}{3}$"
    ],
    "answerIndex": 2,
    "hint": "記得口訣：$\\sin$ 是「對邊除以斜邊」！角 $A$ 的對邊是 $\\overline{BC}$ 喔。",
    "steps": [
      "在直角三角形中，$\\sin A = \\frac{\\text{角 }A\\text{ 的對邊}}{\\text{斜邊}}$。",
      "角 $A$ 的對邊為 $\\overline{BC} = 4$，斜邊為 $\\overline{AB} = 5$。",
      "故 $\\sin A = \\frac{4}{5}$。太棒了，這就是三角函數最核心的起點！"
    ]
  },
  {
    "id": "drill-trig-1",
    "unitId": "trig",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "餘弦定理求第三邊長",
    "prompt": "在 $\\triangle ABC$ 中，已知 $\\overline{AB} = 5$、$\\overline{AC} = 8$，且 $\\angle A = 60^\\circ$，求邊長 $\\overline{BC}$ 之值。",
    "options": [
      "$6$",
      "$7$",
      "$\\sqrt{69}$",
      "$\\sqrt{129}$"
    ],
    "answerIndex": 1,
    "hint": "已知兩邊與其夾角（SAS），直接套用餘弦定理 $a^2 = b^2 + c^2 - 2bc\\cos A$。",
    "steps": [
      "步驟 1：套用餘弦定理，$\\overline{BC}^2 = \\overline{AB}^2 + \\overline{AC}^2 - 2 \\cdot \\overline{AB} \\cdot \\overline{AC} \\cdot \\cos 60^\\circ$。",
      "步驟 2：代入數值並利用 $\\cos 60^\\circ = \\frac{1}{2}$，得 $\\overline{BC}^2 = 5^2 + 8^2 - 2(5)(8)\\left(\\frac{1}{2}\\right) = 25 + 64 - 40 = 49$。",
      "步驟 3：因邊長為正，開根號得 $\\overline{BC} = \\sqrt{49} = 7$。"
    ]
  },
  {
    "id": "drill-trig-2",
    "unitId": "trig",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "第二象限角與二倍角公式",
    "prompt": "已知 $\\theta$ 為第二象限角，且 $\\sin\\theta = \\frac{3}{5}$，求 $\\cos 2\\theta + \\sin 2\\theta$ 之值。",
    "options": [
      "$-\\frac{17}{25}$",
      "$\\frac{17}{25}$",
      "$\\frac{31}{25}$",
      "$-\\frac{31}{25}$"
    ],
    "answerIndex": 0,
    "hint": "先根據第二象限判斷 $\\cos\\theta$ 的正負號，再分別代入 $\\cos 2\\theta = 1 - 2\\sin^2\\theta$ 與 $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$。",
    "steps": [
      "步驟 1：因 $\\theta$ 為第二象限角，$\\cos\\theta < 0$，由 $\\sin^2\\theta + \\cos^2\\theta = 1$ 得 $\\cos\\theta = -\\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = -\\frac{4}{5}$。",
      "步驟 2：計算 $\\cos 2\\theta = 1 - 2\\sin^2\\theta = 1 - 2\\left(\\frac{9}{25}\\right) = \\frac{7}{25}$；計算 $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = 2\\left(\\frac{3}{5}\\right)\\left(-\\frac{4}{5}\\right) = -\\frac{24}{25}$。",
      "步驟 3：兩者相加得 $\\cos 2\\theta + \\sin 2\\theta = \\frac{7}{25} - \\frac{24}{25} = -\\frac{17}{25}$。"
    ]
  },
  {
    "id": "drill-trig-3",
    "unitId": "trig",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "潮汐模型之三角疊合與週期",
    "prompt": "某海岸潮汐高度 $h(t)$（公尺）與時間 $t$（小時，$0 \\le t \\le 24$）滿足 $h(t) = 3\\sin\\left(\\frac{\\pi}{6}t\\right) - 3\\sqrt{3}\\cos\\left(\\frac{\\pi}{6}t\\right) + 5$。請問一天內潮汐的最高高度與週期分別為何？",
    "options": [
      "最高 $8$ 公尺、週期 $12$ 小時",
      "最高 $11$ 公尺、週期 $6$ 小時",
      "最高 $11$ 公尺、週期 $12$ 小時",
      "最高 $6$ 公尺、週期 $24$ 小時"
    ],
    "answerIndex": 2,
    "hint": "先用三角疊合 $a\\sin\\alpha + b\\cos\\alpha = \\sqrt{a^2+b^2}\\sin(\\alpha + \\phi)$ 求振幅，再利用 $T = \\frac{2\\pi}{\\omega}$ 求週期。",
    "steps": [
      "步驟 1：對 $3\\sin\\left(\\frac{\\pi}{6}t\\right) - 3\\sqrt{3}\\cos\\left(\\frac{\\pi}{6}t\\right)$ 進行疊合，振幅 $R = \\sqrt{3^2 + (-3\\sqrt{3})^2} = \\sqrt{9 + 27} = 6$。",
      "步驟 2：原式可寫為 $h(t) = 6\\sin\\left(\\frac{\\pi}{6}t - \\frac{\\pi}{3}\\right) + 5$，因 $\\sin$ 的最大值為 $1$，故最高高度為 $6(1) + 5 = 11$ 公尺。",
      "步驟 3：由角頻率 $\\omega = \\frac{\\pi}{6}$，得週期 $T = \\frac{2\\pi}{\\pi/6} = 12$ 小時。"
    ]
  },
  {
    "id": "drill-line_circle-0",
    "unitId": "line_circle",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "讀出圓的圓心與半徑",
    "prompt": "已知坐標平面上有一圓的方程式為 $(x - 2)^2 + (y + 3)^2 = 16$，試問此圓的圓心與半徑分別為何？",
    "options": [
      "圓心 $(2, -3)$，半徑 $4$",
      "圓心 $(2, -3)$，半徑 $16$",
      "圓心 $(-2, 3)$，半徑 $16$",
      "圓心 $(-2, 3)$，半徑 $4$"
    ],
    "answerIndex": 0,
    "hint": "圓標準式為 $(x - h)^2 + (y - k)^2 = r^2$：括號裡讓它等於 $0$ 的數就是圓心，右邊要開根號才是半徑！",
    "steps": [
      "令 $x - 2 = 0 \\Rightarrow x = 2$；令 $y + 3 = 0 \\Rightarrow y = -3$，故圓心為 $(2, -3)$。",
      "等號右邊是 $r^2 = 16$，開根號得半徑 $r = \\sqrt{16} = 4$。",
      "故答案為圓心 $(2, -3)$，半徑 $4$。"
    ]
  },
  {
    "id": "drill-line_circle-1",
    "unitId": "line_circle",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "圓的一般式配方求圓心半徑",
    "prompt": "已知坐標平面上圓 $C$ 的方程式為 $x^2 + y^2 - 6x + 4y - 3 = 0$，求圓 $C$ 的圓心坐標與半徑 $r$。",
    "options": [
      "圓心 $(-3, 2)$，半徑 $4$",
      "圓心 $(3, -2)$，半徑 $4$",
      "圓心 $(3, -2)$，半徑 $16$",
      "圓心 $(3, 2)$，半徑 $4$"
    ],
    "answerIndex": 1,
    "hint": "分別對 $x$ 項與 $y$ 項進行配方，化為標準式 $(x - h)^2 + (y - k)^2 = r^2$，注意等號右側是 $r^2$。",
    "steps": [
      "步驟 1：將常數項移至右側並分組：$(x^2 - 6x) + (y^2 + 4y) = 3$。",
      "步驟 2：兩邊同時補上一次項係數一半的平方：$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 3 + 9 + 4$，化簡得 $(x - 3)^2 + (y + 2)^2 = 16$。",
      "步驟 3：對照標準式得圓心為 $(3, -2)$，半徑 $r = \\sqrt{16} = 4$。"
    ]
  },
  {
    "id": "drill-line_circle-2",
    "unitId": "line_circle",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "直線與圓相切求正參數",
    "prompt": "已知直線 $L: 3x - 4y + k = 0$ 與圓 $C: (x - 1)^2 + (y + 2)^2 = 9$ 相切，且 $k > 0$，求實數 $k$ 之值。",
    "options": [
      "$2$",
      "$4$",
      "$14$",
      "$26$"
    ],
    "answerIndex": 1,
    "hint": "直線與圓相切的充要條件為「圓心到直線的距離 $d$ 等於圓半徑 $r$」，解絕對值方程式時記得檢驗 $k > 0$。",
    "steps": [
      "步驟 1：由圓 $C$ 的標準式可知圓心 $O(1, -2)$，半徑 $r = \\sqrt{9} = 3$。",
      "步驟 2：由相切條件 $d(O, L) = r$，列式得 $\\frac{|3(1) - 4(-2) + k|}{\\sqrt{3^2 + (-4)^2}} = 3 \\implies \\frac{|11 + k|}{5} = 3$。",
      "步驟 3：得 $|11 + k| = 15$，解出 $11 + k = 15$（$k = 4$）或 $11 + k = -15$（$k = -26$）。因題目要求 $k > 0$，故 $k = 4$。"
    ]
  },
  {
    "id": "drill-line_circle-3",
    "unitId": "line_circle",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "無人機航線到雷達圓之最短切線段",
    "prompt": "坐標平面上，無人機沿直線 $L: x + y - 6 = 0$ 飛行，地面雷達涵蓋區域為圓 $C: x^2 + y^2 - 2x - 2y + 1 = 0$。若無人機在直線 $L$ 上某點 $P$ 向圓 $C$ 作切線，求切線段長的最小值。",
    "options": [
      "$\\sqrt{5}$",
      "$2\\sqrt{2}$",
      "$\\sqrt{7}$",
      "$3$"
    ],
    "answerIndex": 2,
    "hint": "切線段長為 $\\sqrt{\\overline{PO}^2 - r^2}$，欲使切線段長最小，只須先求圓心 $O$ 到直線 $L$ 的最短距離。",
    "steps": [
      "步驟 1：將圓 $C$ 配方得 $(x - 1)^2 + (y - 1)^2 = 1$，可知圓心 $O(1, 1)$，半徑 $r = 1$。",
      "步驟 2：設 $P$ 為直線 $L$ 上任一點，切線段長為 $\\sqrt{\\overline{PO}^2 - r^2}$，當 $\\overline{PO}$ 取最小值 $d(O, L)$ 時，切線段長最小。",
      "步驟 3：計算 $d(O, L) = \\frac{|1 + 1 - 6|}{\\sqrt{1^2 + 1^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$，故切線段長最小值為 $\\sqrt{(2\\sqrt{2})^2 - 1^2} = \\sqrt{8 - 1} = \\sqrt{7}$。"
    ]
  },
  {
    "id": "drill-vec2d-0",
    "unitId": "vec2d",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "平面向量內積與垂直",
    "prompt": "已知兩平面向量 $\\vec{u} = (2, 3)$、$\\vec{v} = (4, -1)$，試求內積 $\\vec{u} \\cdot \\vec{v}$ 之值為何？",
    "options": [
      "$5$",
      "$8$",
      "$-3$",
      "$11$"
    ],
    "answerIndex": 0,
    "hint": "坐標內積超直覺：$x$ 乘 $x$ 加上 $y$ 乘 $y$！",
    "steps": [
      "代入坐標內積公式：$\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2$。",
      "計算得 $2 \\times 4 + 3 \\times (-1) = 8 - 3 = 5$。",
      "輕鬆拿下！記住：若內積算出來是 $0$，就代表兩向量互相垂直。"
    ]
  },
  {
    "id": "drill-vec2d-1",
    "unitId": "vec2d",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "平面向量內積求夾角",
    "prompt": "已知平面向量 $\\vec{a} = (1, \\sqrt{3})$、$\\vec{b} = (\\sqrt{3}, 1)$，求 $\\vec{a}$ 與 $\\vec{b}$ 的夾角 $\\theta$。",
    "options": [
      "$30^\\circ$",
      "$45^\\circ$",
      "$60^\\circ$",
      "$120^\\circ$"
    ],
    "answerIndex": 0,
    "hint": "利用內積公式 $\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}$ 求出餘弦值，再對應特殊角。",
    "steps": [
      "步驟 1：計算內積 $\\vec{a} \\cdot \\vec{b} = 1 \\cdot \\sqrt{3} + \\sqrt{3} \\cdot 1 = 2\\sqrt{3}$。",
      "步驟 2：計算兩向量長度 $|\\vec{a}| = \\sqrt{1^2 + (\\sqrt{3})^2} = 2$，$|\\vec{b}| = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$。",
      "步驟 3：代入夾角公式 $\\cos\\theta = \\frac{2\\sqrt{3}}{2 \\times 2} = \\frac{\\sqrt{3}}{2}$，因 $0^\\circ \\le \\theta \\le 180^\\circ$，得 $\\theta = 30^\\circ$。"
    ]
  },
  {
    "id": "drill-vec2d-2",
    "unitId": "vec2d",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "線性組合向量垂直反推係數",
    "prompt": "已知 $|\\vec{u}| = 2$、$|\\vec{v}| = 3$，且 $\\vec{u}$ 與 $\\vec{v}$ 的夾角為 $60^\\circ$。若向量 $(\\vec{u} + k\\vec{v})$ 與 $\\vec{u}$ 垂直，求實數 $k$ 之值。",
    "options": [
      "$\\frac{4}{3}$",
      "$-\\frac{3}{4}$",
      "$-\\frac{4}{3}$",
      "$-\\frac{2}{3}$"
    ],
    "answerIndex": 2,
    "hint": "兩非零向量垂直代表其內積為 $0$，將 $(\\vec{u} + k\\vec{v}) \\cdot \\vec{u} = 0$ 展開並代入 $|\\vec{u}|^2$ 與 $\\vec{u} \\cdot \\vec{v}$。",
    "steps": [
      "步驟 1：先求 $\\vec{u} \\cdot \\vec{v} = |\\vec{u}||\\vec{v}|\\cos 60^\\circ = 2 \\times 3 \\times \\frac{1}{2} = 3$。",
      "步驟 2：由垂直條件 $(\\vec{u} + k\\vec{v}) \\cdot \\vec{u} = 0$，利用分配律展開得 $|\\vec{u}|^2 + k(\\vec{v} \\cdot \\vec{u}) = 0$。",
      "步驟 3：代入 $|\\vec{u}|^2 = 4$ 與 $\\vec{v} \\cdot \\vec{u} = 3$，得 $4 + 3k = 0 \\implies k = -\\frac{4}{3}$。"
    ]
  },
  {
    "id": "drill-vec2d-3",
    "unitId": "vec2d",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "圓方程式配柯西不等式求極值",
    "prompt": "已知實數 $x, y$ 滿足 $(x - 1)^2 + (y + 2)^2 = 10$，求 $3x + y$ 的最大值。",
    "options": [
      "$9$",
      "$10$",
      "$12$",
      "$11$"
    ],
    "answerIndex": 3,
    "hint": "將目標式改寫為以 $(x - 1)$ 與 $(y + 2)$ 表示的線性組合，再套用柯西不等式 $(a^2 + b^2)(c^2 + d^2) \\ge (ac + bd)^2$。",
    "steps": [
      "步驟 1：令 $a = x - 1$、$b = y + 2$，則已知條件為 $a^2 + b^2 = 10$，且 $3x + y = 3(a + 1) + (b - 2) = 3a + b + 1$。",
      "步驟 2：由柯西不等式 $(a^2 + b^2)(3^2 + 1^2) \\ge (3a + b)^2$，代入得 $10 \\times 10 \\ge (3a + b)^2 \\implies -10 \\le 3a + b \\le 10$。",
      "步驟 3：因此 $3x + y = (3a + b) + 1$ 的最大值為 $10 + 1 = 11$。"
    ]
  },
  {
    "id": "drill-det_cramer-0",
    "unitId": "det_cramer",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "二階行列式基本計算",
    "prompt": "試計算二階行列式 $\\begin{vmatrix} 5 & 2 \\\\ 3 & 4 \\end{vmatrix}$ 之值為何？",
    "options": [
      "$26$",
      "$14$",
      "$-14$",
      "$20$"
    ],
    "answerIndex": 1,
    "hint": "交叉相乘再相減：左上乘右下，減去右上乘左下！",
    "steps": [
      "依二階行列式定義：$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc$。",
      "代入得 $5 \\times 4 - 2 \\times 3 = 20 - 6 = 14$。"
    ]
  },
  {
    "id": "drill-det_cramer-1",
    "unitId": "det_cramer",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "二階行列式求平行四邊形面積",
    "prompt": "坐標平面上，由向量 $\\vec{a} = (3, -2)$ 與 $\\vec{b} = (4, 5)$ 所張成的平行四邊形面積為何？",
    "options": [
      "$7$",
      "$\\frac{23}{2}$",
      "$23$",
      "$26$"
    ],
    "answerIndex": 2,
    "hint": "兩向量張成的平行四邊形面積等於其分量所排成二階行列式的絕對值，注意負號相減要變加號。",
    "steps": [
      "步驟 1：列出二階行列式並取絕對值：$\\text{面積} = \\left| \\begin{vmatrix} 3 & -2 \\\\ 4 & 5 \\end{vmatrix} \\right|$。",
      "步驟 2：計算主對角線乘積減副對角線乘積：$3 \\times 5 - (-2) \\times 4 = 15 - (-8) = 23$。",
      "步驟 3：取絕對值得平行四邊形面積為 $23$（不需再除以 $2$）。"
    ]
  },
  {
    "id": "drill-det_cramer-2",
    "unitId": "det_cramer",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "克拉瑪公式判別聯立方程組無解",
    "prompt": "若二元一次聯立方程組 $\\begin{cases} kx + 2y = 4 \\\\ 3x + (k - 1)y = -6 \\end{cases}$ **無解**，求實數 $k$ 之值。",
    "options": [
      "$3$",
      "$-2$",
      "$3$ 或 $-2$",
      "$6$"
    ],
    "answerIndex": 0,
    "hint": "先令係數行列式 $\\Delta = 0$ 求出 $k$ 的候選值，再逐一代回檢驗何者滿足 $\\Delta_x \\ne 0$（無解）而非無限多組解。",
    "steps": [
      "步驟 1：無解必先滿足 $\\Delta = \\begin{vmatrix} k & 2 \\\\ 3 & k - 1 \\end{vmatrix} = k(k - 1) - 6 = k^2 - k - 6 = (k - 3)(k + 2) = 0$，得 $k = 3$ 或 $k = -2$。",
      "步驟 2：檢驗 $k = 3$：$\\Delta_x = \\begin{vmatrix} 4 & 2 \\\\ -6 & 2 \\end{vmatrix} = 8 - (-12) = 20 \\ne 0$，故方程組無解。",
      "步驟 3：檢驗 $k = -2$：原方程組為 $-2x + 2y = 4$ 與 $3x - 3y = -6$，兩式皆等價於 $x - y = -2$，為無限多組解（不合）。故 $k = 3$。"
    ]
  },
  {
    "id": "drill-det_cramer-3",
    "unitId": "det_cramer",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "向量線性組合與行列式面積縮放",
    "prompt": "已知平面向量 $\\vec{u}, \\vec{v}$ 所張成的**三角形**面積為 $5$，求向量 $2\\vec{u} + 3\\vec{v}$ 與 $\\vec{u} - 4\\vec{v}$ 所張成的**平行四邊形**面積。",
    "options": [
      "$55$",
      "$50$",
      "$110$",
      "$220$"
    ],
    "answerIndex": 2,
    "hint": "先將三角形面積換算為 $\\vec{u}, \\vec{v}$ 張成的平行四邊形面積，再乘上線性組合係數所成的二階行列式絕對值。",
    "steps": [
      "步驟 1：因 $\\vec{u}, \\vec{v}$ 所張成的三角形面積為 $5$，故兩者所張成的平行四邊形面積 $|\\det(\\vec{u}, \\vec{v})| = 2 \\times 5 = 10$。",
      "步驟 2：計算線性組合的係數行列式絕對值：$\\left| \\begin{vmatrix} 2 & 3 \\\\ 1 & -4 \\end{vmatrix} \\right| = |2(-4) - 3(1)| = |-8 - 3| = 11$。",
      "步驟 3：所求平行四邊形面積 $= 11 \\times |\\det(\\vec{u}, \\vec{v})| = 11 \\times 10 = 110$。"
    ]
  },
  {
    "id": "drill-vec3d-0",
    "unitId": "vec3d",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "空間向量的長度計算",
    "prompt": "已知空間向量 $\\vec{v} = (1, 2, 2)$，試求向量長度 $|\\vec{v}|$ 為何？",
    "options": [
      "$9$",
      "$5$",
      "$3$",
      "$\\sqrt{5}$"
    ],
    "answerIndex": 2,
    "hint": "跟平面畢氏定理完全一樣，只是多了一個 $z$ 分量：三個分量各自平方相加再開根號！",
    "steps": [
      "空間向量長度公式：$|\\vec{v}| = \\sqrt{x^2 + y^2 + z^2}$。",
      "代入得 $\\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$。"
    ]
  },
  {
    "id": "drill-vec3d-1",
    "unitId": "vec3d",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "空間向量外積求公垂向量",
    "prompt": "已知空間向量 $\\vec{a} = (1, 2, -1)$、$\\vec{b} = (2, 0, 3)$，求外積 $\\vec{a} \\times \\vec{b}$。",
    "options": [
      "$(6, 5, -4)$",
      "$(6, -5, -4)$",
      "$(-6, 5, 4)$",
      "$(6, -5, 4)$"
    ],
    "answerIndex": 1,
    "hint": "依序用三個二階行列式計算外積分量，算完後務必用內積檢驗是否同時垂直於 $\\vec{a}$ 與 $\\vec{b}$。",
    "steps": [
      "步驟 1：套用外積定義，$\\vec{a} \\times \\vec{b} = \\left( \\begin{vmatrix} 2 & -1 \\\\ 0 & 3 \\end{vmatrix}, \\begin{vmatrix} -1 & 1 \\\\ 3 & 2 \\end{vmatrix}, \\begin{vmatrix} 1 & 2 \\\\ 2 & 0 \\end{vmatrix} \\right)$。",
      "步驟 2：分別計算三分量：$2(3) - (-1)(0) = 6$、$(-1)(2) - 1(3) = -5$、$1(0) - 2(2) = -4$，得 $(6, -5, -4)$。",
      "步驟 3：驗算內積：$(1, 2, -1) \\cdot (6, -5, -4) = 6 - 10 + 4 = 0$，$(2, 0, 3) \\cdot (6, -5, -4) = 12 + 0 - 12 = 0$，確認無誤。"
    ]
  },
  {
    "id": "drill-vec3d-2",
    "unitId": "vec3d",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "空間向量正射影與負號陷阱",
    "prompt": "空間中已知向量 $\\vec{u} = (2, -1, 2)$、$\\vec{v} = (1, 2, -2)$，求 $\\vec{u}$ 在 $\\vec{v}$ 上的正射影向量。",
    "options": [
      "$\\left(-\\frac{4}{9}, -\\frac{8}{9}, \\frac{8}{9}\\right)$",
      "$\\left(\\frac{4}{9}, \\frac{8}{9}, -\\frac{8}{9}\\right)$",
      "$\\left(-\\frac{4}{3}, -\\frac{8}{3}, \\frac{8}{3}\\right)$",
      "$\\left(-\\frac{8}{9}, \\frac{4}{9}, -\\frac{8}{9}\\right)$"
    ],
    "answerIndex": 0,
    "hint": "正射影公式為 $\\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{v}|^2}\\vec{v}$，分母是「被投影向量」$\\vec{v}$ 的長度平方，且內積可能是負數。",
    "steps": [
      "步驟 1：計算內積 $\\vec{u} \\cdot \\vec{v} = 2(1) + (-1)(2) + 2(-2) = 2 - 2 - 4 = -4$。",
      "步驟 2：計算被投影向量 $\\vec{v}$ 的長度平方 $|\\vec{v}|^2 = 1^2 + 2^2 + (-2)^2 = 1 + 4 + 4 = 9$。",
      "步驟 3：代入正射影公式得 $\\frac{-4}{9}(1, 2, -2) = \\left(-\\frac{4}{9}, -\\frac{8}{9}, \\frac{8}{9}\\right)$。"
    ]
  },
  {
    "id": "drill-vec3d-3",
    "unitId": "vec3d",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "三階行列式與四面體體積反推坐標",
    "prompt": "空間中四點 $O(0, 0, 0)$、$A(1, 2, 1)$、$B(2, 1, 3)$、$C(3, 0, k)$（其中 $k > 0$）。已知四面體 $OABC$ 的體積為 $3$，求 $k$ 之值。",
    "options": [
      "$6$",
      "$9$",
      "$11$",
      "$13$"
    ],
    "answerIndex": 2,
    "hint": "四面體體積為平行六面體體積的 $\\frac{1}{6}$，即 $\\frac{1}{6}|\\det(\\overrightarrow{OA}, \\overrightarrow{OB}, \\overrightarrow{OC})|$，解絕對值時別漏掉負號那一枝。",
    "steps": [
      "步驟 1：由四面體體積公式 $\\frac{1}{6}\\left|\\begin{vmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 3 \\\\ 3 & 0 & k \\end{vmatrix}\\right| = 3$，得三階行列式的絕對值為 $18$。",
      "步驟 2：沿第一列展開行列式：$1(k - 0) - 2(2k - 9) + 1(0 - 3) = k - 4k + 18 - 3 = -3k + 15$。",
      "步驟 3：解 $|-3k + 15| = 18$，得 $-3k + 15 = 18$（$k = -1$，不合 $k > 0$）或 $-3k + 15 = -18$（$k = 11$），故 $k = 11$。"
    ]
  },
  {
    "id": "drill-space_geom-0",
    "unitId": "space_geom",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "讀出空間平面的法向量",
    "prompt": "空間中有一平面方程式為 $2x - 3y + 5z = 7$，試問下列哪一個向量為此平面的法向量？",
    "options": [
      "$(-2, -3, 5)$",
      "$(2, -3, 5)$",
      "$(2, 3, 5)$",
      "$(2, -3, 7)$"
    ],
    "answerIndex": 1,
    "hint": "平面 $ax + by + cz = d$ 的法向量，就是直接把 $x, y, z$ 前面的係數抄下來！",
    "steps": [
      "平面 $ax + by + cz = d$ 的法向量為 $\\vec{n} = (a, b, c)$。",
      "直接讀取 $x, y, z$ 的係數（注意負號），得法向量 $(2, -3, 5)$。"
    ]
  },
  {
    "id": "drill-space_geom-1",
    "unitId": "space_geom",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "空間中點到平面距離公式",
    "prompt": "求空間中點 $P(1, -2, 3)$ 到平面 $E: 2x - 2y + z - 6 = 0$ 的距離。",
    "options": [
      "$1$",
      "$\\frac{5}{3}$",
      "$3$",
      "$\\frac{7}{3}$"
    ],
    "answerIndex": 0,
    "hint": "直接套用空間點到平面距離公式 $d = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$，注意代入負坐標時的正負號。",
    "steps": [
      "步驟 1：取平面法向量 $\\vec{n} = (2, -2, 1)$，其長度為 $\\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3$。",
      "步驟 2：將點 $P(1, -2, 3)$ 代入平面方程式左側並取絕對值：$|2(1) - 2(-2) + 3 - 6| = |2 + 4 + 3 - 6| = 3$。",
      "步驟 3：相除得距離 $d = \\frac{3}{3} = 1$。"
    ]
  },
  {
    "id": "drill-space_geom-2",
    "unitId": "space_geom",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "三垂線定理反推底面線段長",
    "prompt": "空間中直線 $PA$ 垂直平面 $E$ 於點 $A$，直線 $L$ 在平面 $E$ 上，過 $A$ 作直線 $L$ 的垂線交 $L$ 於 $B$，點 $C$ 為直線 $L$ 上另一點。若 $\\overline{PA} = 6$、$\\overline{AB} = 8$、$\\overline{PC} = 2\\sqrt{34}$，求 $\\overline{BC}$ 之長。",
    "options": [
      "$4$",
      "$6$",
      "$8$",
      "$2\\sqrt{10}$"
    ],
    "answerIndex": 1,
    "hint": "先用三垂線定理確認 $\\angle PBC = 90^\\circ$，再連續使用兩次畢氏定理即可求得 $\\overline{BC}$。",
    "steps": [
      "步驟 1：因 $PA \\perp E$，故 $PA \\perp AB$，在直角 $\\triangle PAB$ 中得 $\\overline{PB} = \\sqrt{\\overline{PA}^2 + \\overline{AB}^2} = \\sqrt{6^2 + 8^2} = 10$。",
      "步驟 2：因 $PA \\perp E$ 且 $AB \\perp L$，由三垂線定理可知 $PB \\perp L$，即 $\\triangle PBC$ 為直角三角形（$\\angle PBC = 90^\\circ$）。",
      "步驟 3：由畢氏定理得 $\\overline{BC} = \\sqrt{\\overline{PC}^2 - \\overline{PB}^2} = \\sqrt{(2\\sqrt{34})^2 - 10^2} = \\sqrt{136 - 100} = 6$。"
    ]
  },
  {
    "id": "drill-space_geom-3",
    "unitId": "space_geom",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "光線反射與空間點對平面之對稱點",
    "prompt": "空間中一光線由點 $P(3, 1, -2)$ 射向平面鏡 $E: x + 2y - 2z = 0$，反射光線的反向延長線必通過 $P$ 關於平面 $E$ 的對稱點 $P'$。求對稱點 $P'$ 的坐標。",
    "options": [
      "$(2, -1, 0)$",
      "$(-1, -3, 2)$",
      "$(5, 5, -6)$",
      "$(1, -3, 2)$"
    ],
    "answerIndex": 3,
    "hint": "以平面法向量為方向向量寫出過 $P$ 的垂直線參數式，先求垂足 $H$ 的參數 $t$，對稱點 $P'$ 的參數即為 $2t$。",
    "steps": [
      "步驟 1：平面 $E$ 的法向量為 $\\vec{n} = (1, 2, -2)$，過 $P(3, 1, -2)$ 且垂直 $E$ 的直線參數式為 $(3 + t, 1 + 2t, -2 - 2t)$。",
      "步驟 2：代入平面 $E$ 求投影點 $H$：$(3 + t) + 2(1 + 2t) - 2(-2 - 2t) = 0 \\implies 9 + 9t = 0 \\implies t = -1$，得 $H(2, -1, 0)$。",
      "步驟 3：因 $H$ 為 $\\overline{PP'}$ 中點，取 $t = -2$（或 $P' = 2H - P$），得 $P'(3 - 2, 1 - 4, -2 + 4) = (1, -3, 2)$。"
    ]
  },
  {
    "id": "drill-sphere_geo-0",
    "unitId": "sphere_geo",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "北緯 60 度緯線與赤道比例",
    "prompt": "將地球視為半徑為 $R$ 的正球體。已知赤道圓周長為 $2\\pi R$，則北緯 $60^\\circ$ 的緯線圓半徑為多少？",
    "options": [
      "$\\frac{1}{4}R$",
      "$R$",
      "$\\frac{\\sqrt{3}}{2}R$",
      "$\\frac{1}{2}R$"
    ],
    "answerIndex": 3,
    "hint": "北緯 $\\theta$ 的緯線半徑公式是 $r = R\\cos\\theta$，而 $\\cos 60^\\circ = \\frac{1}{2}$！",
    "steps": [
      "代入緯線圓半徑公式：$r = R\\cos 60^\\circ$。",
      "因 $\\cos 60^\\circ = \\frac{1}{2}$，故北緯 $60^\\circ$ 緯線半徑為 $\\frac{1}{2}R$（剛好是赤道的一半，數 B 超愛考！）。"
    ]
  },
  {
    "id": "drill-sphere_geo-1",
    "unitId": "sphere_geo",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "同經度兩地沿地球表面最短距離",
    "prompt": "設地球為半徑 $R = 6400$ 公里的正球體。若甲地位於北緯 $25^\\circ$、東經 $120^\\circ$，乙地位於南緯 $20^\\circ$、東經 $120^\\circ$，求甲、乙兩地沿地球表面的最短距離（公里）。",
    "options": [
      "$800\\pi$",
      "$1600\\pi$",
      "$3200\\pi$",
      "$160\\pi$"
    ],
    "answerIndex": 1,
    "hint": "兩地經度相同，位於同一個經線大圓上；一在北緯、一在南緯，球心角為兩緯度數值相加。",
    "steps": [
      "步驟 1：兩地同在東經 $120^\\circ$ 的經線大圓上，甲在北緯 $25^\\circ$、乙在南緯 $20^\\circ$，故球心角 $\\theta = 25^\\circ + 20^\\circ = 45^\\circ$。",
      "步驟 2：將角度化為弧度：$\\theta = 45^\\circ = \\frac{\\pi}{4}$。",
      "步驟 3：由大圓弧長公式 $s = R\\theta$，得最短距離為 $6400 \\times \\frac{\\pi}{4} = 1600\\pi$ 公里。"
    ]
  },
  {
    "id": "drill-sphere_geo-2",
    "unitId": "sphere_geo",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "同緯度沿緯線小圓飛行距離",
    "prompt": "設地球為半徑 $R$ 的正球體。若 $A$ 地位於北緯 $60^\\circ$、東經 $30^\\circ$，$B$ 地位於北緯 $60^\\circ$、東經 $150^\\circ$，求由 $A$ 地**沿著北緯 $60^\\circ$ 緯線**向東飛至 $B$ 地的距離。",
    "options": [
      "$\\frac{\\pi}{3}R$",
      "$\\frac{2\\pi}{3}R$",
      "$\\frac{\\sqrt{3}\\pi}{3}R$",
      "$\\frac{\\pi}{6}R$"
    ],
    "answerIndex": 0,
    "hint": "緯線是小圓而非大圓！北緯 $\\phi$ 緯線的半徑為 $r = R\\cos\\phi$，再乘上兩地的經度差（弧度）。",
    "steps": [
      "步驟 1：北緯 $60^\\circ$ 緯線為一小圓，其半徑 $r = R\\cos 60^\\circ = \\frac{1}{2}R$。",
      "步驟 2：兩地同在東經，經度差 $\\Delta\\lambda = 150^\\circ - 30^\\circ = 120^\\circ = \\frac{2\\pi}{3}$ 弧度。",
      "步驟 3：沿緯線的飛行距離為小圓弧長 $s = r \\cdot \\Delta\\lambda = \\left(\\frac{1}{2}R\\right)\\left(\\frac{2\\pi}{3}\\right) = \\frac{\\pi}{3}R$。"
    ]
  },
  {
    "id": "drill-sphere_geo-3",
    "unitId": "sphere_geo",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "跨極地大圓航線最短距離",
    "prompt": "設地球為半徑 $R$ 的正球體。若甲地位於北緯 $60^\\circ$、東經 $0^\\circ$，乙地位於北緯 $60^\\circ$、西經 $180^\\circ$，求甲、乙兩地在球面上的**最短距離**。",
    "options": [
      "$\\frac{\\pi}{2}R$",
      "$\\frac{2\\pi}{3}R$",
      "$\\frac{\\pi}{3}R$",
      "$\\pi R$"
    ],
    "answerIndex": 2,
    "hint": "經度相差 $180^\\circ$ 的兩地與北極點共在同一個經線大圓上，越過北極點的大圓弧長會比沿北緯 $60^\\circ$ 緯線更短。",
    "steps": [
      "步驟 1：甲、乙兩地經度相差 $180^\\circ$，因此兩地與地球中心、北極點落在同一個經線大圓平面上。",
      "步驟 2：甲地距北極點之球心角為 $90^\\circ - 60^\\circ = 30^\\circ$，乙地亦為 $30^\\circ$，故越過北極的大圓球心角 $\\theta = 30^\\circ + 30^\\circ = 60^\\circ = \\frac{\\pi}{3}$。",
      "步驟 3：所求球面最短距離為大圓弧長 $R \\cdot \\frac{\\pi}{3} = \\frac{\\pi}{3}R$（明顯小於沿緯線走的 $\\frac{\\pi}{2}R$）。"
    ]
  },
  {
    "id": "drill-perspective_conic-0",
    "unitId": "perspective_conic",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "直圓錐水平截痕辨識",
    "prompt": "有一個直立於桌面上的直圓錐（中軸垂直於桌面）。若用一個「平行於桌面」的平面去切此圓錐（不過頂點），切出來的截痕會是什麼圖形？",
    "options": [
      "圓",
      "直線",
      "雙曲線",
      "拋物線"
    ],
    "answerIndex": 0,
    "hint": "想像把一個甜筒冰淇淋水平橫切一刀，切面看起來是什麼形狀呢？",
    "steps": [
      "平面平行於桌面，代表平面垂直於圓錐中軸（夾角 $\\beta = 90^\\circ$）。",
      "垂直於軸線切直圓錐，截面必為一個正圓！"
    ]
  },
  {
    "id": "drill-perspective_conic-1",
    "unitId": "perspective_conic",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "截平面夾角判別圓錐截痕",
    "prompt": "一直圓錐面的中心軸與母線夾角為 $30^\\circ$。今有一不過頂點的平面 $E$ 截此圓錐面，若平面 $E$ 與中心軸的夾角為 $45^\\circ$，則截痕為何種曲線？",
    "options": [
      "圓",
      "橢圓",
      "拋物線",
      "雙曲線"
    ],
    "answerIndex": 1,
    "hint": "比較平面與中心軸夾角 $\\beta$ 以及母線與中心軸夾角 $\\alpha$ 的大小：$\\beta = 90^\\circ$ 為圓、$\\alpha < \\beta < 90^\\circ$ 為橢圓、$\\beta = \\alpha$ 為拋物線、$\\beta < \\alpha$ 為雙曲線。",
    "steps": [
      "步驟 1：由題意知母線與中心軸夾角 $\\alpha = 30^\\circ$，截平面與中心軸夾角 $\\beta = 45^\\circ$。",
      "步驟 2：比較兩者大小得 $30^\\circ < 45^\\circ < 90^\\circ$，即 $\\alpha < \\beta < 90^\\circ$。",
      "步驟 3：因平面只截過單側圓錐面且不垂直於中心軸，故截痕為橢圓。"
    ]
  },
  {
    "id": "drill-perspective_conic-2",
    "unitId": "perspective_conic",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "單點透視圖消失點與直線坐標",
    "prompt": "在單點透視圖的畫布坐標平面上，消失點（滅點）位於 $V(0, 6)$。若一條垂直於畫面的鐵軌右側邊線在畫布上經過點 $A(4, 0)$，求該邊線在畫布上 $y = 3$ 處的 $x$ 坐標。",
    "options": [
      "$1$",
      "$\\frac{3}{2}$",
      "$2$",
      "$3$"
    ],
    "answerIndex": 2,
    "hint": "垂直於畫面的平行線在單點透視圖中必收斂於消失點 $V$，先求直線 $VA$ 的方程式再代入 $y = 3$。",
    "steps": [
      "步驟 1：垂直於畫面的鐵軌邊線在畫布上為通過 $A(4, 0)$ 與消失點 $V(0, 6)$ 的直線。",
      "步驟 2：利用截距式寫出直線 $VA$ 的方程式為 $\\frac{x}{4} + \\frac{y}{6} = 1$。",
      "步驟 3：代入 $y = 3$，得 $\\frac{x}{4} + \\frac{3}{6} = 1 \\implies \\frac{x}{4} = \\frac{1}{2} \\implies x = 2$。"
    ]
  },
  {
    "id": "drill-perspective_conic-3",
    "unitId": "perspective_conic",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "單點透視等高路燈之相似縮放",
    "prompt": "畫家以單點透視法繪製一排實際高度相同的鉛直路燈，已知消失點為 $V(0, 10)$，第一根路燈底部在 $P_1(6, 0)$、頂部在 $Q_1(6, 4)$。若第二根路燈底部畫在線段 $\\overline{P_1V}$ 上的點 $P_2(3, 5)$，求第二根路燈在畫布上的高度 $\\overline{P_2Q_2}$。",
    "options": [
      "$1$",
      "$2$",
      "$2.5$",
      "$3$"
    ],
    "answerIndex": 1,
    "hint": "等高路燈的底部連線與頂部連線皆交於消失點 $V$，利用 $\\triangle VP_2Q_2 \\sim \\triangle VP_1Q_1$ 的相似比即可求高度。",
    "steps": [
      "步驟 1：所有等高路燈在畫布上皆保持鉛直，且底部共線於 $P_1V$、頂部共線於 $Q_1V$，故 $\\triangle VP_2Q_2 \\sim \\triangle VP_1Q_1$。",
      "步驟 2：比較兩點到消失點 $V(0, 10)$ 的水平距離，得相似比為 $\\frac{|3 - 0|}{|6 - 0|} = \\frac{1}{2}$（亦即 $P_2$ 為 $\\overline{P_1V}$ 中點）。",
      "步驟 3：由相似三角形對應邊成比例，得第二根路燈高度 $\\overline{P_2Q_2} = \\frac{1}{2}\\overline{P_1Q_1} = \\frac{1}{2} \\times 4 = 2$。"
    ]
  },
  {
    "id": "drill-golden_paper-0",
    "unitId": "golden_paper",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "A4 影印紙的長寬比例",
    "prompt": "國際標準的 A 系列影印紙（如 A3、A4、A5）對折一半後，新紙張與原紙張依然相似。請問 A4 紙張的「長：寬」比例最接近下列何者？",
    "options": [
      "$\\sqrt{3} : 1$",
      "$\\sqrt{2} : 1$",
      "$3 : 2$",
      "$2 : 1$"
    ],
    "answerIndex": 1,
    "hint": "設長為 $x$、寬為 $1$，對折後變成寬為 $x/2$、長為 $1$，由相似比例 $x : 1 = 1 : (x/2)$ 馬上解出！",
    "steps": [
      "對折後維持相似：$\\frac{\\text{長}}{\\text{寬}} = \\frac{1}{\\text{長}/2} \\implies x^2 = 2$。",
      "故 A 系列紙張的標準長寬比為 $\\sqrt{2} : 1$（約 $1.414 : 1$）。"
    ]
  },
  {
    "id": "drill-golden_paper-1",
    "unitId": "golden_paper",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "黃金比例降次恆等式化簡",
    "prompt": "設黃金比例 $\\phi = \\frac{1 + \\sqrt{5}}{2}$，已知其滿足 $\\phi^2 = \\phi + 1$。求 $\\phi^3 - 2\\phi$ 之值。",
    "options": [
      "$0$",
      "$1$",
      "$\\phi$",
      "$\\sqrt{5}$"
    ],
    "answerIndex": 1,
    "hint": "不要直接把 $\\frac{1+\\sqrt{5}}{2}$ 代入展開三次方！反覆利用 $\\phi^2 = \\phi + 1$ 將高次項降次即可。",
    "steps": [
      "步驟 1：將 $\\phi^3$ 改寫為 $\\phi \\cdot \\phi^2$，代入 $\\phi^2 = \\phi + 1$ 得 $\\phi^3 = \\phi(\\phi + 1) = \\phi^2 + \\phi$。",
      "步驟 2：再次將 $\\phi^2 = \\phi + 1$ 代入，得 $\\phi^3 = (\\phi + 1) + \\phi = 2\\phi + 1$。",
      "步驟 3：代回原式得 $\\phi^3 - 2\\phi = (2\\phi + 1) - 2\\phi = 1$。"
    ]
  },
  {
    "id": "drill-golden_paper-2",
    "unitId": "golden_paper",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "A 系列紙張連續縮放影印倍率",
    "prompt": "ISO 標準的 A 系列紙張長寬比皆為 $\\sqrt{2}:1$，且每對摺一次面積減半並成為下一號紙張（例如兩張 A4 拼成一張 A3）。若要將一張 A3 考卷等比例縮小影印成 A5 大小，則影印機應設定的**線性縮放比例**為何？",
    "options": [
      "$50\\%$",
      "$25\\%$",
      "$71\\%$",
      "$35\\%$"
    ],
    "answerIndex": 0,
    "hint": "影印機的倍率是指「邊長（線性）比例」而非面積比例！先算 A3 到 A5 的面積比，再開根號。",
    "steps": [
      "步驟 1：A3 對摺一次成為 A4（面積變為 $\\frac{1}{2}$），再對摺一次成為 A5（面積變為 $\\frac{1}{4}$）。",
      "步驟 2：因所有 A 系列紙張皆彼此相似，面積比等於線性邊長比的平方，故線性縮放比為 $\\sqrt{\\frac{1}{4}} = \\frac{1}{2}$。",
      "步驟 3：將 $\\frac{1}{2}$ 化為百分比即為 $50\\%$（注意 $25\\%$ 是面積比而非影印倍率）。"
    ]
  },
  {
    "id": "drill-golden_paper-3",
    "unitId": "golden_paper",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "黃金矩形連續切割與剩餘面積",
    "prompt": "有一黃金矩形 $R_1$，其長為 $\\phi$、寬為 $1$（其中 $\\phi = \\frac{1 + \\sqrt{5}}{2}$）。從 $R_1$ 切去一個最大正方形後得黃金矩形 $R_2$，再從 $R_2$ 切去一個最大正方形得黃金矩形 $R_3$。求矩形 $R_3$ 的面積為何？",
    "options": [
      "$\\frac{\\sqrt{5} - 1}{2}$",
      "$\\frac{3 - \\sqrt{5}}{2}$",
      "$3 - \\sqrt{5}$",
      "$\\sqrt{5} - 2$"
    ],
    "answerIndex": 3,
    "hint": "逐次寫出 $R_2$ 與 $R_3$ 的長與寬，相乘後利用 $\\phi^2 = \\phi + 1$ 降次化簡，最後再代回 $\\phi = \\frac{1+\\sqrt{5}}{2}$。",
    "steps": [
      "步驟 1：$R_1$ 長為 $\\phi$、寬為 $1$，切去邊長 $1$ 的正方形後，$R_2$ 的長為 $1$、寬為 $\\phi - 1$。",
      "步驟 2：再從 $R_2$ 切去邊長 $(\\phi - 1)$ 的正方形，得 $R_3$ 的長為 $\\phi - 1$、寬為 $1 - (\\phi - 1) = 2 - \\phi$。",
      "步驟 3：$R_3$ 面積 $= (\\phi - 1)(2 - \\phi) = 3\\phi - \\phi^2 - 2 = 3\\phi - (\\phi + 1) - 2 = 2\\phi - 3 = (1 + \\sqrt{5}) - 3 = \\sqrt{5} - 2$。"
    ]
  },
  {
    "id": "drill-poly-0",
    "unitId": "poly",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "餘式定理一步代入",
    "prompt": "已知多項式 $f(x) = x^3 - 2x + 5$，試問 $f(x)$ 除以 $(x - 1)$ 所得的餘式為何？",
    "options": [
      "$6$",
      "$4$",
      "$2$",
      "$5$"
    ],
    "answerIndex": 1,
    "hint": "餘式定理超好用：除以 $(x - 1)$ 的餘式，直接把 $x = 1$ 代進 $f(x)$ 就出來了！",
    "steps": [
      "由餘式定理，$f(x)$ 除以 $(x - 1)$ 的餘式等於 $f(1)$。",
      "直接代入計算：$f(1) = 1^3 - 2(1) + 5 = 1 - 2 + 5 = 4$。"
    ]
  },
  {
    "id": "drill-poly-1",
    "unitId": "poly",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "餘式定理求未知係數",
    "prompt": "已知多項式 $f(x) = x^3 - 2x^2 + ax + 5$ 除以 $(x - 2)$ 的餘式為 $9$，求實數 $a$ 之值。",
    "options": [
      "$-2$",
      "$2$",
      "$4$",
      "$7$"
    ],
    "answerIndex": 1,
    "hint": "根據餘式定理，多項式 $f(x)$ 除以 $(x - c)$ 的餘式等於 $f(c)$。",
    "steps": [
      "步驟 1：由餘式定理可知，$f(x)$ 除以 $(x - 2)$ 的餘式即為 $f(2) = 9$。",
      "步驟 2：將 $x = 2$ 代入多項式：$f(2) = 2^3 - 2(2^2) + 2a + 5 = 8 - 8 + 2a + 5 = 2a + 5$。",
      "步驟 3：解方程式 $2a + 5 = 9$，得 $2a = 4 \\implies a = 2$。"
    ]
  },
  {
    "id": "drill-poly-2",
    "unitId": "poly",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "三次函數對稱中心與一次近似直線",
    "prompt": "已知三次多項式函數 $f(x) = x^3 - 3x^2 + 5x + 2$，求其圖形的對稱中心坐標，以及在對稱中心附近的一次近似直線斜率。",
    "options": [
      "對稱中心 $(1, 5)$，斜率 $2$",
      "對稱中心 $(-1, 5)$，斜率 $2$",
      "對稱中心 $(1, 5)$，斜率 $5$",
      "對稱中心 $(1, 2)$，斜率 $5$"
    ],
    "answerIndex": 0,
    "hint": "三次函數 $ax^3 + bx^2 + cx + d$ 的對稱中心 $x$ 坐標為 $h = -\\frac{b}{3a}$，將 $f(x)$ 改寫成 $a(x - h)^3 + p(x - h) + k$ 即可讀出中心與斜率。",
    "steps": [
      "步驟 1：由配立方公式得對稱中心 $x$ 坐標 $h = -\\frac{-3}{3 \\times 1} = 1$。",
      "步驟 2：計算 $k = f(1) = 1 - 3 + 5 + 2 = 5$，故對稱中心為 $(1, 5)$。",
      "步驟 3：將 $f(x)$ 表為 $(x - 1)$ 的多項式：$f(x) = (x - 1)^3 + 2(x - 1) + 5$，故在 $x = 1$ 附近的一次近似直線為 $y = 2(x - 1) + 5$，斜率為 $2$。"
    ]
  },
  {
    "id": "drill-poly-3",
    "unitId": "poly",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "高次不等式之偶次重根孤立解陷阱",
    "prompt": "求實數 $x$ 滿足多項式不等式 $(x - 5)^2(x + 1)(x - 2) \\le 0$ 的**整數解**共有幾個？",
    "options": [
      "$3$ 個",
      "$4$ 個",
      "$5$ 個",
      "$6$ 個"
    ],
    "answerIndex": 2,
    "hint": "偶次因式 $(x - 5)^2 \\ge 0$ 不能直接約掉忽略！當不等號包含「等於 $0$」時，$x = 5$ 也是合法解。",
    "steps": [
      "步驟 1：因為不等式為 $\\le 0$，先檢驗偶次因式為 $0$ 的情況：當 $x = 5$ 時，左式 $= 0 \\le 0$，故 $x = 5$ 為孤立解。",
      "步驟 2：當 $x \\ne 5$ 時，$(x - 5)^2 > 0$，兩邊同除之得 $(x + 1)(x - 2) \\le 0 \\implies -1 \\le x \\le 2$。",
      "步驟 3：區間 $[-1, 2]$ 內的整數有 $-1, 0, 1, 2$ 共 $4$ 個，加上孤立解 $x = 5$，總共有 $5$ 個整數解。"
    ]
  },
  {
    "id": "drill-exp_log-0",
    "unitId": "exp_log",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "常用對數基本求值",
    "prompt": "試求 $\\log 20 + \\log 5$ 之值為何？（此處 $\\log$ 代表以 $10$ 為底的常用對數）",
    "options": [
      "$2$",
      "$1$",
      "$10$",
      "$25$"
    ],
    "answerIndex": 0,
    "hint": "對數相加等於真數相乘：$\\log A + \\log B = \\log(A \\times B)$！",
    "steps": [
      "利用對數律：$\\log 20 + \\log 5 = \\log(20 \\times 5) = \\log 100$。",
      "因為 $10^2 = 100$，所以 $\\log 100 = 2$。"
    ]
  },
  {
    "id": "drill-exp_log-1",
    "unitId": "exp_log",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "同底對數加減合併化簡",
    "prompt": "計算 $\\log_2 12 + \\log_2 6 - \\log_2 9$ 之值。",
    "options": [
      "$2$",
      "$3$",
      "$4$",
      "$8$"
    ],
    "answerIndex": 1,
    "hint": "利用對數運算性質：同底對數相加等於真數相乘，相減等於真數相除。",
    "steps": [
      "步驟 1：將同底對數合併為單一對數：$\\log_2 12 + \\log_2 6 - \\log_2 9 = \\log_2 \\left(\\frac{12 \\times 6}{9}\\right)$。",
      "步驟 2：化簡真數：$\\frac{72}{9} = 8$，原式化為 $\\log_2 8$。",
      "步驟 3：因 $8 = 2^3$，故 $\\log_2 8 = 3$。"
    ]
  },
  {
    "id": "drill-exp_log-2",
    "unitId": "exp_log",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "常用對數首數判斷大數位數",
    "prompt": "已知 $\\log 2 \\approx 0.3010$、$\\log 3 \\approx 0.4771$，請問 $6^{20}$ 展開後是幾位數？",
    "options": [
      "$14$ 位數",
      "$15$ 位數",
      "$16$ 位數",
      "$17$ 位數"
    ],
    "answerIndex": 2,
    "hint": "先取常用對數 $\\log(6^{20}) = 20(\\log 2 + \\log 3)$，若首數（整數部分）為 $n$，則該數為 $(n + 1)$ 位數。",
    "steps": [
      "步驟 1：利用對數性質拆解 $\\log(6^{20}) = 20\\log(2 \\times 3) = 20(\\log 2 + \\log 3)$。",
      "步驟 2：代入近似值：$20(0.3010 + 0.4771) = 20 \\times 0.7781 = 15.562$。",
      "步驟 3：由 $10^{15} < 6^{20} < 10^{16}$ 可知首數為 $15$，故 $6^{20}$ 展開後為 $15 + 1 = 16$ 位數。"
    ]
  },
  {
    "id": "drill-exp_log-3",
    "unitId": "exp_log",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "放射性半衰期衰減與對數不等式",
    "prompt": "某放射性物質的半衰期為 $15$ 年（每經過 $15$ 年，剩餘質量變為原來的 $\\frac{1}{2}$）。若實驗室現有此物質 $100$ 克，請問至少需要經過多少年（取整數年），其剩餘質量才會低於 $10$ 克？（已知 $\\log 2 \\approx 0.3010$）",
    "options": [
      "$45$ 年",
      "$48$ 年",
      "$49$ 年",
      "$50$ 年"
    ],
    "answerIndex": 3,
    "hint": "先列出指數衰減模型 $100 \\times \\left(\\frac{1}{2}\\right)^{t/15} < 10$，整理後兩邊同取常用對數解出 $t$ 的下界。",
    "steps": [
      "步驟 1：設經過 $t$ 年，依題意列不等式 $100 \\times \\left(\\frac{1}{2}\\right)^{t/15} < 10$，整理得 $\\left(\\frac{1}{2}\\right)^{t/15} < \\frac{1}{10}$，即 $2^{t/15} > 10$。",
      "步驟 2：兩邊同取常用對數（底數 $10 > 1$，不等號不變向）：$\\frac{t}{15}\\log 2 > \\log 10 = 1$。",
      "步驟 3：解得 $t > \\frac{15}{\\log 2} \\approx \\frac{15}{0.3010} \\approx 49.83$，因 $t$ 取整數年，故至少需要經過 $50$ 年。"
    ]
  },
  {
    "id": "drill-log_scale-0",
    "unitId": "log_scale",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "分貝增加 10 dB 的強度變化",
    "prompt": "聲音的分貝公式為 $L = 10\\log\\left(\\frac{I}{I_0}\\right)$。若背景噪音從 $50$ 分貝上升到 $60$ 分貝，聲音強度 $I$ 變為原來的幾倍？",
    "options": [
      "$1.2$ 倍",
      "$10$ 倍",
      "$2$ 倍",
      "$100$ 倍"
    ],
    "answerIndex": 1,
    "hint": "分貝每增加 $10$ 分貝，代表 $\\log(I/I_0)$ 增加了 $1$，也就是強度乘上 $10^1$！",
    "steps": [
      "兩者相減：$60 - 50 = 10\\log\\left(\\frac{I_2}{I_1}\\right) \\implies 1 = \\log\\left(\\frac{I_2}{I_1}\\right)$。",
      "故 $\\frac{I_2}{I_1} = 10^1 = 10$ 倍。"
    ]
  },
  {
    "id": "drill-log_scale-1",
    "unitId": "log_scale",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "分貝差與聲音強度倍率",
    "prompt": "聲音強度 $I$（單位：$\\text{W/m}^2$）對應的音量分貝數定義為 $\\beta = 10\\log\\left(\\frac{I}{I_0}\\right)$，其中基準強度 $I_0 = 10^{-12}\\text{ W/m}^2$。若捷運車廂內的音量為 $80$ 分貝，圖書館內的音量為 $50$ 分貝，則捷運車廂內的聲音強度是圖書館內的多少倍？",
    "options": [
      "$3$ 倍",
      "$30$ 倍",
      "$300$ 倍",
      "$1000$ 倍"
    ],
    "answerIndex": 3,
    "hint": "兩者分貝數相減後，利用對數律 $\\log A - \\log B = \\log\\frac{A}{B}$ 直接求出強度比值。",
    "steps": [
      "步驟 1：設捷運與圖書館的聲音強度分別為 $I_1, I_2$，依定義列式：$80 = 10\\log\\left(\\frac{I_1}{I_0}\\right)$ 與 $50 = 10\\log\\left(\\frac{I_2}{I_0}\\right)$。",
      "步驟 2：將兩式相減得 $80 - 50 = 10\\left[\\log\\left(\\frac{I_1}{I_0}\\right) - \\log\\left(\\frac{I_2}{I_0}\\right)\\right] = 10\\log\\left(\\frac{I_1}{I_2}\\right)$。",
      "步驟 3：化簡得 $30 = 10\\log\\left(\\frac{I_1}{I_2}\\right) \\implies \\log\\left(\\frac{I_1}{I_2}\\right) = 3$，因此 $\\frac{I_1}{I_2} = 10^3 = 1000$ 倍。"
    ]
  },
  {
    "id": "drill-log_scale-2",
    "unitId": "log_scale",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "由地震能量倍率反推規模",
    "prompt": "已知地震的芮氏規模 $M$ 與釋放能量 $E$（焦耳）滿足關係式 $\\log E = 11.8 + 1.5M$。若甲地震釋放的能量恰好是乙地震的 $1000$ 倍，且甲地震的規模為 $6.4$，則乙地震的規模為何？",
    "options": [
      "$3.4$",
      "$4.4$",
      "$4.9$",
      "$5.4$"
    ],
    "answerIndex": 1,
    "hint": "能量倍率為 $1000 = 10^3$，表示兩者 $\\log E$ 相差 $3$，再對應係數 $1.5$ 求出規模差。",
    "steps": [
      "步驟 1：設甲、乙兩地震的能量與規模分別為 $E_1, M_1$ 與 $E_2, M_2$，兩式相減得 $\\log E_1 - \\log E_2 = 1.5(M_1 - M_2)$。",
      "步驟 2：由題意 $\\frac{E_1}{E_2} = 1000 = 10^3$，故左式 $\\log\\left(\\frac{E_1}{E_2}\\right) = \\log(10^3) = 3$。",
      "步驟 3：代入 $M_1 = 6.4$ 得 $3 = 1.5(6.4 - M_2) \\implies 6.4 - M_2 = 2$，解得 $M_2 = 4.4$。"
    ]
  },
  {
    "id": "drill-log_scale-3",
    "unitId": "log_scale",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "四合星團合併視星等估算",
    "prompt": "天文學中，兩顆恆星的視星等 $m_1, m_2$ 與亮度 $L_1, L_2$ 滿足 $m_1 - m_2 = -2.5\\log\\left(\\frac{L_1}{L_2}\\right)$（星等越小代表越亮）。今有 $4$ 顆亮度完全相同的 $3.5$ 等星聚集在同一極小視野內，觀測到的總亮度為單顆的 $4$ 倍。已知 $\\log 2 \\approx 0.301$，則此星團合併後的視星等最接近下列何者？",
    "options": [
      "$1.5$ 等",
      "$2.0$ 等",
      "$2.5$ 等",
      "$5.0$ 等"
    ],
    "answerIndex": 1,
    "hint": "總亮度變大時視星等必須變小（注意公式中的負號），再將 $\\log 4$ 換成 $2\\log 2$ 估算。",
    "steps": [
      "步驟 1：設合併後的視星等為 $m$、總亮度為 $4L$，單顆恆星的視星等為 $3.5$、亮度為 $L$。",
      "步驟 2：代入星等公式：$m - 3.5 = -2.5\\log\\left(\\frac{4L}{L}\\right) = -2.5\\log 4 = -2.5(2\\log 2) = -5\\log 2$。",
      "步驟 3：以 $\\log 2 \\approx 0.301$ 代入得 $m - 3.5 \\approx -5 \\times 0.301 = -1.505$，故 $m \\approx 3.5 - 1.505 = 1.995 \\approx 2.0$ 等。"
    ]
  },
  {
    "id": "drill-seq-0",
    "unitId": "seq",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "等差數列第 n 項",
    "prompt": "已知一等差數列的首項為 $a_1 = 3$，公差為 $d = 4$，試求第 $6$ 項 $a_6$ 之值為何？",
    "options": [
      "$27$",
      "$23$",
      "$19$",
      "$24$"
    ],
    "answerIndex": 1,
    "hint": "從第 $1$ 項走到第 $6$ 項，總共加了 $5$ 次公差（$a_6 = a_1 + 5d$）喔！",
    "steps": [
      "代入等差數列一般項公式：$a_n = a_1 + (n - 1)d$。",
      "計算得 $a_6 = 3 + (6 - 1) \\times 4 = 3 + 20 = 23$。"
    ]
  },
  {
    "id": "drill-seq-1",
    "unitId": "seq",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "等差數列公差與前十項和",
    "prompt": "已知等差數列 $\\langle a_n \\rangle$ 的首項 $a_1 = 5$，且第 $7$ 項 $a_7 = 29$，則此數列前 $10$ 項的和 $S_{10}$ 為何？",
    "options": [
      "$190$",
      "$200$",
      "$215$",
      "$230$"
    ],
    "answerIndex": 3,
    "hint": "先由 $a_7 = a_1 + 6d$ 求出公差 $d$，再套用等差級數求和公式 $S_n = \\frac{n(a_1 + a_n)}{2}$。",
    "steps": [
      "步驟 1：由等差數列通項公式 $a_7 = a_1 + 6d$，代入得 $29 = 5 + 6d \\implies 6d = 24 \\implies d = 4$。",
      "步驟 2：計算第 $10$ 項：$a_{10} = a_1 + 9d = 5 + 9 \\times 4 = 41$。",
      "步驟 3：計算前 $10$ 項和：$S_{10} = \\frac{10(a_1 + a_{10})}{2} = \\frac{10(5 + 41)}{2} = 5 \\times 46 = 230$。"
    ]
  },
  {
    "id": "drill-seq-2",
    "unitId": "seq",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "由前 n 項和反推通項陷阱",
    "prompt": "設數列 $\\langle a_n \\rangle$ 的前 $n$ 項和為 $S_n = 2n^2 + 3n + 1$（$n \\ge 1$），則 $a_1 + a_5$ 之值為何？",
    "options": [
      "$26$",
      "$27$",
      "$28$",
      "$29$"
    ],
    "answerIndex": 1,
    "hint": "當 $S_n$ 含有常數項時，$a_n = S_n - S_{n-1}$ 僅適用於 $n \\ge 2$，首項必須獨立用 $a_1 = S_1$ 計算！",
    "steps": [
      "步驟 1：求首項 $a_1 = S_1 = 2(1)^2 + 3(1) + 1 = 6$。",
      "步驟 2：求第 $5$ 項 $a_5 = S_5 - S_4$，分別計算 $S_5 = 2(25) + 3(5) + 1 = 66$ 與 $S_4 = 2(16) + 3(4) + 1 = 45$。",
      "步驟 3：得 $a_5 = 66 - 45 = 21$，因此 $a_1 + a_5 = 6 + 21 = 27$。"
    ]
  },
  {
    "id": "drill-seq-3",
    "unitId": "seq",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "藥物代謝的線性遞迴模型",
    "prompt": "某病患每天早上服用固定劑量的藥物，使體內藥量立刻增加 $60$ 毫克；經過一天代謝後，體內只會殘留前一天藥量的 $\\frac{1}{2}$。設第 $n$ 天服藥後體內藥量為 $a_n$ 毫克，已知第 $1$ 天服藥前體內無藥，即 $a_1 = 60$，且滿足遞迴式 $a_{n+1} = \\frac{1}{2}a_n + 60$。則第 $5$ 天服藥後的體內藥量 $a_5$ 為多少毫克？",
    "options": [
      "$112.5$",
      "$116.25$",
      "$118.125$",
      "$120$"
    ],
    "answerIndex": 1,
    "hint": "可利用特徵常數 $c = \\frac{1}{2}c + 60$ 轉化為等比數列 $\\langle a_n - c \\rangle$，或直接逐項遞推驗算。",
    "steps": [
      "步驟 1：令不動點 $c = \\frac{1}{2}c + 60$，解得 $c = 120$，將遞迴式改寫為 $a_{n+1} - 120 = \\frac{1}{2}(a_n - 120)$。",
      "步驟 2：數列 $\\langle a_n - 120 \\rangle$ 為首項 $a_1 - 120 = -60$、公比為 $\\frac{1}{2}$ 的等比數列，故 $a_n - 120 = -60\\left(\\frac{1}{2}\\right)^{n-1}$。",
      "步驟 3：代入 $n = 5$ 得 $a_5 = 120 - 60 \\times \\frac{1}{16} = 120 - 3.75 = 116.25$ 毫克。"
    ]
  },
  {
    "id": "drill-induction-0",
    "unitId": "induction",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "數學歸納法第一步驗證",
    "prompt": "欲用數學歸納法證明「對所有正整數 $n$，恆有 $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$」。請問證明的第一步（基底驗證）必須先檢查哪一個 $n$ 值？",
    "options": [
      "$n = 0$",
      "$n = 1$",
      "$n = 2$",
      "$n = k$"
    ],
    "answerIndex": 1,
    "hint": "數學歸納法像推骨牌，必須先推倒「第一張骨牌」（最小的正整數）！",
    "steps": [
      "題目範圍為「所有正整數 $n$」，最小的正整數是 $n = 1$。",
      "驗證 $n = 1$：左式 $= 1$，右式 $= \\frac{1 \\times 2}{2} = 1$，兩邊相等，第一張骨牌成功倒下！"
    ]
  },
  {
    "id": "drill-induction-1",
    "unitId": "induction",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "歸納步驟新增項的判別",
    "prompt": "欲以數學歸納法證明對所有正整數 $n$，恆有 $1 \\cdot 2 + 2 \\cdot 3 + \\cdots + n(n+1) = \\frac{n(n+1)(n+2)}{3}$。假設當 $n = k$ 時等式成立，則在檢驗 $n = k+1$ 時，等式左邊必須在原 $n = k$ 的基礎上加上哪一項？",
    "options": [
      "$k(k+1)$",
      "$(k+1)^2$",
      "$(k+1)(k+2)$",
      "$(k+2)(k+3)$"
    ],
    "answerIndex": 2,
    "hint": "觀察原級數的第 $n$ 項形式為 $n(n+1)$，直接將 $n$ 替換成 $k+1$ 即可。",
    "steps": [
      "步驟 1：當 $n = k$ 時，等式左邊為 $1 \\cdot 2 + 2 \\cdot 3 + \\cdots + k(k+1)$。",
      "步驟 2：當 $n = k+1$ 時，等式左邊為 $1 \\cdot 2 + 2 \\cdot 3 + \\cdots + k(k+1) + (k+1)(k+2)$。",
      "步驟 3：比較兩式可知，必須在原式左邊加上 $(k+1)(k+2)$。"
    ]
  },
  {
    "id": "drill-induction-2",
    "unitId": "induction",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "指數與平方不等式的起始值",
    "prompt": "若欲用數學歸納法證明不等式 $2^n > n^2$ 對於所有大於或等於 $m$ 的正整數 $n$ 恆成立，則滿足此條件的最小正整數 $m$ 為何？",
    "options": [
      "$2$",
      "$3$",
      "$4$",
      "$5$"
    ],
    "answerIndex": 3,
    "hint": "逐一代入小正整數檢驗 $2^n > n^2$ 是否成立，注意 $n = 1$ 雖成立但後續 $n = 2, 3, 4$ 均不成立。",
    "steps": [
      "步驟 1：逐一檢驗：$n = 1$ 時 $2 > 1$（成立）；$n = 2$ 時 $4 > 4$（不成立）；$n = 3$ 時 $8 > 9$（不成立）；$n = 4$ 時 $16 > 16$（不成立）。",
      "步驟 2：當 $n = 5$ 時，$2^5 = 32 > 25 = 5^2$（成立）。",
      "步驟 3：對 $k \\ge 5$，若 $2^k > k^2$，則 $2^{k+1} = 2 \\cdot 2^k > 2k^2 = k^2 + k^2$；因 $k^2 - 2k - 1 = (k-1)^2 - 2 \\ge 14 > 0$，故 $2k^2 > (k+1)^2$ 恆成立，最小正整數 $m = 5$。"
    ]
  },
  {
    "id": "drill-induction-3",
    "unitId": "induction",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "遞迴數列通項的猜測與歸納",
    "prompt": "設數列 $\\langle a_n \\rangle$ 滿足 $a_1 = 2$，且對所有正整數 $n$ 均有 $a_{n+1} = 3a_n + 2$。透過計算前幾項猜測規律並以數學歸納法證明後，對所有正整數 $n$，下列哪一個一般項公式恆成立？",
    "options": [
      "$a_n = 3^n - 1$",
      "$a_n = 2 \\cdot 3^{n-1}$",
      "$a_n = 3^n - n$",
      "$a_n = 2^{n+1} - 2$"
    ],
    "answerIndex": 0,
    "hint": "先算出 $a_1, a_2, a_3$ 觀察與 $3$ 的次方之關係，再用歸納假設 $a_k$ 代入 $3a_k + 2$ 檢驗是否能推得 $a_{k+1}$。",
    "steps": [
      "步驟 1：依遞迴式計算前幾項：$a_1 = 2$，$a_2 = 3(2) + 2 = 8$，$a_3 = 3(8) + 2 = 26$，猜測 $a_n = 3^n - 1$。",
      "步驟 2：基底檢驗：$n = 1$ 時，$3^1 - 1 = 2 = a_1$ 成立。",
      "步驟 3：歸納假設當 $n = k$ 時 $a_k = 3^k - 1$ 成立，則 $a_{k+1} = 3a_k + 2 = 3(3^k - 1) + 2 = 3^{k+1} - 3 + 2 = 3^{k+1} - 1$，由數學歸納法得證。"
    ]
  },
  {
    "id": "drill-matrix-0",
    "unitId": "matrix",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "二階矩陣乘向量",
    "prompt": "試計算矩陣與行向量的乘積 $\\begin{bmatrix} 1 & 2 \\\\ 3 & 0 \\end{bmatrix} \\begin{bmatrix} 4 \\\\ 5 \\end{bmatrix}$ 之結果為何？",
    "options": [
      "$\\begin{bmatrix} 12 \\\\ 14 \\end{bmatrix}$",
      "$\\begin{bmatrix} 14 \\\\ 12 \\end{bmatrix}$",
      "$\\begin{bmatrix} 4 \\\\ 15 \\end{bmatrix}$",
      "$\\begin{bmatrix} 10 \\\\ 15 \\end{bmatrix}$"
    ],
    "answerIndex": 1,
    "hint": "口訣「左列乘右行」：第一列 $(1, 2)$ 跟 $(4, 5)$ 做內積，第二列 $(3, 0)$ 跟 $(4, 5)$ 做內積！",
    "steps": [
      "上方元素：$1 \\times 4 + 2 \\times 5 = 4 + 10 = 14$。",
      "下方元素：$3 \\times 4 + 0 \\times 5 = 12 + 0 = 12$。",
      "故結果為 $\\begin{bmatrix} 14 \\\\ 12 \\end{bmatrix}$。"
    ]
  },
  {
    "id": "drill-matrix-1",
    "unitId": "matrix",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "二階方陣反矩陣計算",
    "prompt": "已知二階方陣 $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & 2 \\end{bmatrix}$，則其反方陣 $A^{-1}$ 為下列何者？",
    "options": [
      "$\\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix}$",
      "$\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}$",
      "$\\begin{bmatrix} -2 & 5 \\\\ 1 & -3 \\end{bmatrix}$",
      "$\\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$"
    ],
    "answerIndex": 0,
    "hint": "套用二階反方陣口訣「主對角線對調、副對角線變號，再除以行列式值 $\\det(A)$」。",
    "steps": [
      "步驟 1：先計算行列式值 $\\det(A) = 3 \\times 2 - 5 \\times 1 = 6 - 5 = 1 \\ne 0$，故反方陣存在。",
      "步驟 2：套用公式 $A^{-1} = \\frac{1}{\\det(A)} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix} = \\frac{1}{1} \\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix}$。",
      "步驟 3：乘回驗算 $AA^{-1} = \\begin{bmatrix} 3 & 5 \\\\ 1 & 2 \\end{bmatrix}\\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$，確認無誤。"
    ]
  },
  {
    "id": "drill-matrix-2",
    "unitId": "matrix",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "由旋轉後像點反推原點",
    "prompt": "坐標平面上，將點 $P(x, y)$ 以原點為中心逆時針旋轉 $60^\\circ$ 後得到點 $Q(-1, \\sqrt{3})$，則原本點 $P$ 的坐標為何？",
    "options": [
      "$(1, \\sqrt{3})$",
      "$(1, -\\sqrt{3})$",
      "$(\\sqrt{3}, 1)$",
      "$(-2, 0)$"
    ],
    "answerIndex": 0,
    "hint": "逆時針旋轉 $60^\\circ$ 的反變換即為「順時針旋轉 $60^\\circ$」，也就是代入旋轉角 $-60^\\circ$。",
    "steps": [
      "步驟 1：設旋轉矩陣 $R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$，題意滿足 $R(60^\\circ)P = Q$，故 $P = R(-60^\\circ)Q$。",
      "步驟 2：寫出 $R(-60^\\circ) = \\begin{bmatrix} \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\\\ -\\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\end{bmatrix}$。",
      "步驟 3：計算乘積 $P = \\begin{bmatrix} \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\\\ -\\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\end{bmatrix} \\begin{bmatrix} -1 \\\\ \\sqrt{3} \\end{bmatrix} = \\begin{bmatrix} -\\frac{1}{2} + \\frac{3}{2} \\\\ \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{2} \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ \\sqrt{3} \\end{bmatrix}$，即 $P(1, \\sqrt{3})$。"
    ]
  },
  {
    "id": "drill-matrix-3",
    "unitId": "matrix",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "外送平台轉移矩陣穩定態",
    "prompt": "某市有甲、乙兩家外送平台，每個月甲平台用戶有 $20\\%$ 轉向乙平台，乙平台用戶有 $30\\%$ 轉向甲平台，其餘均留守原平台。假設總用戶數固定不變，長期達到穩定狀態時，甲平台的市占率為何？",
    "options": [
      "$30\\%$",
      "$40\\%$",
      "$50\\%$",
      "$60\\%$"
    ],
    "answerIndex": 3,
    "hint": "先正確寫出每一行總和為 $1$ 的轉移矩陣，再由穩定狀態條件 $TX = X$ 列式求解。",
    "steps": [
      "步驟 1：寫出轉移矩陣 $T = \\begin{bmatrix} 0.8 & 0.3 \\\\ 0.2 & 0.7 \\end{bmatrix}$（第 1 行為甲留守與轉出比率，第 2 行為乙轉入與留守比率）。",
      "步驟 2：設穩定狀態下甲、乙市占率分別為 $p$ 與 $1-p$，滿足 $0.8p + 0.3(1 - p) = p$。",
      "步驟 3：展開化簡得 $0.5p + 0.3 = p \\implies 0.5p = 0.3 \\implies p = 0.6 = 60\\%$。"
    ]
  },
  {
    "id": "drill-matrix_shear-0",
    "unitId": "matrix_shear",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "伸縮矩陣對坐標的影響",
    "prompt": "將點 $P(2, 3)$ 經過伸縮矩陣 $A = \\begin{bmatrix} 3 & 0 \\\\ 0 & 2 \\end{bmatrix}$ 變換後，得到的新點坐標 $P'$ 為何？",
    "options": [
      "$(6, 3)$",
      "$(5, 5)$",
      "$(4, 9)$",
      "$(6, 6)$"
    ],
    "answerIndex": 3,
    "hint": "對角矩陣超級單純：$x$ 坐標乘以左上角 $3$，$y$ 坐標乘以右下角 $2$！",
    "steps": [
      "計算 $\\begin{bmatrix} 3 & 0 \\\\ 0 & 2 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix} = \\begin{bmatrix} 3 \\times 2 \\\\ 2 \\times 3 \\end{bmatrix} = \\begin{bmatrix} 6 \\\\ 6 \\end{bmatrix}$。",
      "故新點為 $(6, 6)$，代表水平拉長 $3$ 倍、鉛直拉長 $2$ 倍。"
    ]
  },
  {
    "id": "drill-matrix_shear-1",
    "unitId": "matrix_shear",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "沿 x 軸推移變換點坐標",
    "prompt": "設線性變換 $T$ 為沿 $x$ 軸方向推移 $y$ 坐標的 $3$ 倍，其對應矩陣為 $\\begin{bmatrix} 1 & 3 \\\\ 0 & 1 \\end{bmatrix}$，則點 $A(2, -4)$ 經此變換後的像點 $A'$ 坐標為何？",
    "options": [
      "$(-10, -4)$",
      "$(2, 2)$",
      "$(6, -4)$",
      "$(14, -4)$"
    ],
    "answerIndex": 0,
    "hint": "將推移矩陣左乘點 $A$ 的行向量，注意沿 $x$ 軸推移時 $y$ 坐標不會改變。",
    "steps": [
      "步驟 1：將點 $A(2, -4)$ 寫成行向量 $\\begin{bmatrix} 2 \\\\ -4 \\end{bmatrix}$。",
      "步驟 2：計算矩陣乘法：$\\begin{bmatrix} 1 & 3 \\\\ 0 & 1 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ -4 \\end{bmatrix} = \\begin{bmatrix} 1(2) + 3(-4) \\\\ 0(2) + 1(-4) \\end{bmatrix} = \\begin{bmatrix} -10 \\\\ -4 \\end{bmatrix}$。",
      "步驟 3：得像點坐標 $A'(-10, -4)$。"
    ]
  },
  {
    "id": "drill-matrix_shear-2",
    "unitId": "matrix_shear",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "伸縮與推移的複合順序陷阱",
    "prompt": "坐標平面上，將圖形先沿 $x$ 軸方向伸縮為 $2$ 倍、沿 $y$ 軸方向伸縮為 $3$ 倍，再沿 $y$ 軸方向推移 $x$ 坐標的 $4$ 倍。則此複合變換的對應矩陣為何？",
    "options": [
      "$\\begin{bmatrix} 2 & 0 \\\\ 8 & 3 \\end{bmatrix}$",
      "$\\begin{bmatrix} 2 & 0 \\\\ 12 & 3 \\end{bmatrix}$",
      "$\\begin{bmatrix} 2 & 8 \\\\ 0 & 3 \\end{bmatrix}$",
      "$\\begin{bmatrix} 2 & 12 \\\\ 0 & 3 \\end{bmatrix}$"
    ],
    "answerIndex": 0,
    "hint": "複合線性變換時，「先做」的矩陣放在右邊，「後做」的矩陣要從左邊乘上去！",
    "steps": [
      "步驟 1：先寫出伸縮矩陣 $S = \\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix}$，以及沿 $y$ 軸方向推移 $x$ 坐標 $4$ 倍的矩陣 $H = \\begin{bmatrix} 1 & 0 \\\\ 4 & 1 \\end{bmatrix}$。",
      "步驟 2：因先做 $S$ 再做 $H$，對向量 $v$ 作用為 $H(Sv) = (HS)v$，故複合矩陣為 $HS$。",
      "步驟 3：計算乘積 $HS = \\begin{bmatrix} 1 & 0 \\\\ 4 & 1 \\end{bmatrix}\\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix} = \\begin{bmatrix} 2 & 0 \\\\ 8 & 3 \\end{bmatrix}$。"
    ]
  },
  {
    "id": "drill-matrix_shear-3",
    "unitId": "matrix_shear",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "推移保面積與複合面積倍率",
    "prompt": "坐標平面上有一三角形 $\\triangle ABC$ 的面積為 $6$。若先將 $\\triangle ABC$ 經由矩陣 $M_1 = \\begin{bmatrix} 1 & k \\\\ 0 & 1 \\end{bmatrix}$ 進行推移變換，再經由矩陣 $M_2 = \\begin{bmatrix} 2 & -1 \\\\ 1 & 3 \\end{bmatrix}$ 進行線性變換，得到新的三角形 $\\triangle A'B'C'$。不論實數 $k$ 為何，新三角形 $\\triangle A'B'C'$ 的面積恆為何值？",
    "options": [
      "$24$",
      "$30$",
      "$36$",
      "$42$"
    ],
    "answerIndex": 3,
    "hint": "線性變換的面積放大倍率等於矩陣行列式的絕對值，且推移變換的行列式恆為 $1$。",
    "steps": [
      "步驟 1：計算推移矩陣行列式 $\\det(M_1) = 1 \\times 1 - k \\times 0 = 1$，可知推移變換不改變圖形面積。",
      "步驟 2：計算第二個變換的行列式 $\\det(M_2) = 2 \\times 3 - (-1) \\times 1 = 6 + 1 = 7$。",
      "步驟 3：複合變換的面積倍率為 $|\\det(M_2 M_1)| = |\\det(M_2)| \\cdot |\\det(M_1)| = 7 \\times 1 = 7$，故新面積為 $6 \\times 7 = 42$。"
    ]
  },
  {
    "id": "drill-num_expr-0",
    "unitId": "num_expr",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "絕對值的數線距離意義",
    "prompt": "試問滿足不等式 $|x - 3| \\le 2$ 的整數 $x$ 共有幾個？",
    "options": [
      "$6$ 個",
      "$5$ 個",
      "$4$ 個",
      "$3$ 個"
    ],
    "answerIndex": 1,
    "hint": "$|x - 3| \\le 2$ 的意思是「數線上到 $3$ 的距離不超過 $2$」，也就是 $3 - 2 \\le x \\le 3 + 2$！",
    "steps": [
      "去絕對值得到 $-2 \\le x - 3 \\le 2$，同加 $3$ 得 $1 \\le x \\le 5$。",
      "符合的整數為 $1, 2, 3, 4, 5$，共 $5$ 個。"
    ]
  },
  {
    "id": "drill-num_expr-1",
    "unitId": "num_expr",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "雙重根號化簡與正負判別",
    "prompt": "化簡雙重根號 $\\sqrt{8 - 2\\sqrt{15}}$ 之值為下列何者？",
    "options": [
      "$\\sqrt{5} - \\sqrt{3}$",
      "$\\sqrt{3} - \\sqrt{5}$",
      "$\\sqrt{5} + \\sqrt{3}$",
      "$2\\sqrt{2} - \\sqrt{15}$"
    ],
    "answerIndex": 0,
    "hint": "尋找兩數相加為 $8$、相乘為 $15$，開根號相減時務必確保結果為正數（大減小）。",
    "steps": [
      "步驟 1：觀察 $8 = 5 + 3$ 且 $15 = 5 \\times 3$，將根號內改寫為 $(\\sqrt{5})^2 - 2\\sqrt{5}\\sqrt{3} + (\\sqrt{3})^2$。",
      "步驟 2：配方得 $\\sqrt{(\\sqrt{5} - \\sqrt{3})^2} = |\\sqrt{5} - \\sqrt{3}|$。",
      "步驟 3：因 $\\sqrt{5} > \\sqrt{3}$，去絕對值後得 $\\sqrt{5} - \\sqrt{3}$。"
    ]
  },
  {
    "id": "drill-num_expr-2",
    "unitId": "num_expr",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "由解區間反推絕對值係數",
    "prompt": "已知實數 $x$ 的絕對值不等式 $|ax - 6| \\le b$ 的解為 $-1 \\le x \\le 5$，其中 $a > 0$，則數對 $(a, b)$ 為何？",
    "options": [
      "$(2, 6)$",
      "$(3, 6)$",
      "$(3, 9)$",
      "$(6, 9)$"
    ],
    "answerIndex": 2,
    "hint": "先找出區間 $[-1, 5]$ 的中心點與半徑，寫成 $|x - c| \\le r$ 的標準型再與原式比對係數。",
    "steps": [
      "步驟 1：區間 $-1 \\le x \\le 5$ 的中點為 $\\frac{-1 + 5}{2} = 2$，半徑為 $5 - 2 = 3$，故原解等價於 $|x - 2| \\le 3$。",
      "步驟 2：將題目 $|ax - 6| \\le b$（$a > 0$）同除以 $a$，改寫為 $\\left|x - \\frac{6}{a}\\right| \\le \\frac{b}{a}$。",
      "步驟 3：比對得 $\\frac{6}{a} = 2 \\implies a = 3$，且 $\\frac{b}{a} = 3 \\implies b = 9$，故數對為 $(3, 9)$。"
    ]
  },
  {
    "id": "drill-num_expr-3",
    "unitId": "num_expr",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "靠牆圍籬的算幾不等式極值",
    "prompt": "農夫想利用一面現成的長牆作為一邊，再用總長 $40$ 公尺的鐵絲網圍出一個靠牆的矩形菜園（兩側寬各 $x$ 公尺，對牆長為 $y$ 公尺，滿足 $2x + y = 40$）。則此矩形菜園所能圍出的最大面積為多少平方公尺？",
    "options": [
      "$100$",
      "$160$",
      "$200$",
      "$400$"
    ],
    "answerIndex": 2,
    "hint": "對兩正數 $2x$ 與 $y$ 使用算幾不等式 $\\frac{2x + y}{2} \\ge \\sqrt{2xy}$，即可直接得出面積 $xy$ 的上限。",
    "steps": [
      "步驟 1：因 $x > 0, y > 0$ 且 $2x + y = 40$，對 $2x$ 與 $y$ 套用算幾不等式：$\\frac{2x + y}{2} \\ge \\sqrt{(2x)(y)}$。",
      "步驟 2：代入 $2x + y = 40$ 得 $20 \\ge \\sqrt{2xy}$，兩邊平方得 $400 \\ge 2xy \\implies xy \\le 200$。",
      "步驟 3：等號成立於 $2x = y = 20$（即 $x = 10, y = 20$），故最大面積為 $200$ 平方公尺。"
    ]
  },
  {
    "id": "drill-comb-0",
    "unitId": "comb",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "基本組合數 C(n, k)",
    "prompt": "班上有 $5$ 位候選人，要從中選出 $2$ 位擔任值日生（兩人職務相同、不計順序），請問共有幾種選法？",
    "options": [
      "$10$ 種",
      "$7$ 種",
      "$20$ 種",
      "$25$ 種"
    ],
    "answerIndex": 0,
    "hint": "「不計順序」就用組合 $C^5_2 = \\frac{5 \\times 4}{2 \\times 1}$！",
    "steps": [
      "從 $5$ 人中任選 $2$ 人且不計順序，方法數為 $C^5_2$。",
      "計算得 $\\frac{5 \\times 4}{2 \\times 1} = 10$ 種。"
    ]
  },
  {
    "id": "drill-comb-1",
    "unitId": "comb",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "相鄰排列的捆綁法計算",
    "prompt": "甲、乙、丙、丁、戊共 $5$ 人排成一列合照，若規定甲、乙兩人必須相鄰，則共有幾種不同的排法？",
    "options": [
      "$24$",
      "$48$",
      "$60$",
      "$96$"
    ],
    "answerIndex": 1,
    "hint": "將必須相鄰的甲、乙綁成一個整體與其餘 $3$ 人排列，別忘了甲、乙兩人內部還可以左右互換。",
    "steps": [
      "步驟 1：將甲、乙綁成 $1$ 個單位，連同丙、丁、戊共 $4$ 個單位進行直線排列，有 $4! = 24$ 種。",
      "步驟 2：甲、乙兩人在綁定單位內可互換順序，有 $2! = 2$ 種。",
      "步驟 3：依乘法原理，總排法為 $24 \\times 2 = 48$ 種。"
    ]
  },
  {
    "id": "drill-comb-2",
    "unitId": "comb",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "含下界限制的整數解個數",
    "prompt": "方程式 $x + y + z = 10$ 中，滿足 $x \\ge 1, y \\ge 2, z \\ge 0$ 的整數解 $(x, y, z)$ 共有幾組？",
    "options": [
      "$28$",
      "$36$",
      "$45$",
      "$66$"
    ],
    "answerIndex": 1,
    "hint": "先將每個變數預先分走其下界數量，轉化為標準的非負整數解問題再用重複組合 $H$ 求解。",
    "steps": [
      "步驟 1：令 $x' = x - 1 \\ge 0$，$y' = y - 2 \\ge 0$，$z' = z \\ge 0$。",
      "步驟 2：原方程式轉化為 $x' + y' + z' = 10 - 1 - 2 = 7$，求非負整數解組數。",
      "步驟 3：套用重複組合公式得 $H_7^3 = C_7^{3+7-1} = C_7^9 = C_2^9 = \\frac{9 \\times 8}{2} = 36$ 組。"
    ]
  },
  {
    "id": "drill-comb-3",
    "unitId": "comb",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "門禁卡恰一人拿對的錯排",
    "prompt": "某社團有 $4$ 位不同幹部，要將 $4$ 張寫有各自姓名的門禁卡隨機發還給這 $4$ 人（每人恰得 $1$ 張）。若要求「恰有 $1$ 人拿到自己的門禁卡，其餘 $3$ 人都拿到別人的門禁卡」，共有幾種不同的發法？",
    "options": [
      "$2$",
      "$4$",
      "$6$",
      "$8$"
    ],
    "answerIndex": 3,
    "hint": "分成兩步驟：先選出哪 $1$ 人拿到自己的卡片，再計算剩下 $3$ 人「全部拿錯」（錯排數 $D_3$）的方法數。",
    "steps": [
      "步驟 1：從 $4$ 位幹部中選出 $1$ 人拿到自己的門禁卡，方法數為 $C_1^4 = 4$ 種。",
      "步驟 2：剩餘 $3$ 人必須全部拿錯，以排容原理計算 $3$ 人錯排數 $D_3 = 3! - C_1^3 \\cdot 2! + C_2^3 \\cdot 1! - C_3^3 \\cdot 0! = 6 - 6 + 3 - 1 = 2$ 種。",
      "步驟 3：由乘法原理，符合條件的總發法為 $4 \\times 2 = 8$ 種。"
    ]
  },
  {
    "id": "drill-binomial-0",
    "unitId": "binomial",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "二項式係數總和",
    "prompt": "試求 $(1 + x)^4$ 展開後，所有項的係數總和（即 $C^4_0 + C^4_1 + C^4_2 + C^4_3 + C^4_4$）為何？",
    "options": [
      "$16$",
      "$32$",
      "$15$",
      "$8$"
    ],
    "answerIndex": 0,
    "hint": "求多項式係數總和的萬用神招：直接把 $x = 1$ 代進去！",
    "steps": [
      "將 $x = 1$ 代入 $(1 + x)^4$，即得係數總和 $(1 + 1)^4 = 2^4 = 16$。",
      "驗算：$1 + 4 + 6 + 4 + 1 = 16$，完全正確！"
    ]
  },
  {
    "id": "drill-binomial-1",
    "unitId": "binomial",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "二項展開指定次方項係數",
    "prompt": "在 $(x + 2)^5$ 的展開式中，$x^3$ 項的係數為何？",
    "options": [
      "$10$",
      "$20$",
      "$40$",
      "$80$"
    ],
    "answerIndex": 2,
    "hint": "寫出二項式定理一般項 $C_r^5 x^{5-r} 2^r$，求出對應 $x^3$ 的 $r$ 值並乘上 $2^r$。",
    "steps": [
      "步驟 1：$(x + 2)^5$ 的一般項為 $C_r^5 x^{5-r} \\cdot 2^r$。",
      "步驟 2：欲求 $x^3$ 項，令 $5 - r = 3 \\implies r = 2$。",
      "步驟 3：代入得係數為 $C_2^5 \\cdot 2^2 = 10 \\times 4 = 40$。"
    ]
  },
  {
    "id": "drill-binomial-2",
    "unitId": "binomial",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "含負指數項的常數項求解",
    "prompt": "在 $\\left(2x - \\frac{1}{x^2}\\right)^6$ 的展開式中，常數項為何？",
    "options": [
      "$-240$",
      "$160$",
      "$240$",
      "$480$"
    ],
    "answerIndex": 2,
    "hint": "將 $-\\frac{1}{x^2}$ 寫成 $(-1)x^{-2}$，列出一般項後令 $x$ 的總指數等於 $0$，並留意負號的偶次方。",
    "steps": [
      "步驟 1：寫出展開式的一般項：$C_r^6 (2x)^{6-r} (-x^{-2})^r = C_r^6 \\cdot 2^{6-r} \\cdot (-1)^r \\cdot x^{6-3r}$。",
      "步驟 2：常數項即 $x$ 的次方為 $0$，令 $6 - 3r = 0 \\implies r = 2$。",
      "步驟 3：代入 $r = 2$ 得常數項為 $C_2^6 \\cdot 2^4 \\cdot (-1)^2 = 15 \\times 16 \\times 1 = 240$。"
    ]
  },
  {
    "id": "drill-binomial-3",
    "unitId": "binomial",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "二項式定理求高次方餘數",
    "prompt": "利用二項式定理求 $11^{10}$ 除以 $100$ 的餘數為何？",
    "options": [
      "$1$",
      "$11$",
      "$21$",
      "$91$"
    ],
    "answerIndex": 0,
    "hint": "將 $11^{10}$ 拆解成 $(10 + 1)^{10}$ 展開，所有含 $10^2$ 以上次方的項都能被 $100$ 整除。",
    "steps": [
      "步驟 1：將 $11^{10}$ 寫為 $(1 + 10)^{10} = C_0^{10} + C_1^{10} \\cdot 10 + C_2^{10} \\cdot 10^2 + \\cdots + C_{10}^{10} \\cdot 10^{10}$。",
      "步驟 2：從第 $3$ 項 $C_2^{10} \\cdot 10^2$ 起，每一項皆含有因數 $100$，因此除以 $100$ 的餘數僅由前兩項決定。",
      "步驟 3：計算前兩項之和：$C_0^{10} + C_1^{10} \\cdot 10 = 1 + 10 \\times 10 = 101$，$101$ 除以 $100$ 的餘數為 $1$。"
    ]
  },
  {
    "id": "drill-prob-0",
    "unitId": "prob",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "擲骰子的古典機率",
    "prompt": "投擲一顆公正的六面骰子一次，試問出現點數為「偶數」的機率為何？",
    "options": [
      "$\\frac{2}{3}$",
      "$\\frac{1}{3}$",
      "$\\frac{1}{6}$",
      "$\\frac{1}{2}$"
    ],
    "answerIndex": 3,
    "hint": "所有可能點數有 $1, 2, 3, 4, 5, 6$ 共 $6$ 種，數數看其中有幾個偶數！",
    "steps": [
      "樣本空間有 $6$ 種等可能結果，其中偶數點數為 $\\{2, 4, 6\\}$ 共 $3$ 種。",
      "故機率為 $\\frac{3}{6} = \\frac{1}{2}$。"
    ]
  },
  {
    "id": "drill-prob-1",
    "unitId": "prob",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "已知點數和的骰子條件機率",
    "prompt": "投擲兩顆公正的六面骰子一次，已知兩顆骰子的點數和為 $8$，則在此條件下「至少有一顆骰子出現 $5$ 點」的機率為何？",
    "options": [
      "$\\frac{1}{5}$",
      "$\\frac{2}{5}$",
      "$\\frac{1}{3}$",
      "$\\frac{2}{3}$"
    ],
    "answerIndex": 1,
    "hint": "先縮小樣本空間，列出所有點數和為 $8$ 的有序數對（注意 $(3,5)$ 與 $(5,3)$ 算兩種），再數其中含 $5$ 點的個數。",
    "steps": [
      "步驟 1：點數和為 $8$ 的所有可能有序數對為 $(2,6), (3,5), (4,4), (5,3), (6,2)$，共 $5$ 種等可能結果。",
      "步驟 2：在這 $5$ 種結果中，至少有一顆出現 $5$ 點者為 $(3,5)$ 與 $(5,3)$，共 $2$ 種。",
      "步驟 3：所求條件機率為 $\\frac{2}{5}$。"
    ]
  },
  {
    "id": "drill-prob-2",
    "unitId": "prob",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "快篩陽性與貝氏定理反推",
    "prompt": "某地區人口中患有某疾病的比率為 $10\\%$。今使用一快篩試劑進行檢測：若受檢者確實患病，呈現陽性的機率為 $90\\%$；若受檢者未患病，呈現陽性（偽陽性）的機率為 $10\\%$。今隨機抽檢一人，結果呈現陽性，則此人「確實患病」的機率為何？",
    "options": [
      "$\\frac{1}{10}$",
      "$\\frac{1}{2}$",
      "$\\frac{9}{10}$",
      "$\\frac{9}{11}$"
    ],
    "answerIndex": 1,
    "hint": "畫出樹狀圖，分母必須包含「真陽性」與「偽陽性」兩條路徑的機率總和。",
    "steps": [
      "步驟 1：計算真陽性機率：$P(\\text{患病且陽性}) = 0.1 \\times 0.9 = 0.09$。",
      "步驟 2：計算偽陽性機率：$P(\\text{未患病且陽性}) = 0.9 \\times 0.1 = 0.09$，故總陽性機率為 $0.09 + 0.09 = 0.18$。",
      "步驟 3：由貝氏定理得 $P(\\text{患病} \\mid \\text{陽性}) = \\frac{0.09}{0.18} = \\frac{1}{2}$。"
    ]
  },
  {
    "id": "drill-prob-3",
    "unitId": "prob",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "抽球遊戲的獎金期望值",
    "prompt": "袋中有 $3$ 顆紅球與 $5$ 顆白球，每球被抽中的機會均等。今自袋中一次隨機取出 $2$ 顆球，規定每抽中 $1$ 顆紅球可得獎金 $120$ 元（白球無獎金）。則玩一次此遊戲所得獎金的期望值為多少元？",
    "options": [
      "$45$ 元",
      "$60$ 元",
      "$75$ 元",
      "$90$ 元"
    ],
    "answerIndex": 3,
    "hint": "可用組合計算抽中 $0, 1, 2$ 顆紅球的機率分佈，或更快利用「期望值的線性性質」乘上單球抽中紅球的機率。",
    "steps": [
      "步驟 1：計算抽中 $1$ 顆與 $2$ 顆紅球的機率：$P(1\\text{紅}) = \\frac{C_1^3 C_1^5}{C_2^8} = \\frac{15}{28}$，$P(2\\text{紅}) = \\frac{C_2^3}{C_2^8} = \\frac{3}{28}$。",
      "步驟 2：計算抽中紅球數量的期望值：$E(X) = 1 \\times \\frac{15}{28} + 2 \\times \\frac{3}{28} = \\frac{21}{28} = \\frac{3}{4}$ 顆（亦可直接由 $2 \\times \\frac{3}{8} = \\frac{3}{4}$ 得出）。",
      "步驟 3：獎金期望值為 $120 \\times \\frac{3}{4} = 90$ 元。"
    ]
  },
  {
    "id": "drill-stats-0",
    "unitId": "stats",
    "level": 0,
    "levelTag": "Lv.0 觀念暖身",
    "title": "全班統一加分對平均與標準差的影響",
    "prompt": "某次數學小考全班平均為 $60$ 分、標準差為 $10$ 分。老師決定幫全班每個人都「加 $5$ 分」，則調分後的新平均與新標準差分別為何？",
    "options": [
      "平均 $65$ 分，標準差 $15$ 分",
      "平均 $60$ 分，標準差 $10$ 分",
      "平均 $65$ 分，標準差 $10$ 分",
      "平均 $65$ 分，標準差 $5$ 分"
    ],
    "answerIndex": 2,
    "hint": "全班一起往右平移 $5$ 分，平均會跟著加 $5$，但大家彼此之間的「分散程度（標準差）」完全沒變喔！",
    "steps": [
      "由線性轉換性質（$y = x + 5$）：新平均 $\\mu_y = 60 + 5 = 65$ 分。",
      "加減常數不改變數據離散程度，故新標準差維持 $\\sigma_y = 10$ 分。"
    ]
  },
  {
    "id": "drill-stats-1",
    "unitId": "stats",
    "level": 1,
    "levelTag": "Lv.1 基礎直球",
    "title": "線性調分後的平均與標準差",
    "prompt": "某班數學段考的原始成績平均數為 $55$ 分，標準差為 $8$ 分。老師決定將每位同學的原始成績 $x$ 依公式 $y = 1.2x + 10$ 進行調整，則調整後全班成績的平均數與標準差分別為何？",
    "options": [
      "平均數 $76$ 分、標準差 $9.6$ 分",
      "平均數 $76$ 分、標準差 $19.6$ 分",
      "平均數 $66$ 分、標準差 $9.6$ 分",
      "平均數 $76$ 分、標準差 $8$ 分"
    ],
    "answerIndex": 0,
    "hint": "資料做線性變換 $y = ax + b$ 時，平均數受伸縮與平移影響，但標準差只受倍率 $|a|$ 影響、不受平移 $+b$ 影響。",
    "steps": [
      "步驟 1：計算調整後平均數：$\\mu_y = 1.2\\mu_x + 10 = 1.2 \\times 55 + 10 = 66 + 10 = 76$ 分。",
      "步驟 2：計算調整後標準差：$\\sigma_y = |1.2|\\sigma_x = 1.2 \\times 8 = 9.6$ 分。",
      "步驟 3：故調整後平均數為 $76$ 分、標準差為 $9.6$ 分。"
    ]
  },
  {
    "id": "drill-stats-2",
    "unitId": "stats",
    "level": 2,
    "levelTag": "Lv.2 條件變形",
    "title": "負倍率線性轉換與相關係數",
    "prompt": "已知兩組數據 $(x_i, y_i)$ 的相關係數為 $r_{xy} = 0.6$。若將資料線性轉換為 $u_i = -2x_i + 5$ 與 $v_i = 3y_i - 1$，則新數據 $(u_i, v_i)$ 的相關係數 $r_{uv}$ 為何？",
    "options": [
      "$-0.6$",
      "$0.6$",
      "$-1.2$",
      "$-3.6$"
    ],
    "answerIndex": 0,
    "hint": "相關係數不受平移與倍率大小影響，只看兩個線性變換斜率 $a, c$ 的乘積正負號（同號不變、異號變號）。",
    "steps": [
      "步驟 1：令 $u_i = ax_i + b$ 與 $v_i = cy_i + d$，對應得 $a = -2 < 0$ 與 $c = 3 > 0$。",
      "步驟 2：套用相關係數性質 $r_{uv} = \\frac{ac}{|ac|} r_{xy}$，因 $a, c$ 異號，故 $\\frac{ac}{|ac|} = -1$。",
      "步驟 3：計算得 $r_{uv} = -r_{xy} = -0.6$。"
    ]
  },
  {
    "id": "drill-stats-3",
    "unitId": "stats",
    "level": 3,
    "levelTag": "Lv.3 跨單元整合",
    "title": "迴歸直線斜率與體脂率預測",
    "prompt": "某研究調查受試者的每日運動時間 $x$（小時）與體脂率 $y$（$\\%$），測得平均數 $\\mu_x = 1.5$、$\\mu_y = 22$，標準差 $\\sigma_x = 0.5$、$\\sigma_y = 4$，且 $x$ 與 $y$ 的相關係數 $r = -0.75$。利用 $y$ 對 $x$ 的最適直線（迴歸直線），預測每日運動 $2.5$ 小時者的體脂率為何？",
    "options": [
      "$14\\%$",
      "$16\\%$",
      "$18\\%$",
      "$28\\%$"
    ],
    "answerIndex": 1,
    "hint": "迴歸直線必通過資料重心 $(\\mu_x, \\mu_y)$，且斜率公式為 $m = r \\cdot \\frac{\\sigma_y}{\\sigma_x}$。",
    "steps": [
      "步驟 1：計算 $y$ 對 $x$ 的迴歸直線斜率：$m = r \\cdot \\frac{\\sigma_y}{\\sigma_x} = (-0.75) \\times \\frac{4}{0.5} = -0.75 \\times 8 = -6$。",
      "步驟 2：因迴歸直線必過重心 $(\\mu_x, \\mu_y) = (1.5, 22)$，點斜式為 $y - 22 = -6(x - 1.5)$。",
      "步驟 3：代入 $x = 2.5$ 得 $y = 22 - 6(2.5 - 1.5) = 22 - 6 = 16$，即預測體脂率為 $16\\%$。"
    ]
  }
];
