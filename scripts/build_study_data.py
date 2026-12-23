import os
import re
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

UNIT_MAP = {
    "三角比與三角函數": "trig",
    "三角比與週期模型": "trig",
    "直線與圓": "line_circle",
    "平面向量": "vec2d",
    "空間向量": "vec3d",
    "空間中的平面與直線": "space_geom",
    "空間概念": "space_geom",
    "經緯度／球面幾何": "sphere_geo",
    "多項式函數": "poly",
    "指數與對數": "exp_log",
    "按比例成長": "exp_log",
    "數列與級數": "seq",
    "矩陣與線性變換": "matrix",
    "矩陣的應用": "matrix",
    "數與式": "num_expr",
    "排列組合": "comb",
    "機率與條件機率": "prob",
    "機率與條件機率／貝氏定理": "prob",
    "數據分析": "stats",
    "單點透視": "perspective_conic",
    "圓錐截痕": "perspective_conic",
    "平面上的比例": "perspective_conic",
}

# Mapping for Private Use Area (Symbol / MT Extra / MathType) & CJK compatibility characters from CEEC PDFs
SYMBOL_REPLACEMENTS = {
    "\uf03d": "=",
    "\uf02d": "−",
    "\uf02b": "+",
    "\uf03c": "<",
    "\uf03e": ">",
    "\uf0a3": "≤",
    "\uf0b3": "≥",
    "\uf0b9": "≠",
    "\uf0bb": "≈",
    "\uf0b0": "°",
    "\uf0b4": "×",
    "\uf0d7": "·",
    "\uf0d0": "∠",
    "\uf044": "△",
    "\uf047": "Γ",
    "\uf057": "Ω",
    "\uf061": "α",
    "\uf062": "β",
    "\uf067": "γ",
    "\uf06d": "μ",
    "\uf070": "π",
    "\uf071": "θ",
    "\uf073": "σ",
    "\uf0ce": "∈",
    "\uf0a2": "′",
    "\uf07b": "{",
    "\uf04b": "…",
    "\uf04c": "…",
    "\uf076": "",   # MathType vector arrow overlay artifact
    "\uf086": "",   # MathType vector arrow overlay artifact
    # Tall brackets/parens/braces from Symbol font (F0E6-F0FB) & Apple/PDF PUA (F8EB-F8FB)
    "\uf0e6": "(", "\uf0e7": "", "\uf0e8": "",
    "\uf0f6": ")", "\uf0f7": "", "\uf0f8": "",
    "\uf0e9": "[", "\uf0ea": "", "\uf0eb": "",
    "\uf0f9": "]", "\uf0fa": "", "\uf0fb": "",
    "\uf0ec": "{", "\uf0ed": "", "\uf0ee": "", "\uf0ef": "",
    "\uf8eb": "(", "\uf8ec": "", "\uf8ed": "",
    "\uf8f6": ")", "\uf8f7": "", "\uf8f8": "",
    "\uf8ee": "[", "\uf8ef": "", "\uf8f0": "",
    "\uf8f9": "]", "\uf8fa": "", "\uf8fb": "",
    # CJK compatibility ideographs & misc
    "\uf91d": "欄",
    "\uf9b4": "領",
    "\ufe30": "：",
    "\u2206": "△",
}

def clean_pdf_text(text):
    for bad, good in SYMBOL_REPLACEMENTS.items():
        text = text.replace(bad, good)
    # Remove any remaining private-use characters (U+E000–U+F8FF)
    text = re.sub(r'[\uE000-\uF8FF]', '', text)
    # Clean fill-in blank circles like ○13-1 -> [13-1]
    text = re.sub(r'○\s*(\d+-\d+)', r'[\1]', text)
    text = text.replace('○', '□')
    # Collapse excessive spaces inside lines while preserving newlines
    lines = []
    for ln in text.splitlines():
        s = re.sub(r'[ \t]{2,}', ' ', ln).strip()
        if not s:
            continue
        # Filter residual exam boilerplate lines
        if re.search(r'請記得在答題卷簽名|以正楷簽全名|考科$|共\s*\d+\s*頁|第\s*\d+\s*頁', s):
            continue
        lines.append(s)
    return "\n".join(lines)

UNITS = [
    {
        "id": "trig",
        "name": "三角比與三角函數",
        "module": "幾何與三角",
        "scopeA": True,
        "scopeB": True,
        "tagA": "第一主力 (16%)",
        "tagB": "週期模型核心 (8%)",
        "exclusiveB": False,
        "summary": "數 A 歷年第一大主力（佔 16%），數 B 則聚焦於直角三角形測量與正弦週期性數學模型。",
        "formulas": [
            r"正弦定理：\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}=2R",
            r"餘弦定理：c^2 = a^2 + b^2 - 2ab\cos C \iff \cos C = \frac{a^2+b^2-c^2}{2ab}",
            r"和角與二倍角（數A）：\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta,\quad \cos 2\theta = 2\cos^2\theta-1 = 1-2\sin^2\theta",
            r"正餘弦疊合（數A）：a\sin x + b\cos x = \sqrt{a^2+b^2}\sin(x+\phi)",
            r"週期函數模型：y = a\sin(bx)+c \implies \text{振幅 } |a|,\ \text{週期 } \frac{2\pi}{|b|}",
            r"弧度與扇形：180^\circ = \pi,\quad 弧長\ s=r\theta,\quad 面積\ A=\frac{1}{2}r^2\theta"
        ],
        "sop": [
            "看到「圓內接四邊形」→ 立刻利用對角互補（cos 互為相反數）對公共對角線列兩次餘弦定理。",
            "看到「y = sin(kx) 或 cos(kx) 與直線交點」→ 先畫草圖，利用對稱軸（極值處）與對稱中心（零點處）快速求 x 坐標和。",
            "看到「測高、俯角、斜角」→ 畫出直角三角形，優先檢查是否出現 15°、30°、45°、60°、75° 或餘弦定理邊角條件。"
        ],
        "traps": [
            "弳度（弧度）與角度混用：計算扇形弧長與面積時，角 θ 必須換成弳度！",
            "多選題考廣義角誘導公式（如 sin(π−x)、cos(π/2+x)）時，務必用象限正負號「ASTC」雙重驗證。"
        ]
    },
    {
        "id": "line_circle",
        "name": "直線與圓",
        "module": "幾何與三角",
        "scopeA": True,
        "scopeB": True,
        "tagA": "第二主力 (13%)",
        "tagB": "穩定高頻 (8%)",
        "exclusiveB": False,
        "summary": "解析幾何的基石，近年（114–115）出題比重明顯升溫，常與二元一次不等式、向量、多項式跨單元結合。",
        "formulas": [
            r"點到直線距離：d(P,L)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}};\quad 兩平行線距\ d=\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}",
            r"圓標準式：(x-h)^2+(y-k)^2=r^2,\quad 弦長 = 2\sqrt{r^2-d^2}",
            r"直線與圓位置關係：d<r\ (\text{相交}),\ d=r\ (\text{相切}),\ d>r\ (\text{相離})",
            r"圓心幾何性質：\text{圓心必在任意弦的中垂線上；圓心到切點連線垂直於切線}"
        ],
        "sop": [
            "看到「求圓方程式」→ 先找圓心（弦中垂線交點或與兩軸相切條件 |h|=|k|=r），再算半徑。",
            "看到「半平面、區域面積、同側／異側」→ 代入原點 (0,0) 或測試點判斷不等式符號，畫出邊界交點。",
            "看到「過定點直線與線段／長方形／圓相交」→ 畫圖抓臨界斜率（端點斜率或切線斜率）。"
        ],
        "traps": [
            "求「使 △ABP 為等腰的點 P 個數」時，必須分三類（PA=PB、AB=AP、BA=BP）並扣除三點共線！",
            "忘記檢查垂直線（斜率不存在，x = k）是否也是切線或符合條件的直線。"
        ]
    },
    {
        "id": "vec2d",
        "name": "平面向量",
        "module": "幾何與三角",
        "scopeA": True,
        "scopeB": True,
        "tagA": "每年必考 (5%+副考點)",
        "tagB": "穩定必考 (7%)",
        "exclusiveB": False,
        "summary": "每年至少 1 題主考題，更是解決幾何角度、面積比、垂直與線性組合的萬用工具。",
        "formulas": [
            r"內積定義：\vec{u}\cdot\vec{v} = |\vec{u}||\vec{v}|\cos\theta = x_1x_2+y_1y_2",
            r"垂直充要條件：\vec{u}\perp\vec{v} \iff \vec{u}\cdot\vec{v}=0;\quad (x,y)\ \text{逆時針轉 }90^\circ \text{ 為 } (-y,x)",
            r"分點公式：\overrightarrow{OP} = \frac{n}{m+n}\overrightarrow{OA}+\frac{m}{m+n}\overrightarrow{OB}\ (\text{三點共線係數和為 }1)",
            r"弦長轉內積：|\overrightarrow{OA}-\overrightarrow{OB}|^2 = |\overrightarrow{OA}|^2+|\overrightarrow{OB}|^2-2\overrightarrow{OA}\cdot\overrightarrow{OB}",
            r"正射影（數A）：\text{proj}_{\vec{b}}\vec{a} = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b}"
        ],
        "sop": [
            "看到「兩向量垂直」→ 直接列內積為 0；看到「求夾角」→ 算 cos θ = (u·v)/(|u||v|)。",
            "看到「平行四邊形或三角形內部點」→ 轉成線性組合 αu + βv，檢查 0≤α,β≤1 或 α+β≤1。",
            "幾何圖形有直角、正方形、正六邊形或梯形時 → 果斷建立直角坐標系直接算向量分量！"
        ],
        "traps": [
            "向量夾角必須「起點重合」！若頭尾相接（如 AB 與 BC），夾角是內角的補角（180°−B）。",
            "正射影長要加絕對值 |a·b|/|b|，不可漏掉負號處理。"
        ]
    },
    {
        "id": "det_cramer",
        "name": "二階行列式與克拉瑪公式",
        "module": "幾何與三角",
        "scopeA": True,
        "scopeB": False,
        "tagA": "課綱內防雷 (0題)",
        "tagB": "非數B範圍",
        "exclusiveB": False,
        "summary": "屬於 108 課綱數 A「平面向量」單元內之獨立主題，111–115 學測尚未單獨命題（0 題），但常作面積與方程組解判定工具。",
        "formulas": [
            r"平行四邊形面積：\text{由 }\vec{u}=(a,b),\vec{v}=(c,d)\text{ 所張面積} = \left|\det\begin{bmatrix}a&b\\c&d\end{bmatrix}\right| = |ad-bc|",
            r"克拉瑪公式：\Delta=\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix},\ x=\frac{\Delta_x}{\Delta},\ y=\frac{\Delta_y}{\Delta}\ (\Delta\neq 0)",
            r"解的幾何判別：\Delta\neq 0\text{ 唯一解}；\Delta=\Delta_x=\Delta_y=0\text{ 無窮多解（重合）}；\Delta=0\text{ 且 }\Delta_x,\Delta_y\text{ 不全為 }0\text{ 無解（平行）}"
        ],
        "sop": [
            "看到「含參數 k 的二元一次方程組討論無解／無窮多解」→ 先令 Δ = 0 求出 k，再代回檢查兩直線是平行還是重合。",
            "看到「已知坐標求三角形面積」→ 用 ½|ad − bc| 比海龍公式快十倍。"
        ],
        "traps": [
            "Δ = 0 不一定代表無解，必須再檢驗 Δ_x、Δ_y 是否同時為 0。"
        ]
    },
    {
        "id": "vec3d",
        "name": "空間向量（數 A 核心）",
        "module": "幾何與三角",
        "scopeA": True,
        "scopeB": False,
        "tagA": "高頻壓軸 (8%)",
        "tagB": "非數B範圍",
        "exclusiveB": False,
        "summary": "數 A 高鑑別度核心！外積求面積與法向量、混合積（三階行列式）求體積，115 學測更直接作為壓軸混合題。",
        "formulas": [
            r"外積長度與面積：|\vec{u}\times\vec{v}| = |\vec{u}||\vec{v}|\sin\theta = \text{平行四邊形面積}",
            r"平行六面體體積：V = |(\vec{u}\times\vec{v})\cdot\vec{w}| = \left|\det\begin{bmatrix}\vec{u}\\\vec{v}\\\vec{w}\end{bmatrix}\right|",
            r"四面體體積：V_{\text{四面體}} = \frac{1}{6}|(\vec{u}\times\vec{v})\cdot\vec{w}|",
            r"右手定則：\vec{u}\times\vec{v} = -(\vec{v}\times\vec{u}),\quad \text{同時垂直於 }\vec{u}\text{ 與 }\vec{v}"
        ],
        "sop": [
            "看到「平行四邊形面積、同時垂直兩向量的法向量」→ 立刻算外積 u × v。",
            "看到「平行六面體最大體積」→ 體積 = 底面積 × 高，固定底面後找與法向量內積絕對值最大的向量。",
            "遇到正立方體／長方體空間幾何題 → 設一頂點為原點 (0,0,0) 坐標化，所有角度距離瞬間變代數運算。"
        ],
        "traps": [
            "外積不滿足交換律（u×v 與 v×u 方向相反），判斷象限或正負軸方向務必用右手定則確認。",
            "計算四面體體積別忘記乘上 1/6（三角錐體積 = 1/3 × 底面積 × 高，而底三角形是平行四邊形的 1/2）。"
        ]
    },
    {
        "id": "space_geom",
        "name": "空間中的平面、直線與立體幾何",
        "module": "幾何與三角",
        "scopeA": True,
        "scopeB": True,
        "tagA": "必考主力 (7%)",
        "tagB": "空間概念 (4%)",
        "exclusiveB": False,
        "summary": "數 A 考平面點法式、點到平面距離、投影與歪斜線；數 B 則重三垂線定理、牆角直角四面體與等體積法求高。",
        "formulas": [
            r"平面點法式：a(x-x_0)+b(y-y_0)+c(z-z_0)=0,\quad \text{法向量 }\vec{n}=(a,b,c)",
            r"點到平面距離：d(P,E)=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}",
            r"兩平面夾角：\cos\theta = \frac{|\vec{n}_1\cdot\vec{n}_2|}{|\vec{n}_1||\vec{n}_2|};\quad \text{兩平面垂直}\iff \vec{n}_1\cdot\vec{n}_2=0",
            r"三垂線定理與等體積法：V = \frac{1}{3}A_{\text{底}}h \implies h = \frac{3V}{A_{\text{底}}}"
        ],
        "sop": [
            "求「過點且垂直已知平面」或「過三點之平面」→ 先用外積找法向量 n，再代點寫點法式。",
            "求「四面體頂點到底面的高」（尤其數 B 混合題）→ 優先用「等體積法」：找兩兩垂直的三稜算體積，再除以斜底面積！",
            "求「空間中點到直線距離／歪斜線距」→ 用參數式寫動點，令連線垂直方向向量（內積=0）。"
        ],
        "traps": [
            "兩平面夾角有銳角與鈍角，若題目問銳夾角記得對法向量內積取絕對值。",
            "點到平面距離公式分母是 √(a²+b²+c²)，常有考生漏平方或漏開根號。"
        ]
    },
    {
        "id": "sphere_geo",
        "name": "經緯度與球面幾何（數 B 專屬）",
        "module": "數 B 專屬必拿",
        "scopeA": False,
        "scopeB": True,
        "tagA": "非數A範圍",
        "tagB": "連5年必考！(5%)",
        "exclusiveB": True,
        "summary": "數學 B 確定性最高的必考單元！111–115 連續 5 年每年精準出 1 題，掌握 2 個核心公式就能穩拿 5 分。",
        "formulas": [
            r"緯線圓半徑：\text{北／南緯 }\theta\ \text{之緯線半徑 } r_\theta = R\cos\theta\quad (\text{如北緯 }60^\circ\text{ 為赤道一半})",
            r"同經線大圓弧長：s = R\cdot \Delta\phi\ (\text{緯度差換算為弳度})",
            r"對向經線（經度差 180^\circ）經北極點大圓夾角：\Delta\theta = (90^\circ-\phi_1)+(90^\circ-\phi_2)",
            r"球面兩點最短路徑：\text{必沿通過兩點與球心之「大圓劣弧」，而非沿緯線！}"
        ],
        "sop": [
            "看到「沿緯線航行、比較兩船經度變化」→ 立刻寫出緯線半徑 r = R cos θ，同距離時經度變化與 1/cos θ 成正比。",
            "看到「最短航線／大圓弧長」→ 畫出包含球心與兩點的剖面圓，算出球心角（同經線直接減緯度；對向經線繞過極點加餘角）。"
        ],
        "traps": [
            "沿著北緯 60° 飛行不是最短路徑！除非在赤道上，否則緯線是小圓、不是大圓。",
            "東經與西經跨過 0° 或 180° 經線時，務必畫赤道俯視圓確認經度差。"
        ]
    },
    {
        "id": "perspective_conic",
        "name": "單點透視法與圓錐截痕（數 B 專屬）",
        "module": "數 B 專屬必拿",
        "scopeA": False,
        "scopeB": True,
        "tagA": "非數A範圍",
        "tagB": "第一主力 (10%)",
        "exclusiveB": True,
        "summary": "數學 B 最具特色且投資報酬率最高的單元！5 年共出 10 題（含 112 年 15 分混合題組），題型高度固定。",
        "formulas": [
            r"單點透視消失點：\text{真實空間中平行的直線，在畫布上的延長線交於同一消失點 } P",
            r"交比不變性：K = \frac{\overline{AC}\cdot\overline{BD}}{\overline{AD}\cdot\overline{BC}}\ (\text{等距四點 } K=\frac{3}{4})",
            r"直圓錐截痕判別（半頂角 }\alpha\text{、截面與軸線夾角 }\beta\text{）：}\begin{cases}\beta>\alpha \implies \text{橢圓（}\beta=90^\circ\text{為圓）}\\\beta=\alpha \implies \text{拋物線（平行母線）}\\\beta<\alpha \implies \text{雙曲線（平行軸線 }\beta=0\text{）}\end{cases}"
        ],
        "sop": [
            "單點透視題：先連兩組平行線找「消失點 P」，再利用畫布上的平行線做「相似三角形比例線段」，或連矩形對角線找等距中點。",
            "圓錐截痕題：先算出圓錐半頂角 α（頂角的一半），再看平面與軸線夾角 β，直接套 β 與 α 的大小比較。"
        ],
        "traps": [
            "圓錐張角（頂角）是 2α，比較時要用「半頂角 α」！例如張角 60° 的圓錐，半頂角是 30°。",
            "若截面「通過圓錐頂點」，會退化成一點、一直線或兩相交直線，不是標準圓錐曲線。"
        ]
    },
    {
        "id": "golden_paper",
        "name": "黃金比例與 A 系列紙張比例（數 B 專屬）",
        "module": "數 B 專屬必拿",
        "scopeA": False,
        "scopeB": True,
        "tagA": "非數A範圍",
        "tagB": "課綱內防雷 (0題)",
        "exclusiveB": True,
        "summary": "108 課綱數 B「平面上的比例」專屬核心主題，111–115 歷屆試卷尚未單獨命題（0 題），屬於 116 學測高機率輪動防雷區！",
        "formulas": [
            r"黃金比例：\phi = \frac{1+\sqrt{5}}{2} \approx 1.618,\quad \text{滿足 }\phi^2 = \phi + 1\text{ 且 }\frac{1}{\phi}=\phi-1",
            r"A 系列紙張長寬比：\text{長}:\text{寬} = \sqrt{2}:1\ (\text{對折後長寬比維持 }\sqrt{2}:1\text{ 不變})",
            r"A0 與 A4 面積關係：A0\text{ 面積為 }1\text{ 平方公尺},\quad A_n\text{ 面積}=\frac{1}{2^n}\text{ m}^2\ (A4=\frac{1}{16}\text{ m}^2)"
        ],
        "sop": [
            "看到「矩形剪去一個正方形後與原矩形相似」→ 直接套黃金比例長寬比 φ = (1+√5)/2。",
            "看到「紙張對折後與原紙張相似、影印縮放倍率」→ 立刻用長寬比 √2:1（A3 縮成 A4 邊長倍率為 1/√2 ≈ 70.7%）。"
        ],
        "traps": [
            "影印機「面積縮小一半（A3→A4）」對應的「邊長縮放比例」是 71%（1/√2），不是 50%！"
        ]
    },
    {
        "id": "poly",
        "name": "多項式函數",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": True,
        "tagA": "核心常客 (9%)",
        "tagB": "第一主力 (10%)",
        "exclusiveB": False,
        "summary": "數 A 與數 B 雙料主力！高度聚焦於「三次函數對稱中心與一次近似」、「除法原理餘式次數」及「二次函數極值」。",
        "formulas": [
            r"三次函數標準式：f(x)=a(x-h)^3+p(x-h)+k,\quad \text{對稱中心 }(h,k),\ h=-\frac{b}{3a}",
            r"一次近似直線：y = p(x-h)+k\ (\text{在對稱中心附近最貼近的直線})",
            r"除法原理：f(x)=g(x)q(x)+r(x),\quad \deg r(x) < \deg g(x)\ \text{或 } r(x)=0",
            r"差函數因式法：\text{若 }f(x),g(x)\text{ 交於 }x=\alpha,\beta \implies g(x)-f(x)=a(x-\alpha)(x-\beta)"
        ],
        "sop": [
            "看到「三次函數對稱中心、平移、一次近似」→ 立刻配成 a(x−h)³ + p(x−h) + k 或用 h = −b/(3a)。",
            "看到「多項式相除、求餘式、拉格朗日插值型」→ 優先代除式的根（餘式定理），並檢查餘式次數是否嚴格小於除式次數。",
            "看到「二次函數在閉區間 [a,b] 上最大／最小值」→ 檢查對稱軸是否落在區間內，同時比較頂點與兩端點值。"
        ],
        "traps": [
            "多選題常設陷阱：「餘式次數等於除式次數」→ 錯！餘式次數必須嚴格小於除式次數。",
            "解高次多項式不等式時，遇到「偶次重根（如 (x−2)²）」在數線上穿過該點時「不變號」，但要檢查等號是否成立！"
        ]
    },
    {
        "id": "exp_log",
        "name": "指數、對數與按比例成長",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": True,
        "tagA": "整合常客 (7%)",
        "tagB": "連4年必考 (9%)",
        "exclusiveB": False,
        "summary": "數 A 常與數列（等差／等比互換）、圓或數據半對數圖整合；數 B 則連 4 年必考複合成長、半衰期與連續複利。",
        "formulas": [
            r"對數基本律：\log(ab)=\log a+\log b,\quad \log_a b=\frac{\log b}{\log a},\quad \log_b a\cdot\log_a b=1",
            r"等差與等比互換：x_n\text{成等差}\iff a^{x_n}\text{成等比};\quad a_n>0\text{成等比}\iff \log a_n\text{成等差}",
            r"複利與幾何平均成長率（數B）：A_n=P(1+r)^n,\quad \bar{r}=\sqrt[n]{\prod_{i=1}^n (1+r_i)}-1",
            r"連續複利（115 數B 新考點）：A(t)=Pe^{rt} \iff \ln\frac{A}{P}=rt"
        ],
        "sop": [
            "看到「未知數在指數上」→ 兩邊同取常用對數 log（或自然對數 ln）化為線性方程求解。",
            "看到「等差數列＋對數」或「點 (a, log(ka)) 共線」→ 立刻聯想到取對數將乘法變加法、將等比變等差！",
            "看到「每過 T 年變 2 倍／減半」→ 直接列式 A₀ · 2^(t/T) 或 A₀ · (1/2)^(t/T)。"
        ],
        "traps": [
            "對數定義域限制：真數必大於 0，底數必大於 0 且不等於 1！多選題常考 log(x²) = 2 log x（當 x < 0 時不成立）。",
            "log a < 0 的條件是 0 < a < 1，比較負對數大小時注意不等號方向。"
        ]
    },
    {
        "id": "log_scale",
        "name": "對數尺度與生活應用（分貝／地震／星等）",
        "module": "代數與函數",
        "scopeA": False,
        "scopeB": True,
        "tagA": "非數A範圍",
        "tagB": "課綱內防雷 (0題)",
        "exclusiveB": True,
        "summary": "108 課綱數 B「按比例成長與對數」重點應用主題，111–115 歷屆試卷尚未單獨命題（0 題），常以素養長題幹包裝。",
        "formulas": [
            r"聲音分貝：L = 10\log\left(\frac{I}{I_0}\right)\implies \text{分貝增 }10\text{ dB，強度增 }10\text{ 倍}",
            r"地震能量（芮氏規模）：\log E = 11.8 + 1.5M \implies M\text{ 增 }1\text{ 級，能量增 }10^{1.5}\approx 31.6\text{ 倍}",
            r"酸鹼值 pH：\text{pH} = -\log[\text{H}^+]\implies \text{pH 降 }1\text{，氫離子濃度增 }10\text{ 倍}"
        ],
        "sop": [
            "遇到分貝／地震／星等題：題幹通常會給出定義公式，直接列「兩狀態相減（L₂ − L₁）」將常數消去，立刻得強度比！"
        ],
        "traps": [
            "兩台 60 dB 機器同時開啟，強度變 2 倍，分貝增加 10 log 2 ≈ 3 dB（變成 63 dB），絕對不是 120 dB！"
        ]
    },
    {
        "id": "seq",
        "name": "數列、級數與遞迴模型",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": True,
        "tagA": "跨題工具 (4%+多副考)",
        "tagB": "高頻常客 (8%)",
        "exclusiveB": False,
        "summary": "數 B 幾乎年年考週期循環規律與遞迴；近年（114 數 A、115 數 B）皆升溫考「一階線性遞迴平移化等比」！",
        "formulas": [
            r"等差數列與級數：a_n=a_1+(n-1)d,\quad S_n=\frac{n(a_1+a_n)}{2}",
            r"等比數列與級數：a_n=a_1 r^{n-1},\quad S_n=\frac{a_1(1-r^n)}{1-r}\ (r\neq 1)",
            r"一階線性遞迴化等比（高頻新星！）：a_{n+1}=pa_n+q \implies \text{解不動點 }c=pc+q,\ \text{令 }b_n=a_n-c\text{ 即成等比}",
            r"週期循環與同餘：T\text{ 步一循環}\implies \text{第 }n\text{ 步狀態看 }n\bmod T"
        ],
        "sop": [
            "看到「溶液稀釋、反覆操作 a_{n+1} = p·a_n + q」→ 先解不動點 c = pc + q，再改寫為 (a_{n+1}−c) = p(a_n−c)。",
            "看到「紅綠燈循環、折返運動、週期輪播」→ 先算單次完整週期 T，再用除法餘數或列出一週期時間軸求解。"
        ],
        "traps": [
            "等比級數公式套用前確認項數是 n 項還是 n+1 項（從第 0 項算起容易少算 1 項）。",
            "分段遞迴（如 115 數 B Q5）項數不大時（如求第 7 項），直接小心手算比硬找通式更快更穩！"
        ]
    },
    {
        "id": "induction",
        "name": "數學歸納法",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": True,
        "tagA": "課綱內防雷 (0題)",
        "tagB": "課綱內防雷 (0題)",
        "exclusiveB": False,
        "summary": "108 課綱高一必修「數列與級數」正式內容，111–115 學測數 A／數 B 皆尚未單獨出題（0 題），但可能出現在混合非選證明題！",
        "formulas": [
            r"\text{步驟 1（基底驗證）：檢驗 }n=1\text{（或起始正整數 }n_0\text{）時命題 }P(n_0)\text{ 成立}",
            r"\text{步驟 2（歸納假設）：假設 }n=k\ (k\ge n_0)\text{ 時 }P(k)\text{ 成立}",
            r"\text{步驟 3（歸納推導）：利用 }P(k)\text{ 證明 }n=k+1\text{ 時 }P(k+1)\text{ 亦成立}"
        ],
        "sop": [
            "若混合非選題要求「證明對所有正整數 n 皆成立」→ 依序寫齊「驗證 n=1 → 假設 n=k 成立 → 推導 n=k+1 成立 → 由數學歸納法得證」四段，確保拿滿步驟分。"
        ],
        "traps": [
            "歸納步驟中必須真正「用到 n=k 的假設」，且不可漏寫基底驗證（n=1）。"
        ]
    },
    {
        "id": "matrix",
        "name": "矩陣與線性變換",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": True,
        "tagA": "高頻壓軸 (8%)",
        "tagB": "每年必考 (6%)",
        "exclusiveB": False,
        "summary": "數 A 聚焦旋轉／鏡射矩陣、線性變換面積伸縮與三元方程組；數 B 則考矩陣線性運算、高次方規律與轉移矩陣。",
        "formulas": [
            r"二階反方陣：A=\begin{bmatrix}a&b\\c&d\end{bmatrix}\implies A^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}",
            r"旋轉矩陣（數A）：R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix},\quad R(\alpha)R(\beta)=R(\alpha+\beta)",
            r"面積伸縮倍率（數A）：\text{變換後面積} = |\det(A)|\times\text{原面積}",
            r"矩陣線性性質：A(c\vec{u}+d\vec{v})=c(A\vec{u})+d(A\vec{v})"
        ],
        "sop": [
            "看到「已知 A·u 與 A·v，求 A·w 或 A⁻¹」→ 把 w 寫成 u, v 的線性組合，或直接拼成矩陣 A[u v] = [Au Av] 右乘反方陣！",
            "看到「求 A^7、A^2025」→ 先算 A²、A³ 找規律（常出現 A²=kI 或 A²=2A+I 遞迴關係）。",
            "看到「旋轉矩陣冪次」→ 直接將旋轉角度相加（R(θ)^n = R(nθ)），完全不需硬乘矩陣！"
        ],
        "traps": [
            "矩陣乘法不具交換律（AB ≠ BA），左右乘順序絕對不能顛倒！",
            "鏡射矩陣的行列式值為 −1，算面積倍率時務必加絕對值 |det(A)|。"
        ]
    },
    {
        "id": "matrix_shear",
        "name": "矩陣伸縮與推移變換（數 A 專屬）",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": False,
        "tagA": "課綱內防雷 (0題)",
        "tagB": "非數B範圍",
        "exclusiveB": False,
        "summary": "108 課綱數 A 線性變換四大基本矩陣之一（旋轉、鏡射、伸縮、推移）。111–115 已密集考旋轉與鏡射，伸縮與推移單獨命題尚為 0 題！",
        "formulas": [
            r"伸縮矩陣：\begin{bmatrix}h&0\\0&k\end{bmatrix}\ (\text{水平伸縮 }h\text{ 倍、鉛直伸縮 }k\text{ 倍，面積倍率 }|hk|)",
            r"沿 x 軸推移矩陣：\begin{bmatrix}1&k\\0&1\end{bmatrix}\ (\text{點 }(x,y)\mapsto(x+ky,y)\text{，面積不變 }\det=1)",
            r"沿 y 軸推移矩陣：\begin{bmatrix}1&0\\k&1\end{bmatrix}\ (\text{點 }(x,y)\mapsto(x,kx+y)\text{，面積不變 }\det=1)"
        ],
        "sop": [
            "判斷矩陣幾何意義時，直接看兩行向量 A·(1,0) 與 A·(0,1) 變換後的位置，瞬間辨識伸縮、推移、旋轉或鏡射！"
        ],
        "traps": [
            "推移變換會改變圖形夾角與邊長，但「保持面積不變」（det = 1）。"
        ]
    },
    {
        "id": "num_expr",
        "name": "數與式",
        "module": "代數與函數",
        "scopeA": True,
        "scopeB": True,
        "tagA": "基礎必備 (2%)",
        "tagB": "每年送分 (4%)",
        "exclusiveB": False,
        "summary": "常出現在單選前 2 題的暖身送分區，核心為絕對值不等式（距離意義）、整數解計數與新符號估值題。",
        "formulas": [
            r"絕對值幾何意義：|x-a|\text{ 為數線上 }x\text{ 到 }a\text{ 的距離}",
            r"誤差百分比不等式：\left|\frac{x-x_0}{x_0}\right| < r \iff x_0(1-r) < x < x_0(1+r)",
            r"高斯符號：[a] \le a < [a]+1\ (\text{不大於 }a\text{ 的最大整數})"
        ],
        "sop": [
            "看到「|x−a| + |x−b| = c」→ 畫數線分段或直接用幾何距離（若 c > |a−b|，必有兩解）。",
            "看到「求滿足不等式的整數解個數」→ 先求精確上下界，再仔細檢查端點是否包含等號（< vs ≤）。"
        ],
        "traps": [
            "計算整數個數 [a, b] 是 b − a + 1，常有考生忘記 +1 或誤算開區間端點。"
        ]
    },
    {
        "id": "comb",
        "name": "排列組合",
        "module": "排列機率與數據",
        "scopeA": True,
        "scopeB": True,
        "tagA": "連5年必考 (5%)",
        "tagB": "穩定必考 (7%)",
        "exclusiveB": False,
        "summary": "數 A 連續 5 年每年精準出 1 題（全在單選 1–5 題）；數 B 每年 1–2 題，重基本計數邏輯而非刁鑽公式。",
        "formulas": [
            r"組合數：C^n_k = \frac{n!}{k!(n-k)!};\quad \text{重複組合：}H^n_k = C^{n+k-1}_k",
            r"不相鄰問題：\text{「插空法」先排其餘物品，再從空隙選位}",
            r"相鄰問題：\text{「綁定法」將相鄰者綁成一體排列，再乘內部排列數}",
            r"順序固定問題：\text{只選位置不排列（直接用 }C^n_k\text{）}"
        ],
        "sop": [
            "先判斷「順序是否重要」與「是否可重複選取」。",
            "條件多於一個時，優先處理「限制最多的元素」，或採「正面分類（不重不漏）」vs「全部扣反面」。"
        ],
        "traps": [
            "分堆時若「各堆數量相同且無編號（無名分堆）」，記得除以相同堆數的階乘 k!。",
            "分類計數時務必確認各類互斥，避免重複計算。"
        ]
    },
    {
        "id": "binomial",
        "name": "二項式定理",
        "module": "排列機率與數據",
        "scopeA": True,
        "scopeB": True,
        "tagA": "課綱內防雷 (0題)",
        "tagB": "課綱內防雷 (0題)",
        "exclusiveB": False,
        "summary": "108 課綱高一必修「排列組合」正式內容，111–115 學測數 A／數 B 皆尚未單獨命題（0 題），屬極易被忽略的高一防雷考點！",
        "formulas": [
            r"二項式展開：(a+b)^n = \sum_{k=0}^{n} C^n_k a^{n-k} b^k",
            r"係數和性質：\sum_{k=0}^{n} C^n_k = 2^n,\quad \sum_{k=0}^{n} (-1)^k C^n_k = 0",
            r"一般項公式：T_{k+1} = C^n_k a^{n-k} b^k\ (\text{求指定次方係數或常數項})"
        ],
        "sop": [
            "求 (ax + b/x)^n 展開式中 x^m 的係數 → 直接寫一般項 C^n_k (ax)^{n-k} (b/x)^k，令 x 的總次方等於 m 反解 k。",
            "求 1.02^10 近似值或餘數問題 → 拆成 (1 + 0.02)^10 取前 3 項展開。"
        ],
        "traps": [
            "別忘記把底數裡的負號與係數一起做次方（如 (−2x)^k 含有 (−2)^k）！"
        ]
    },
    {
        "id": "prob",
        "name": "機率、條件機率與期望值",
        "module": "排列機率與數據",
        "scopeA": True,
        "scopeB": True,
        "tagA": "連5年必考2題 (10%)",
        "tagB": "穩定高頻 (8%)",
        "exclusiveB": False,
        "summary": "最穩定的拿分銀行！數 A 連續 5 年精準出 2 題且「年年必考期望值」；條件機率與貝氏定理在數 A、數 B 皆屬超高頻。",
        "formulas": [
            r"條件機率：P(A\mid B)=\frac{P(A\cap B)}{P(B)}",
            r"貝氏定理：P(A_i\mid B)=\frac{P(A_i)P(B\mid A_i)}{\sum_j P(A_j)P(B\mid A_j)}",
            r"期望值與線性性質：E(X)=\sum x_i p_i,\quad E(aX+bY)=aE(X)+bE(Y)",
            r"獨立事件：P(A\cap B)=P(A)P(B);\quad \text{至少成功一次}=1-(1-p)^n"
        ],
        "sop": [
            "看到「已知通過檢測／已知某結果，求來自某群體的機率」→ 立刻畫「樹狀圖」或列「2×2 列聯表」，分子放目標分支、分母放所有符合已知條件的分支和。",
            "看到「抽 n 次的總獎金／總張數期望值」→ 善用期望值線性性質（單次期望值 × n），即使不獨立也成立！"
        ],
        "traps": [
            "「不放回抽獎」中每個人抽到的邊際中獎率都相同，但若已知前人結果，則需用剩餘總數重算條件機率。",
            "列聯表題注意分母是「全體總人數」還是「某單一條件人數」。"
        ]
    },
    {
        "id": "stats",
        "name": "數據分析",
        "module": "排列機率與數據",
        "scopeA": True,
        "scopeB": True,
        "tagA": "每年必考 (6%)",
        "tagB": "每年必考 (6%)",
        "exclusiveB": False,
        "summary": "投資報酬率極高的送分單元！線性轉換（y=ax+b）對平均數、標準差、相關係數與迴歸直線斜率的影響幾乎年年考。",
        "formulas": [
            r"線性轉換（y=ax+b）：\mu_y = a\mu_x+b,\quad \sigma_y = |a|\sigma_x",
            r"迴歸直線：y - \bar{y} = m(x - \bar{x}),\quad \text{斜率 } m = r\frac{\sigma_y}{\sigma_x}",
            r"線性轉換對相關係數影響：u=ax+b,\ v=cy+d \implies r_{uv} = \text{sgn}(ac)\cdot r_{xy}",
            r"百分位數 P_k（數B常考）：\text{算 } i = n\cdot\frac{k}{100},\ \text{整數取第 }i,i+1\text{ 平均；非整數無條件進位}"
        ],
        "sop": [
            "看到「T 分數、單位換算、加分調分」→ 直接套線性轉換公式：加減常數不影響標準差，乘上 a 標準差變 |a| 倍。",
            "看到「迴歸直線」→ 立刻檢查兩件事：1. 必過平均點 (x̄, ȳ)；2. 斜率 m = r(σ_y / σ_x)。"
        ],
        "traps": [
            "111–114 數 B 連 4 年未考二維數據迴歸，結果 115 數 B 直接考出！數 B 考生千萬不可跳過相關係數與迴歸直線。",
            "當數據反轉（如 u = 100 − x）時，標準差不變（|−1|=1），但相關係數 r 與迴歸斜率會「變號」！"
        ]
    }
]

GRADE_STATS = {
    "數A": {
        "years": [
            {"year": 111, "step": 5.34000, "top15": 74.76, "top14": 69.42, "standards": [10, 8, 6, 4, 3]},
            {"year": 112, "step": 6.11533, "top15": 85.61, "top14": 79.50, "standards": [11, 9, 6, 4, 3]},
            {"year": 113, "step": 6.16733, "top15": 86.74, "top14": 80.57, "standards": [12, 10, 7, 5, 3]},
            {"year": 114, "step": 6.12667, "top15": 85.77, "top14": 79.65, "standards": [11, 9, 6, 4, 3]},
            {"year": 115, "step": 5.72333, "top15": 80.13, "top14": 74.40, "standards": [12, 10, 8, 5, 4]},
        ],
        "avgStep": 5.8945,
        "avgTop15": 82.60,
        "avgTopStandard": 11.2,
        "backtest": {"aPts": 57, "bPts": 30, "cPts": 13, "estLow": 77.5, "estHigh": 87.9, "gradeRange": "13–15 級分"}
    },
    "數B": {
        "years": [
            {"year": 111, "step": 6.20867, "top15": 86.92, "top14": 80.71, "standards": [13, 11, 8, 4, 3]},
            {"year": 112, "step": 6.37467, "top15": 89.25, "top14": 82.87, "standards": [12, 10, 6, 4, 3]},
            {"year": 113, "step": 6.15000, "top15": 86.10, "top14": 79.95, "standards": [12, 9, 6, 4, 3]},
            {"year": 114, "step": 6.29000, "top15": 88.06, "top14": 81.77, "standards": [12, 10, 6, 4, 3]},
            {"year": 115, "step": 6.21400, "top15": 87.00, "top14": 80.78, "standards": [11, 9, 5, 3, 2]},
        ],
        "avgStep": 6.2475,
        "avgTop15": 87.47,
        "avgTopStandard": 12.0,
        "backtest": {"aPts": 49, "bPts": 41, "cPts": 10, "estLow": 79.9, "estHigh": 89.6, "gradeRange": "13–15 級分"}
    }
}

BLIND_SPOTS = {
    "數A": [
        {"title": "三階線性方程組幾何意義與解空間正交", "reason": "111–114 僅考基礎消元，115 Q5 突然以三階線性映射＋齊次解空間與正交條件入題。", "action": "熟練三平面相交 8 種幾何情形、特解＋齊次解結構與克拉瑪法則。"},
        {"title": "空間向量多步外積與立體頂點最長距離", "reason": "115 Q20 壓軸（8 分）需連續運用外積反推三條稜向量。", "action": "練習外積方向判定與混合積體積公式，並熟讀非選評分原則確保先拿 40–60% 步驟分。"},
        {"title": "一階線性遞迴數列平移化等比", "reason": "114 數 A Q7 與 115 數 B Q12 連續兩年升溫出現。", "action": "熟背不動點技巧：令 c = pc + q，將 a_{n+1} = pa_n + q 轉為等比數列。"},
        {"title": "0 題課綱防雷：二項式定理、數學歸納法、伸縮推移變換", "reason": "皆在 108 課綱數 A 範圍內但 111–115 尚未單獨出題，極易成為下一屆輪動考點。", "action": "至「分單元自學教室」檢視這幾個 0 題單元的核心公式與 SOP。"}
    ],
    "數B": [
        {"title": "二維數據分析（相關係數與迴歸直線）", "reason": "111–114 數 B 連四年未出，115 Q10 突襲考成 5 分多選題！", "action": "必背迴歸直線必過 (x̄, ȳ)、斜率 m = r(σ_y/σ_x) 與線性轉換變號規則。"},
        {"title": "一階非齊次線性遞迴（溶液稀釋／反覆操作）", "reason": "111–114 數 B 未曾出現，115 Q12 首次以多選題登場。", "action": "掌握 a_{n+1} = pa_n + q 找不動點 c 化等比，以及極限收斂下界估計。"},
        {"title": "連續複利 e 與自然對數 ln", "reason": "115 Q2 首次在數 B 引入連續複利與 ln 運算。", "action": "理解 ln x = log_e x 的對數律與 Pe^{rt} 移項反解期數。"},
        {"title": "0 題課綱防雷：黃金比例、A 系列紙張、對數尺度（分貝／地震）、二項式定理", "reason": "皆為 108 課綱數 B 正式範圍，111–115 尚未單獨出題，116 學測隨時可能輪動登場。", "action": "至「分單元自學教室」檢視這幾個 0 題單元的核心公式與生活應用 SOP。"}
    ]
}

def load_manifest():
    with open(os.path.join(ROOT, "raw", "manifest.json"), encoding="utf-8-sig") as f:
        items = json.load(f)
    by_key = {}
    for it in items:
        key = (int(it["Year"]), it["Subject"])
        entry = by_key.setdefault(key, {})
        rel = it["File"].replace("\\", "/")
        title = it["Title"]
        if "評分原則" in title:
            entry["pdfRubric"] = rel
        elif "答案" in title:
            entry["pdfAns"] = rel
        else:
            entry["pdfExam"] = rel
    return by_key

def extract_question_texts(year, subject):
    folder = os.path.join(ROOT, "extracted", str(year), subject)
    exam_txt = ""
    rubric_txt = ""
    for fn in os.listdir(folder):
        p = os.path.join(folder, fn)
        if "評分原則" in fn:
            with open(p, encoding="utf-8") as f:
                rubric_txt = f.read()
        elif "試卷" in fn or "試題" in fn:
            with open(p, encoding="utf-8") as f:
                exam_txt = f.read()

    # Clean page headers/footers first
    lines = []
    for line in exam_txt.splitlines():
        s = line.strip()
        if not s:
            continue
        if re.match(r'^--- Page \d+ ---$', s):
            continue
        if re.match(r'^第\s*\d+\s*頁$', s) or re.match(r'^共\s*\d+\s*頁$', s):
            continue
        if re.match(r'^11[1-5]\s*年\s*學\s*測', s) or re.match(r'^-\s*\d+\s*-$', s):
            continue
        if re.match(r'^數\s*學\s*[AB]\s*考\s*科$', s):
            continue
        lines.append(s)

    cleaned = "\n".join(lines)
    # Remove trailing formula sheet (whitespace tolerant!)
    cleaned = re.split(r'參\s*考\s*公\s*式\s*及\s*可\s*能\s*用\s*到\s*的\s*數\s*值', cleaned)[0]

    q_map = {}
    shared_18_20 = ""
    m_shared = re.search(r'(18\s*[-－–~～至]\s*20\s*題為題組[\s\S]*?)(?=\n18\s*[\.．])', cleaned)
    if m_shared:
        shared_18_20 = clean_pdf_text(m_shared.group(1).strip())

    positions = []
    search_start = 0
    for qn in range(1, 21):
        pat = re.compile(rf'(?:^|\n)({qn}\s*[\.．]\s*)')
        m = pat.search(cleaned, search_start)
        if m:
            positions.append((qn, m.start(1)))
            search_start = m.end(1)

    for idx, (qn, pos) in enumerate(positions):
        end_pos = positions[idx + 1][1] if idx + 1 < len(positions) else len(cleaned)
        chunk = cleaned[pos:end_pos].strip()
        # Trim trailing section headers (whitespace tolerant)
        chunk = re.split(r'\n(?:二\s*、\s*多\s*選\s*題|三\s*、\s*選\s*填\s*題|第\s*貳\s*部\s*分|18\s*[-－–~～至]\s*20\s*題為題組)', chunk)[0].strip()
        chunk = clean_pdf_text(chunk)
        if qn >= 18 and shared_18_20:
            chunk = f"【題組題幹】\n{shared_18_20}\n\n【第 {qn} 題】\n{chunk}"
        q_map[qn] = chunk

    return q_map, clean_pdf_text(rubric_txt.strip())

def parse_doc_table(md_path, subject, manifest):
    with open(md_path, encoding="utf-8") as f:
        text = f.read()
    questions = []
    current_year = None
    extracted_cache = {}

    for line in text.splitlines():
        m_yr = re.match(r'^###\s+(11[1-5])\s*學年度', line)
        if m_yr:
            current_year = int(m_yr.group(1))
            if (current_year, subject) not in extracted_cache:
                extracted_cache[(current_year, subject)] = extract_question_texts(current_year, subject)
            continue
        if current_year and line.startswith('|') and not line.startswith('| 題號') and not line.startswith('| :-'):
            inner = line.strip()
            if inner.startswith('|'):
                inner = inner[1:]
            if inner.endswith('|'):
                inner = inner[:-1]
            parts = [p.strip().replace(r'\|', '|') for p in re.split(r'(?<!\\)\|', inner)]
            if len(parts) >= 6 and parts[0].isdigit():
                qnum = int(parts[0])
                qtype = parts[1]
                pts = int(parts[2]) if parts[2].isdigit() else 5
                ans = parts[3]
                unit_raw = parts[4]
                concept = parts[5]
                base_unit = unit_raw.split("（")[0].strip()
                unit_id = UNIT_MAP.get(base_unit, "poly")
                q_map, _ = extracted_cache[(current_year, subject)]
                pdfs = manifest.get((current_year, subject), {})
                questions.append({
                    "id": f"{current_year}-{subject}-Q{qnum}",
                    "year": current_year,
                    "subject": subject,
                    "num": qnum,
                    "type": qtype,
                    "points": pts,
                    "answer": ans,
                    "unitId": unit_id,
                    "unitRaw": unit_raw,
                    "concept": concept,
                    "text": q_map.get(qnum, "（請點擊下方連結開啟原始大考中心試卷 PDF 檢視完整圖表與題幹）"),
                    "pdfExam": pdfs.get("pdfExam", ""),
                    "pdfAns": pdfs.get("pdfAns", ""),
                    "pdfRubric": pdfs.get("pdfRubric", "")
                })
    return questions

def load_clean_texts():
    clean = {}
    for yr in range(111, 116):
        p = os.path.join(ROOT, "web", "data", f"clean_{yr}.json")
        if os.path.exists(p):
            with open(p, encoding="utf-8") as f:
                data = json.load(f)
                clean.update(data)
    return clean

def main():
    manifest = load_manifest()
    clean_texts = load_clean_texts()
    qa = parse_doc_table(os.path.join(ROOT, "docs", "數A_歷屆試題知識點總覽_111-115.md"), "數A", manifest)
    qb = parse_doc_table(os.path.join(ROOT, "docs", "數B_歷屆試題知識點總覽_111-115.md"), "數B", manifest)
    all_q = qa + qb

    clean_hits = 0
    for q in all_q:
        if q["id"] in clean_texts and clean_texts[q["id"]].strip():
            q["text"] = clean_texts[q["id"]].strip()
            clean_hits += 1
    print(f"Applied visually-audited LaTeX texts: {clean_hits}/{len(all_q)}")

    for u in UNITS:
        u["countA"] = sum(1 for q in qa if q["unitId"] == u["id"])
        u["countB"] = sum(1 for q in qb if q["unitId"] == u["id"])

    payload = {
        "units": UNITS,
        "questions": all_q,
        "gradeStats": GRADE_STATS,
        "blindSpots": BLIND_SPOTS
    }

    out_dir = os.path.join(ROOT, "web", "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "study_data.js")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by scripts/build_study_data.py\n")
        f.write("window.STUDY_DATA = ")
        json.dump(payload, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Total questions: {len(all_q)} (數A={len(qa)}, 數B={len(qb)}), Total units: {len(UNITS)}")
    print("數A 0-question units:", [u["name"] for u in UNITS if u["scopeA"] and u["countA"] == 0])
    print("數B 0-question units:", [u["name"] for u in UNITS if u["scopeB"] and u["countB"] == 0])

if __name__ == "__main__":
    main()
