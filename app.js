/**
 * MathArchive - 数学問題・模範解答アーカイブ
 * Application Logic
 */

// ==========================================================
// 定数 & 初期データ
// ==========================================================
const STORAGE_KEY = 'math_archive_questions_v1';
const IDB_NAME = 'MathArchiveDB';
const IDB_VERSION = 1;
const IDB_STORE = 'kv';
const STATUS_STORAGE_KEY = 'math_archive_status_v1';
const THEME_STORAGE_KEY = 'math_archive_theme_v1';
const GITHUB_CONFIG_KEY = 'math_archive_github_config_v1';

// file:// プロトコル等で fetch が制限された場合のフォールバック用サンプルデータ
const FALLBACK_QUESTIONS = [
  {
    "id": "q-1794702890129",
    "title": "変数係数の2階線形微分方程式：斉次解＋特殊解",
    "category": "微分積分学",
    "difficulty": 4,
    "tags": ["微分方程式"],
    "problem": "次の微分方程式の一般解を求めよ。\n\n$(1)\\space y'' - \\dfrac{2x}{x^2-1}y' + \\dfrac{2}{x^2-1}y = x^2-1$\n\n$(2)\\space xy''- (x+1)y' + y = x^2$",
    "hint": "R16：3次以上の方程式の解は、まず自明な解を考え、次に有力候補を代入せよR34：何を置換するかの定石をストックせよ\nR117：$f(x)g(x)、f(x)/g(x)、{f(x)}ⁿ$ の微分はできるようにすべし",
    "solution": "(1) 与えられた微分方程式を①とする。まず、対応する同次微分方程式$$y'' - \\dfrac{2x}{x^2-1}y' + \\dfrac{2}{x^2-1}y = 0 \\quad \\cdots \\text{②}$$を考える。$y = x$ を②の左辺に代入すると、$y' = 1, y'' = 0$ より$$0 - \\dfrac{2x}{x^2-1}\\cdot 1 + \\dfrac{2}{x^2-1}\\cdot x = 0$$となり、$y = x$ は②の解である。そこで、$y = ux$（$u$ は $x$ の関数）とおくと、$y' = u'x + u, \\ y'' = u''x + 2u'$ であるから、これらを①に代入して整理すると、$$(u''x + 2u') - \\dfrac{2x}{x^2-1}(u'x + u) + \\dfrac{2ux}{x^2-1} = x^2-1$$$$x u'' + \\left(2 - \\dfrac{2x^2}{x^2-1}\\right)u' = x^2-1$$$$x u'' - \\dfrac{2}{x^2-1}u' = x^2-1$$ここで $u' = p$ とおくと、$u'' = p'$ より、$$x p' - \\dfrac{2}{x^2-1}p = x^2-1 \\quad \\cdots \\text{③}$$まず、同次方程式 $x p' - \\dfrac{2}{x^2-1}p = 0$ を解く。変数分離すると、$$\\dfrac{1}{p}dp = \\dfrac{2}{x(x^2-1)}dx = \\left(-\\dfrac{2}{x} + \\dfrac{1}{x-1} + \\dfrac{1}{x+1}\\right)dx$$両辺を積分して整理すると、$$\\log\\vert{}p\\vert{} = -2\\log\\vert{}x\\vert{} + \\log\\vert{}x-1\\vert{} + \\log\\vert{}x+1\\vert{} + C = \\log\\left\\vert{}\\dfrac{x^2-1}{x^2}\\right\\vert{} + C$$よって、$p = C_1 \\dfrac{x^2-1}{x^2}$（$C_1$ は任意定数）となる。定数変化法により、$p = C(x)\\dfrac{x^2-1}{x^2}$ とおいて③に代入すると、$$x \\cdot C'(x)\\dfrac{x^2-1}{x^2} = x^2-1 \\implies C'(x) = x$$両辺を積分すると、$C(x) = \\dfrac{1}{2}x^2 + C_1$ となる。よって $u' = p$ は、$$u' = \\left(\\dfrac{1}{2}x^2 + C_1\\right)\\dfrac{x^2-1}{x^2} = \\dfrac{1}{2}(x^2 - 1) + C_1\\left(1 - \\dfrac{1}{x^2}\\right)$$両辺を $x$ で積分すると、$$u = \\dfrac{1}{6}x^3 - \\dfrac{1}{2}x + C_1\\left(x + \\dfrac{1}{x}\\right) + C_2 \\quad (C_1, C_2 \\text{ は任意定数})$$したがって、求める一般解は $y = ux$ より、$$\\boldsymbol{y = C_1(x^2 + 1) + C_2 x + \\dfrac{1}{6}x^4 - \\dfrac{1}{2}x^2} \\quad \\boldsymbol{(C_1, C_2 \\text{ は任意定数})}$$\n\n(2)与えられた微分方程式の両辺を $x$ で割り、①とする。\n$$y'' - \\dfrac{x+1}{x}y' + \\dfrac{1}{x}y = x \\quad \\cdots \\text{①}$$まず、対応する同次微分方程式$$y'' - \\dfrac{x+1}{x}y' + \\dfrac{1}{x}y = 0 \\quad \\cdots \\text{②}$$を考える。$y = e^x$ を②の左辺に代入すると、$y' = e^x, y'' = e^x$ より$$e^x - \\dfrac{x+1}{x}e^x + \\dfrac{1}{x}e^x = \\left(1 - \\dfrac{x+1}{x} + \\dfrac{1}{x}\\right)e^x = 0$$となり、$y = e^x$ は②の解である。そこで、$y = u e^x$（$u$ は $x$ の関数）とおくと、$$y' = (u' + u)e^x, \\quad y'' = (u'' + 2u' + u)e^x$$これらを①に代入して整理すると、\n$$\\{(u''+2u'+u)-\\dfrac{x+1}{x}(u'+u)+\\dfrac{1}{x}u\\}e^x=x$$\n$$\\{u''+\\left(2-\\dfrac{x+1}{x}\\right)u'\\}e^x=x$$\n$$u'' + \\dfrac{x-1}{x}u' = x e^{-x}$$\nここで $u' = p$ とおくと、$u'' = p'$ より、$$p' + \\left(1 - \\dfrac{1}{x}\\right)p = x e^{-x} \\quad \\cdots \\text{③}$$まず、同次方程式 $p' + \\left(1 - \\dfrac{1}{x}\\right)p = 0$ を解く。変数分離すると、$$\\dfrac{1}{p}dp = \\left(\\dfrac{1}{x} - 1\\right)dx$$両辺を積分して整理すると、$\\log\\vert{}p\\vert{} = \\log\\vert{}x\\vert{} - x + C$ より、$p = C_1 x e^{-x}$（$C_1$ は任意定数）となる。定数変化法により、$p = C(x) x e^{-x}$ とおいて③に代入すると、$$C'(x) x e^{-x} = x e^{-x} \\implies C'(x) = 1$$両辺を積分すると、$C(x) = x + C_1$ となる。よって $u' = p$ は、$$u' = (x + C_1)x e^{-x} = (x^2 + C_1 x)e^{-x}$$両辺を $x$ で積分する。部分積分法を用いると、$$\\int x^2 e^{-x} dx = -(x^2 + 2x + 2)e^{-x}, \\quad \\int x e^{-x} dx = -(x + 1)e^{-x}$$であるから、$$u = -(x^2 + 2x + 2)e^{-x} - C_1(x + 1)e^{-x} + C_2 \\quad (C_1, C_2 \\text{ は任意定数})$$ここで $-C_1$ を改めて $C_1$ とおき直すと、求める一般解は $y = u e^x$ より、$$\\boldsymbol{y = C_1(x + 1) + C_2 e^x - x^2 - 2x - 2} \\quad \\boldsymbol{(C_1, C_2 \\text{ は任意定数})}$$",
    "alternative": "",
    "createdAt": "2026-11-15T00:34:50.128Z",
    "updatedAt": "2026-11-15T00:34:50.128Z"
  },
  {
    "id": "sample-1",
    "title": "定積分と区分求積法の応用",
    "category": "数学III・C",
    "difficulty": 3,
    "tags": ["微積分", "極限", "区分求積法", "頻出"],
    "problem": "次の極限値を求めよ。\n\n$$\\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\frac{n}{n^2 + k^2}$$",
    "hint": "式全体を $\\frac{1}{n} f\\left(\\frac{k}{n}\\right)$ の形に変形し、区分求積法の公式\n$$\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right) = \\int_{0}^{1} f(x) dx$$\nを利用することを考えましょう。",
    "solution": "### 【解答】\n\n与えられた極限の一般項の分母・分子を $n^2$ で割ると、\n\n$$\\frac{n}{n^2 + k^2} = \\frac{1}{n} \\cdot \\frac{1}{1 + \\left(\\frac{k}{n}\\right)^2}$$\n\nと変形できる。\n\nよって、求める極限は次のように表される：\n\n$$\\lim_{n \\to \\infty} \\sum_{k=1}^{n} \\frac{n}{n^2 + k^2} = \\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=1}^{n} \\frac{1}{1 + \\left(\\frac{k}{n}\\right)^2}$$\n\n区分求積法の公式より、この極限は定積分に帰着される：\n\n$$= \\int_{0}^{1} \\frac{1}{1 + x^2} dx$$\n\nここで、$x = \\tan \\theta$ と置換すると、$dx = \\frac{1}{\\cos^2 \\theta} d\\theta$\n\n積分区間は $x: 0 \\to 1$ のとき $\\theta: 0 \\to \\frac{\\pi}{4}$ となるので、\n\n$$\\int_{0}^{1} \\frac{1}{1 + x^2} dx = \\int_{0}^{\\frac{\\pi}{4}} 1 \\, d\\theta = \\left[ \\theta \\right]_{0}^{\\frac{\\pi}{4}} = \\frac{\\pi}{4}$$\n\n**答:** $\\displaystyle \\frac{\\pi}{4}$",
    "alternative": "#### 【別解・ポイント】\n- $\\int \\frac{1}{1+x^2} dx = \\arctan(x) + C$ を既知として使ってよい場合、\n  $$[\\arctan(x)]_0^1 = \\arctan(1) - \\arctan(0) = \\frac{\\pi}{4}$$\n  と直ちに計算できます。",
    "createdAt": "2026-11-14T09:00:00.000Z",
    "updatedAt": "2026-11-14T09:00:00.000Z"
  },
  {
    "id": "sample-2",
    "title": "放物線と接線で囲まれる面積（1/12公式の証明と利用）",
    "category": "数学II・B",
    "difficulty": 2,
    "tags": ["微分積分", "面積", "1/12公式"],
    "problem": "放物線 $C: y = x^2$ と、その上の2点 $P(-1, 1)$, $Q(2, 4)$ における接線 $\\ell_1, \\ell_2$ を考える。\n\n1. 接線 $\\ell_1, \\ell_2$ の方程式およびその交点の座標を求めよ。\n2. 放物線 $C$ と2本の接線 $\\ell_1, \\ell_2$ で囲まれた図形の面積 $S$ を求めよ。",
    "hint": "2本の接線の交点の $x$ 座標は、2つの接点の $x$ 座標の中点になります。\n面積の計算では $(x - \\alpha)^2$ の積分形を活用すると計算が格段に楽になります。",
    "solution": "### 【解答】\n\n$y = x^2$ より $y' = 2x$ である。\n\n#### (1) 接線の方程式と交点\n- $\\ell_1: y = -2x - 1$\n- $\\ell_2: y = 4x - 4$\n\n連立すると交点座標は $\\displaystyle \\left( \\frac{1}{2}, -2 \\right)$ である。\n\n```graph\ntitle: 放物線 C: y = x^2 と2接線 l₁, l₂ で囲まれる面積 S\ndomain: [-2.2, 2.8]\nrange: [-3, 5]\nshade: x^2, -2x - 1 | from: -1 | to: 0.5 | color: #3b82f6 | label: 左側領域 [-1, 1/2]\nshade: x^2, 4x - 4 | from: 0.5 | to: 2 | color: #3b82f6 | label: 右側領域 [1/2, 2]\ny = x^2 | label: C: y = x^2 | color: #2563eb\ny = -2x - 1 | label: l₁: y = -2x - 1 | color: #10b981\ny = 4x - 4 | label: l₂: y = 4x - 4 | color: #f59e0b\npoint: (-1, 1) | label: P(-1, 1) | color: #10b981 | guide\npoint: (2, 4) | label: Q(2, 4) | color: #f59e0b | guide\npoint: (1/2, -2) | label: 交点(1/2, -2) | color: #ef4444 | guide\n```\n\n#### (2) 囲まれた面積 $S$\n$$S = \\int_{-1}^{\\frac{1}{2}} (x + 1)^2 dx + \\int_{\\frac{1}{2}}^{2} (x - 2)^2 dx = \\frac{9}{8} + \\frac{9}{8} = \\frac{9}{4}$$\n\n**答:** (1) 交点 $\\left(\\frac{1}{2}, -2\\right)$　(2) $S = \\displaystyle \\frac{9}{4}$",
    "alternative": "#### 【1/12公式による検算】\n$$S = \\frac{|a|}{12} (\\beta - \\alpha)^3 = \\frac{1}{12} (2 - (-1))^3 = \\frac{27}{12} = \\frac{9}{4}$$",
    "createdAt": "2026-11-14T09:15:00.000Z",
    "updatedAt": "2026-11-23T00:30:00.000Z"
  },
  {
    "id": "sample-3",
    "title": "2次正方行列の固有値と対角化",
    "category": "線形代数",
    "difficulty": 3,
    "tags": ["線形代数", "固有値", "対角化", "大学数学"],
    "problem": "次の行列 $A$ の固有値と固有ベクトルを求め、対角化可能である場合は対角化せよ。\n\n$$A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix}$$",
    "hint": "特性方程式 $\\det(A - \\lambda I) = 0$ を解いて固有値 $\\lambda$ を求めます。",
    "solution": "### 【解答】\n\n特性方程式 $\\det(A - \\lambda I) = 0$ より、\n$$(\\lambda - 2)(\\lambda - 5) = 0 \\implies \\lambda = 2, 5$$\n\n- $\\lambda = 2$ の固有ベクトル: $\\mathbf{v}_1 = c_1 \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$\n- $\\lambda = 5$ の固有ベクトル: $\\mathbf{v}_2 = c_2 \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$\n\n変換行列 $P = \\begin{pmatrix} 1 & 2 \\\\ -1 & 1 \\end{pmatrix}$ とおくと、\n$$P^{-1}AP = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$$\n\n**答:** 固有値 $\\lambda = 2, 5$, 対角化 $P^{-1}AP = \\begin{pmatrix} 2 & 0 \\\\ 0 & 5 \\end{pmatrix}$",
    "alternative": "",
    "createdAt": "2026-11-14T09:30:00.000Z",
    "updatedAt": "2026-11-14T09:30:00.000Z"
  }
];

// ==========================================================
// 状態管理 (App State)
// ==========================================================
class MathArchiveApp {
  constructor() {
    this.questions = [];
    this.statusMap = {}; // { [questionId]: 'unlearned' | 'review' | 'mastered' }
    this.currentMode = 'view'; // 'view' (一覧) | 'detail' (単問閲覧) | 'admin' (管理)
    this.currentQuestionId = null;
    this.activeTag = null;
    this.editingId = null;
    this.debounceTimers = {};
    this.activeImages = {}; // { [imgId]: dataUrl } 編集中の問題に紐づく画像ストア
    this.lastActiveTextarea = null;
    this._ghPushInFlight = false;
    this._ghPushPending = null;
    this._ghLastShaMap = new Map();
    this._deletedIdsThisSession = new Set();

    this.init();
  }

  async init() {
    this.initTheme();
    this.loadGitHubConfig();
    await this.loadData();
    this.bindEvents();
    this.renderMathPalette();
    this.render();
    this.handleHashChange();
  }

  renderMathPalette() {
    const palette = document.querySelector('.palette-buttons');
    if (palette && window.renderMathInElement) {
      renderMathInElement(palette, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  // --------------------------------------------------------
  // テーマ初期化 (ダーク / ライト)
  // --------------------------------------------------------
  initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    this.setTheme(savedTheme);
  }

  setTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('theme-dark');
      document.body.classList.remove('theme-light');
      document.getElementById('theme-icon')?.setAttribute('data-lucide', 'sun');
    } else {
      document.body.classList.add('theme-light');
      document.body.classList.remove('theme-dark');
      document.getElementById('theme-icon')?.setAttribute('data-lucide', 'moon');
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    this.refreshIcons();
    document.querySelectorAll('.math-graph-widget').forEach(el => {
      if (typeof el._redrawGraph === 'function') el._redrawGraph();
    });
  }

  toggleTheme() {
    const isDark = document.body.classList.contains('theme-dark');
    this.setTheme(isDark ? 'light' : 'dark');
  }

  // --------------------------------------------------------
  // IndexedDB 永続ストレージ層 (localStorage 5MB上限を解消)
  // --------------------------------------------------------
  openQuestionsDB() {
    if (
      typeof window === 'undefined' ||
      !window.indexedDB ||
      window.location?.protocol === 'file:' ||
      window.origin === 'null'
    ) {
      return Promise.resolve(null);
    }
    if (this._idbPromise) return this._idbPromise;

    this._idbPromise = new Promise((resolve) => {
      let settled = false;
      const done = (val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (!val) this._idbPromise = null;
        resolve(val);
      };
      const timer = setTimeout(() => {
        console.warn('IndexedDB open timed out; falling back to localStorage');
        done(null);
      }, 2000);

      try {
        const req = window.indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = (e) => {
          const db = e.target.result;
          db.onclose = () => { this._idbPromise = null; };
          done(db);
        };
        req.onerror = () => {
          console.warn('IndexedDB open failed; falling back to localStorage:', req.error);
          done(null);
        };
        req.onblocked = () => {
          console.warn('IndexedDB open blocked');
          done(null);
        };
      } catch (e) {
        console.warn('IndexedDB unavailable:', e);
        done(null);
      }
    });
    return this._idbPromise;
  }

  async readQuestionsFromIDB() {
    const db = await this.openQuestionsDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const store = tx.objectStore(IDB_STORE);
        const req = store.get(STORAGE_KEY);
        req.onsuccess = () => {
          const val = req.result;
          resolve(Array.isArray(val) && val.length > 0 ? val : null);
        };
        req.onerror = () => {
          console.warn('IndexedDB read failed:', req.error);
          resolve(null);
        };
      } catch (e) {
        console.warn('IndexedDB read exception:', e);
        resolve(null);
      }
    });
  }

  writeQuestionsToIDB(questionsSnapshot) {
    const prev = this._idbWriteChain || Promise.resolve();
    const next = prev.then(async () => {
      const db = await this.openQuestionsDB();
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          const store = tx.objectStore(IDB_STORE);
          store.put(questionsSnapshot, STORAGE_KEY);
          tx.oncomplete = () => {
            // IndexedDB への保存成功後、旧 localStorage の大容量キャッシュを解放して他キーの容量を確保
            try {
              if (localStorage.getItem(STORAGE_KEY) !== null) {
                localStorage.removeItem(STORAGE_KEY);
              }
            } catch (_) {}
            resolve(true);
          };
          tx.onerror = () => {
            console.warn('IndexedDB write failed:', tx.error);
            resolve(false);
          };
          tx.onabort = () => {
            console.warn('IndexedDB write aborted:', tx.error);
            resolve(false);
          };
        } catch (e) {
          console.warn('IndexedDB write exception:', e);
          resolve(false);
        }
      });
    });
    this._idbWriteChain = next.catch(() => false);
    return this._idbWriteChain;
  }

  mergeQuestionLists(primaryList, secondaryList) {
    if (!Array.isArray(primaryList) || primaryList.length === 0) return secondaryList || null;
    if (!Array.isArray(secondaryList) || secondaryList.length === 0) return primaryList;
    const secById = new Map();
    secondaryList.forEach(item => { if (item && item.id) secById.set(item.id, item); });
    const priById = new Map();
    const mergedPrimary = primaryList.map(item => {
      if (!item || !item.id) return item;
      priById.set(item.id, item);
      const other = secById.get(item.id);
      if (other && new Date(other.updatedAt || 0) > new Date(item.updatedAt || 0)) {
        return other;
      }
      return item;
    });
    const extraSecondary = [];
    secondaryList.forEach(item => {
      if (item && item.id && !priById.has(item.id)) {
        extraSecondary.push(item);
      }
    });
    return [...extraSecondary, ...mergedPrimary];
  }

  // --------------------------------------------------------
  // データ読み込み & 保存
  // --------------------------------------------------------
  async loadData() {
    if (!this.remoteQuestionsMap) {
      this.remoteQuestionsMap = new Map();
    }

    // 1. 理解度ステータスをロード
    try {
      const storedStatus = localStorage.getItem(STATUS_STORAGE_KEY);
      this.statusMap = storedStatus ? JSON.parse(storedStatus) : {};
    } catch (e) {
      this.statusMap = {};
    }

    // 2. ローカルデータを取得（IndexedDB を優先し、旧 localStorage に残っている未移行データも自動マージ）
    const idbQuestions = await this.readQuestionsFromIDB();
    let lsQuestions = null;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          lsQuestions = parsed;
        }
      }
    } catch (e) {
      console.warn('LocalStorage data parse failed:', e);
    }

    let localQuestions = null;
    if (idbQuestions && lsQuestions) {
      localQuestions = this.mergeQuestionLists(idbQuestions, lsQuestions);
      // 移行完了を確実に保存して旧 localStorage キーを解放
      await this.writeQuestionsToIDB(localQuestions);
    } else if (idbQuestions) {
      localQuestions = idbQuestions;
    } else if (lsQuestions) {
      localQuestions = lsQuestions;
      // 初回移行: localStorage -> IndexedDB
      await this.writeQuestionsToIDB(localQuestions);
    }

    // 3. questions.json から最新データを取得してマージを試みる（スマホ・他端末で常に最新の問題を自動反映）
    try {
      const res = await fetch('questions.json?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const remoteData = await res.json();
        if (Array.isArray(remoteData) && remoteData.length > 0) {
          this.remoteQuestionsMap.clear();
          remoteData.forEach(rq => {
            if (rq && rq.id) {
              this.remoteQuestionsMap.set(rq.id, rq.updatedAt || rq.createdAt || '');
            }
          });

          if (!localQuestions) {
            this.questions = remoteData;
          } else {
            // リモート(questions.json)の新しい順をベースにしつつ、この端末固有の新規問題や新しい編集を優先マージ
            this.questions = this.mergeQuestionLists(remoteData, localQuestions);
          }
          this.saveQuestions(false);
          this.updateUnsyncedBanner();
          return;
        }
      }
    } catch (e) {
      console.warn('Fetch questions.json skipped or failed:', e);
    }

    if (localQuestions) {
      this.questions = localQuestions;
      this.updateUnsyncedBanner();
      return;
    }

    // フォールバック
    this.questions = [...FALLBACK_QUESTIONS];
    this.saveQuestions(false);
    this.updateUnsyncedBanner();
  }

  async reloadFromCloud() {
    try {
      this.showToast('🔄 最新の問題データを同期中...');
      await this.loadData();
      this.render();
      if (this.currentMode === 'admin') {
        this.renderAdminTable();
        this.updateAdminCount();
      }
      this.showToast(`☁️ 最新データを同期しました！（全 ${this.questions.length} 問）`);
    } catch (e) {
      this.showToast('⚠️ 同期に失敗しました');
    }
  }

  updateUnsyncedBanner() {
    const banner = document.getElementById('unsynced-alert-banner');
    const countEl = document.getElementById('unsynced-count');
    if (!banner || !countEl) return;

    if (!this.remoteQuestionsMap || this.remoteQuestionsMap.size === 0) {
      banner.style.display = 'none';
      return;
    }

    let unsynced = 0;
    for (const q of this.questions) {
      if (!q || !q.id) continue;
      if (!this.remoteQuestionsMap.has(q.id)) {
        unsynced++;
      } else {
        const remUpdated = this.remoteQuestionsMap.get(q.id);
        if (q.updatedAt && remUpdated && new Date(q.updatedAt) > new Date(remUpdated)) {
          unsynced++;
        }
      }
    }

    if (unsynced > 0) {
      countEl.textContent = String(unsynced);
      banner.style.display = 'flex';
      this.refreshIcons();
    } else {
      banner.style.display = 'none';
    }
  }

  saveQuestions(triggerAutoSync = false) {
    const snapshot = Array.isArray(this.questions) ? this.questions.slice() : [];
    this.writeQuestionsToIDB(snapshot).then((savedToIdb) => {
      if (!savedToIdb) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
        } catch (e) {
          console.warn('localStorage fallback save skipped (quota exceeded):', e);
        }
      }
    });
    this.updateUnsyncedBanner();
    if (triggerAutoSync && this.githubConfig?.autoSync && this.githubConfig?.repo && this.githubConfig?.token) {
      this.pushToGitHub(true);
    }
  }

  saveStatus() {
    localStorage.setItem(STATUS_STORAGE_KEY, JSON.stringify(this.statusMap));
  }

  // --------------------------------------------------------
  // イベント登録
  // --------------------------------------------------------
  bindEvents() {
    // ロゴクリックで常に問題一覧へ戻る
    document.querySelector('.logo-area')?.addEventListener('click', () => {
      this.navigateTo('view');
    });

    // URLハッシュ変更（ブラウザの戻る・進む対応）
    window.addEventListener('hashchange', () => this.handleHashChange());

    // テーマ切り替え
    document.getElementById('btn-theme-toggle').addEventListener('click', () => this.toggleTheme());

    // ビュー / 管理モード切り替え
    document.getElementById('btn-toggle-view').addEventListener('click', () => {
      this.toggleMode();
    });

    // 検索 & フィルター
    const searchInput = document.getElementById('global-search');
    const clearBtn = document.getElementById('clear-search');
    searchInput.addEventListener('input', (e) => {
      clearBtn.style.display = e.target.value ? 'flex' : 'none';
      if (this.currentMode !== 'view') {
        this.setMode('view', false);
      }
      this.renderQuestionList();
    });
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      this.renderQuestionList();
      searchInput.focus();
    });

    document.getElementById('filter-category').addEventListener('change', () => this.renderQuestionList());
    document.getElementById('filter-difficulty').addEventListener('change', () => this.renderQuestionList());
    document.getElementById('filter-status').addEventListener('change', () => this.renderQuestionList());
    document.getElementById('sort-order').addEventListener('change', () => this.renderQuestionList());

    // 単問閲覧ページ内のボタン
    document.getElementById('btn-back-to-list')?.addEventListener('click', () => this.navigateTo('view'));
    document.getElementById('btn-back-to-list-bottom')?.addEventListener('click', () => this.navigateTo('view'));
    document.getElementById('btn-detail-random')?.addEventListener('click', () => this.openRandomQuestionPage());
    document.getElementById('btn-detail-edit')?.addEventListener('click', () => {
      if (this.currentQuestionId) {
        this.editQuestion(this.currentQuestionId);
      }
    });

    // ランダム出題（単問閲覧ページへ直接ジャンプ） & 最新クラウド同期
    document.getElementById('btn-sync-reload')?.addEventListener('click', () => this.reloadFromCloud());
    document.getElementById('btn-banner-export-upload')?.addEventListener('click', () => {
      this.exportGitHubJson();
      const repo = (this.githubConfig?.repo || 'Acky-volley/math-archive').trim();
      const branch = (this.githubConfig?.branch || 'main').trim();
      window.open(`https://github.com/${repo}/upload/${branch}`, '_blank', 'noopener');
    });
    document.getElementById('btn-banner-open-sync')?.addEventListener('click', () => {
      this.navigateTo('admin');
      this.setAdminTab('data-transfer');
    });
    document.getElementById('btn-random').addEventListener('click', () => this.openRandomQuestionPage());
    document.getElementById('btn-close-modal')?.addEventListener('click', () => this.closeRandomModal());
    document.getElementById('btn-close-modal-bottom')?.addEventListener('click', () => this.closeRandomModal());
    document.getElementById('btn-next-random')?.addEventListener('click', () => this.showRandomQuestion());
    document.querySelector('.modal-backdrop')?.addEventListener('click', () => this.closeRandomModal());

    // 空状態からの追加ボタン
    document.getElementById('btn-empty-add').addEventListener('click', () => {
      this.navigateTo('admin');
      this.setAdminTab('editor');
    });

    // 管理モードのタブ切り替え
    document.querySelectorAll('.admin-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const tabName = tab.getAttribute('data-tab');
        this.setAdminTab(tabName);
      });
    });

    // 数式ツールバーボタン
    document.querySelectorAll('.btn-math').forEach(btn => {
      if (btn.id === 'btn-insert-image') return;
      btn.addEventListener('click', () => {
        const insertText = btn.getAttribute('data-insert');
        if (insertText) this.insertMathSnippet(insertText);
      });
    });

    // 画像挿入ボタン & ファイル選択
    const imgBtn = document.getElementById('btn-insert-image');
    const imgInput = document.getElementById('editor-image-input');
    if (imgBtn && imgInput) {
      imgBtn.addEventListener('click', () => {
        imgInput.click();
      });
      imgInput.addEventListener('change', async (e) => {
        if (e.target.files && e.target.files.length > 0) {
          await this.handleImageFilesInsert(e.target.files, this.lastActiveTextarea);
          e.target.value = '';
        }
      });
    }

    // エディタのリアルタイムプレビュー & 画像貼り付け(Ctrl+V)・ドラッグ&ドロップ
    this.bindEditorPreview('form-problem', 'preview-problem');
    this.bindEditorPreview('form-hint', 'preview-hint');
    this.bindEditorPreview('form-solution', 'preview-solution');
    this.bindEditorPreview('form-alternative', 'preview-alternative');

    // フォーム送信
    document.getElementById('question-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // フォームキャンセル
    document.getElementById('btn-cancel-edit').addEventListener('click', () => {
      const targetId = this.editingId;
      this.resetForm();
      if (targetId) {
        this.openQuestionDetail(targetId);
      } else {
        this.navigateTo('view');
      }
    });

    // データ管理ボタン群
    document.getElementById('btn-save-gh-config')?.addEventListener('click', () => this.saveGitHubConfig());
    document.getElementById('btn-push-gh')?.addEventListener('click', () => this.pushToGitHub(false));
    document.getElementById('btn-pull-gh')?.addEventListener('click', () => this.pullFromGitHub());
    document.getElementById('btn-export-github-json').addEventListener('click', () => this.exportGitHubJson());
    document.getElementById('btn-backup-export').addEventListener('click', () => this.exportBackup());
    document.getElementById('file-import-json').addEventListener('change', (e) => this.importBackup(e));
    document.getElementById('btn-reload-samples').addEventListener('click', () => this.reloadSamples());
    document.getElementById('btn-reset-all').addEventListener('click', () => this.resetAllData());
  }

  // --------------------------------------------------------
  // 画面遷移 & URLハッシュルーティング (一覧 / 単問閲覧 / 管理)
  // --------------------------------------------------------
  handleHashChange() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#question/')) {
      const qId = decodeURIComponent(hash.replace('#question/', ''));
      this.openQuestionDetail(qId, false);
    } else if (hash === '#admin') {
      this.setMode('admin', false);
    } else {
      this.setMode('view', false);
    }
  }

  navigateTo(mode, questionId = null) {
    if (mode === 'detail' && questionId) {
      const targetHash = `#question/${encodeURIComponent(questionId)}`;
      if (window.location.hash === targetHash) {
        this.openQuestionDetail(questionId, false);
      } else {
        window.location.hash = targetHash;
      }
    } else if (mode === 'admin') {
      if (window.location.hash === '#admin') {
        this.setMode('admin', false);
      } else {
        window.location.hash = '#admin';
      }
    } else {
      if (window.location.hash) {
        history.pushState("", document.title, window.location.pathname + window.location.search);
      }
      this.setMode('view', false);
    }
  }

  setMode(mode, updateHash = true) {
    if (updateHash) {
      this.navigateTo(mode, this.currentQuestionId);
      return;
    }

    this.currentMode = mode;
    const viewSection = document.getElementById('view-mode');
    const detailSection = document.getElementById('detail-mode');
    const adminSection = document.getElementById('admin-mode');
    const modeIcon = document.getElementById('mode-icon');
    const modeText = document.getElementById('mode-text');

    viewSection?.classList.remove('active');
    detailSection?.classList.remove('active');
    adminSection?.classList.remove('active');

    if (mode === 'admin') {
      adminSection?.classList.add('active');
      modeIcon?.setAttribute('data-lucide', 'arrow-left');
      if (modeText) modeText.textContent = '問題一覧に戻る';
      this.renderAdminTable();
      this.updateAdminCount();
    } else if (mode === 'detail') {
      detailSection?.classList.add('active');
      modeIcon?.setAttribute('data-lucide', 'plus-circle');
      if (modeText) modeText.textContent = '問題を追加・管理';
    } else {
      viewSection?.classList.add('active');
      modeIcon?.setAttribute('data-lucide', 'plus-circle');
      if (modeText) modeText.textContent = '問題を追加・管理';
      this.render();
    }
    this.refreshIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMode() {
    if (this.currentMode === 'admin') {
      this.navigateTo('view');
    } else {
      this.navigateTo('admin');
    }
  }

  setAdminTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-pane').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabName}`);
    });
    if (tabName === 'manage-list') {
      this.renderAdminTable();
    }
    this.refreshIcons();
  }

  // --------------------------------------------------------
  // 数式・Markdown レンダリング補助 (連立方程式・複数行数式完全対応)
  // --------------------------------------------------------
  normalizeLatex(latex, displayMode = false) {
    if (!latex) return '';
    let s = latex.trim();

    // 1. 日本語IME由来の全角バックスラッシュや矢印記号を正規化 (増減表対応)
    s = s.replace(/＼/g, '\\')
         .replace(/↗/g, '\\nearrow ')
         .replace(/↘/g, '\\searrow ')
         .replace(/↖/g, '\\nwarrow ')
         .replace(/↙/g, '\\swarrow ')
         .replace(/⤴/g, '\\hookrightarrow ')
         .replace(/⤵/g, '\\curvearrowright ');

    // 2. \left{ や \right} のバックスラッシュ抜けを自動補正 (\left\{, \right\})
    s = s.replace(/\\left\s*\{/g, '\\left\\{');
    s = s.replace(/\\right\s*\}/g, '\\right\\}');

    // 3. \begin{tabular}{...} ... \end{tabular} を KaTeX 対応の \begin{array}{...} に変換 (増減表対応)
    s = s.replace(/\\begin\{tabular\}(\{[^{}]*\})?([\s\S]*?)\\end\{tabular\}/g, (_, colSpec, body) => {
      const cleanedBody = body.replace(/(?<!\\)\$([^$]+?)(?<!\\)\$/g, '$1');
      return `\\begin{array}${colSpec || '{cccccccc}'}${cleanedBody}\\end{array}`;
    });

    // 4. \systeme{eq1, eq2, ...} 記法を \begin{cases} ... \end{cases} に変換
    s = s.replace(/\\systeme(?:\[[^\]]*\])?\{([^{}]+)\}/g, (_, body) => {
      const rows = body.split(',').map(r => r.trim()).filter(Boolean).join(' \\\\ ');
      return `\\begin{cases} ${rows} \\end{cases}`;
    });

    // 5. \begin{numcases}{prefix} ... \end{numcases} / subnumcases 対応
    s = s.replace(/\\begin\{(sub)?numcases\}\{([^{}]*)\}([\s\S]*?)\\end\{(sub)?numcases\}/g, (_, _s1, prefix, body) => {
      return `${prefix}\\begin{dcases}${body}\\end{dcases}`;
    });

    // 6. \begin{empheq}[left=...]{align} ... \end{empheq} 対応
    s = s.replace(/\\begin\{empheq\}(?:\[[^\]]*\])?\{[a-zA-Z*]+\}([\s\S]*?)\\end\{empheq\}/g, (_, body) => {
      return `\\left\\{\\begin{aligned}${body}\\end{aligned}\\right.`;
    });

    // 7. \begin{eqnarray} / \begin{eqnarray*} を \begin{aligned} に変換 (KaTeX非対応環境の吸収)
    s = s.replace(/\\begin\{eqnarray\*?\}([\s\S]*?)\\end\{eqnarray\*?\}/g, (_, body) => {
      const converted = body.replace(/&\s*([^&\\\n]+?)\s*&/g, '&$1');
      return `\\begin{aligned}${converted}\\end{aligned}`;
    });

    // 8. \begin{equation} / \begin{equation*} を剥がす
    s = s.replace(/\\begin\{equation\*?\}([\s\S]*?)\\end\{equation\*?\}/g, '$1');

    // 9. \begin{array} の直後に列指定 {l} 等が省略されている場合は {cccccccc} を補完
    s = s.replace(/\\begin\{array\}(?!\s*\{)/g, '\\begin{array}{cccccccc}');

    // 10. インラインモードまたは \left 内部での align / gather 環境を aligned / gathered に変換
    if (!displayMode || /\\left\b/.test(s)) {
      s = s.replace(/\\begin\{align\*?\}/g, '\\begin{aligned}')
           .replace(/\\end\{align\*?\}/g, '\\end{aligned}')
           .replace(/\\begin\{gather\*?\}/g, '\\begin{gathered}')
           .replace(/\\end\{gather\*?\}/g, '\\end{gathered}');
    }

    // 11. 複数行環境内で、行末の単一「\」(改行前のバックスラッシュ1個ミス) を「\\」に補正
    s = s.replace(/(?<!\\)\\[ \t]*\n/g, '\\\\\n');

    // 12. cases / dcases / rcases / array / aligned / gathered 等で改行のみで「\\」が省略されている場合の自動補完
    const fixMissingLineBreaks = (input, envPattern) => {
      const regex = new RegExp(`\\\\begin\\{(${envPattern})\\}(\\{[^{}]*\\})?([\\s\\S]*?)\\\\end\\{\\1\\}`, 'g');
      return input.replace(regex, (match, env, colSpec, body) => {
        if (/\\begin\{/.test(body)) return match;
        const lines = body.split('\n');
        const nonEmptyIndices = [];
        lines.forEach((line, idx) => {
          if (line.trim().length > 0) nonEmptyIndices.push(idx);
        });
        if (nonEmptyIndices.length >= 2) {
          for (let i = 0; i < nonEmptyIndices.length - 1; i++) {
            const lineIdx = nonEmptyIndices[i];
            const trimmed = lines[lineIdx].trim();
            // すでに \\ や \\[2pt] や \cr や \hline / \hdashline / \cline で終わっている場合はスキップ
            if (!/(\\\\(?:\s*\[[^\]]*\])?|\\cr|\\hline|\\hdashline|\\cline\{[^{}]*\})\s*$/.test(trimmed)) {
              lines[lineIdx] = lines[lineIdx].replace(/\s*$/, ' \\\\');
            }
          }
        }
        return `\\begin{${env}}${colSpec || ''}${lines.join('\n')}\\end{${env}}`;
      });
    };
    s = fixMissingLineBreaks(s, 'cases|dcases|rcases|array');
    s = fixMissingLineBreaks(s, 'aligned|gathered|align\\*?');

    // 13. 増減表など \hline を含む \begin{array} の行間を見やすく自動調整 (\arraystretch)
    if (/\\begin\{array\}/.test(s) && /\\hline/.test(s) && !/\\arraystretch/.test(s)) {
      s = `\\def\\arraystretch{1.4}${s}`;
    }

    // 14. cases / aligned / array 等やインライン数式内の \tag{...} をエラーにならない表記に変換
    if (!displayMode || /\\begin\{(cases|dcases|rcases|aligned|gathered|array|pmatrix|bmatrix|matrix)\}/.test(s)) {
      s = s.replace(/\\tag\*?\{([^{}]*)\}/g, (_, label) => {
        const clean = label.trim();
        if (/^[①-⑳()]/.test(clean)) {
          return `\\quad \\text{${clean}}`;
        }
        return `\\quad \\text{(${clean})}`;
      });
    }

    return s;
  }

  renderMarkdownAndKaTeX(text, targetEl) {
    if (!text || !text.trim()) {
      targetEl.innerHTML = '';
      return;
    }

    let processed = text.replace(/\r\n?/g, '\n');

    // 0. 関数グラフ描画ブロック (```graph / ```plot / ```graph3d / ```plot3d / ```space) を抽出
    const graphTokens = [];
    processed = processed.replace(/```(graph3d|plot3d|space3d|space|graph|plot)[ \t]*\n([\s\S]*?)```/gi, (_, lang, spec) => {
      const id = graphTokens.length;
      const force3d = /^(?:graph3d|plot3d|space3d|space)$/i.test(lang);
      graphTokens.push(force3d ? `dim: 3\n${spec}` : spec);
      return `\n\n%%GRAPHTOKEN${id}%%\n\n`;
    });

    // 1. コードブロック (`...`, ```...```) を一時退避
    const codeTokens = [];
    const addCodeToken = (code) => {
      const id = codeTokens.length;
      codeTokens.push(code);
      return `%%CODETOKEN${id}%%`;
    };
    processed = processed.replace(/```[\s\S]*?```/g, (m) => addCodeToken(m));
    processed = processed.replace(/`[^`\n]+`/g, (m) => addCodeToken(m));

    // 2. Marked が `\\` や `\{` や `_` や改行を破壊する前に数式ブロックを抽出して保護
    const mathTokens = [];
    const addMathToken = (math, display) => {
      const id = mathTokens.length;
      mathTokens.push({ math, display });
      return `%%MATHTOKEN${id}%%`;
    };

    // (a) $$ ... $$ (別行数式)
    processed = processed.replace(/\$\$([\s\S]+?)\$\$/g, (_, math) => addMathToken(math, true));

    // (b) \[ ... \] (別行数式)
    processed = processed.replace(/\\\[([\s\S]+?)\\\]/g, (_, math) => addMathToken(math, true));

    // (c) \( ... \) (インライン数式)
    processed = processed.replace(/\\\(([\s\S]+?)\\\)/g, (_, math) => addMathToken(math, false));

    // (d) $ ... $ (インライン・複数行数式)
    processed = processed.replace(/(?<!\\)\$(?!\$)((?:\\[\s\S]|[^$\\])+?)\$/g, (_, math) => addMathToken(math, false));

    // (e) $ や $$ で囲まれていない裸の \left\{ ... \right. (連立方程式など)
    processed = processed.replace(/\\left\s*(?:\\\{|\{)[\s\S]*?\\right\s*(?:\.|\\\}|\})/g, (m) => addMathToken(m, true));

    // (f) $ や $$ で囲まれていない裸の LaTeX 環境 (\begin{cases}...\end{cases}, \begin{array}...\end{array}, \begin{tabular}...\end{tabular} 等)
    const bareEnvRegex = /\\begin\{(cases|dcases|rcases|numcases|subnumcases|empheq|align\*?|aligned|alignat\*?|alignedat|gather\*?|gathered|equation\*?|eqnarray\*?|array|tabular|matrix|pmatrix|bmatrix|Bmatrix|vmatrix|Vmatrix)\}[\s\S]*?\\end\{\1\}/g;
    processed = processed.replace(bareEnvRegex, (m) => addMathToken(m, true));

    // (g) 裸の \systeme{...}
    processed = processed.replace(/\\systeme(?:\[[^\]]*\])?\{[^{}]+\}/g, (m) => addMathToken(m, true));

    // 3. コードブロックを戻してから Markdown を HTML に変換
    processed = processed.replace(/%%CODETOKEN(\d+)%%/g, (_, idx) => codeTokens[Number(idx)] || '');
    let html = marked.parse(processed, {
      breaks: true,
      gfm: true
    });

    // 4. 保護していた数式トークンを KaTeX でレンダリングして埋め込む
    html = html.replace(/%%MATHTOKEN(\d+)%%/g, (_, idxStr) => {
      const token = mathTokens[Number(idxStr)];
      if (!token) return '';
      const normalized = this.normalizeLatex(token.math, token.display);
      if (window.katex) {
        try {
          return window.katex.renderToString(normalized, {
            displayMode: token.display,
            throwOnError: false,
            errorColor: '#ef4444',
            strict: false,
            trust: true
          });
        } catch (e) {
          console.warn('KaTeX render error:', e);
        }
      }
      return token.display ? `$$${this.escapeHtml(normalized)}$$` : `$${this.escapeHtml(normalized)}$`;
    });

    // 5. グラフトークンをコンテナ要素に置換
    html = html.replace(/(?:<p>\s*)?%%GRAPHTOKEN(\d+)%%(?:\s*<\/p>)?/g, (_, idxStr) => {
      return `<div class="math-graph-widget" data-graph-idx="${idxStr}"></div>`;
    });

    targetEl.innerHTML = html;

    // 6. インタラクティブグラフウィジェットをマウント
    if (graphTokens.length > 0 && !targetEl.classList.contains('index-card-preview')) {
      targetEl.querySelectorAll('.math-graph-widget[data-graph-idx]').forEach(widgetEl => {
        const idx = Number(widgetEl.getAttribute('data-graph-idx'));
        if (graphTokens[idx] !== undefined) {
          this.mountGraphWidget(widgetEl, graphTokens[idx]);
        }
      });
    }

    // 7. 貼り付け画像 (img:img-xxx または通常の画像) の解決・サイズ指定・拡大ライトボックス設定
    this.enhanceRenderedImages(targetEl);
  }

  getImageDataUrl(imgId) {
    if (!imgId) return null;
    if (this.activeImages && this.activeImages[imgId]) {
      return this.activeImages[imgId];
    }
    for (const q of this.questions) {
      if (q.images && q.images[imgId]) {
        return q.images[imgId];
      }
    }
    return null;
  }

  enhanceRenderedImages(targetEl) {
    if (!targetEl) return;
    const isIndexPreview = targetEl.classList.contains('index-card-preview');
    targetEl.querySelectorAll('img').forEach(img => {
      const rawSrc = img.getAttribute('src') || '';
      if (rawSrc.startsWith('img:')) {
        const imgId = rawSrc.slice(4).trim();
        const resolved = this.getImageDataUrl(imgId);
        if (resolved) {
          img.src = resolved;
        }
      }

      // alt="図の説明|480" のようなサイズ指定とキャプションを解析
      const rawAlt = img.getAttribute('alt') || '';
      let caption = rawAlt.trim();
      let widthSpec = '';
      if (rawAlt.includes('|')) {
        const parts = rawAlt.split('|');
        const last = parts[parts.length - 1].trim();
        if (/^\d+(?:px|%)?$/.test(last)) {
          widthSpec = /^\d+$/.test(last) ? `${last}px` : last;
          caption = parts.slice(0, -1).join('|').trim();
        }
      }

      if (widthSpec && !isIndexPreview) {
        img.style.maxWidth = `min(100%, ${widthSpec})`;
      }
      img.setAttribute('alt', caption || '図');

      // キャプション付き figure ラッパー & クリック拡大
      if (!isIndexPreview) {
        if (caption && caption !== '図' && caption !== '画像' && !img.closest('figure')) {
          const fig = document.createElement('figure');
          fig.className = 'math-image-figure';
          img.parentNode.insertBefore(fig, img);
          fig.appendChild(img);
          const capEl = document.createElement('figcaption');
          capEl.className = 'math-image-caption';
          capEl.textContent = caption;
          fig.appendChild(capEl);
        }
        img.title = 'クリックで拡大表示';
        img.addEventListener('click', (e) => {
          e.stopPropagation();
          this.openImageLightbox(img.src, caption);
        });
      }
    });
  }

  openImageLightbox(src, caption = '') {
    if (!src) return;
    const overlay = document.createElement('div');
    overlay.className = 'image-lightbox-overlay';
    overlay.innerHTML = `
      <img src="${this.escapeHtml(src)}" alt="${this.escapeHtml(caption || '拡大画像')}">
      ${caption && caption !== '図' && caption !== '画像' ? `<div class="image-lightbox-caption">${this.escapeHtml(caption)}</div>` : ''}
    `;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  }

  compressImageFileToDataUrl(file, maxDim = 1000, quality = 0.85) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('画像の読み込みに失敗しました'));
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        if (file.type === 'image/svg+xml') {
          resolve(dataUrl);
          return;
        }
        const image = new Image();
        image.onerror = () => resolve(dataUrl);
        image.onload = () => {
          let w = image.naturalWidth || image.width;
          let h = image.naturalHeight || image.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(image, 0, 0, w, h);
          let out = canvas.toDataURL('image/webp', quality);
          if (!out.startsWith('data:image/webp')) {
            out = canvas.toDataURL('image/png');
          }
          resolve(out);
        };
        image.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  async handleImageFilesInsert(fileList, targetTextarea = null) {
    const files = Array.from(fileList || []).filter(f => f && f.type && f.type.startsWith('image/'));
    if (files.length === 0) return;

    let target = targetTextarea || this.lastActiveTextarea || document.activeElement;
    if (!target || target.tagName !== 'TEXTAREA') {
      target = document.getElementById('form-problem');
    }

    for (const file of files) {
      try {
        const dataUrl = await this.compressImageFileToDataUrl(file);
        const existingCount = Object.keys(this.activeImages || {}).length + 1;
        const suffix = Math.random().toString(36).slice(2, 6);
        const imgId = `img-${existingCount}-${suffix}`;
        this.activeImages[imgId] = dataUrl;

        const baseName = (file.name || '').replace(/\.[^.]+$/, '').trim();
        const label = baseName && !/^image$/i.test(baseName) ? baseName : '図';
        const snippet = `\n![${label}|480](img:${imgId})\n`;

        const start = target.selectionStart || 0;
        const end = target.selectionEnd || 0;
        const val = target.value;
        target.value = val.substring(0, start) + snippet + val.substring(end);
        target.selectionStart = target.selectionEnd = start + snippet.length;
        target.focus();
        target.dispatchEvent(new Event('input'));
        this.showToast('🖼️ 画像を貼り付けました（"|480" の数値で表示幅を調整できます）');
      } catch (err) {
        console.error('Image insert error:', err);
        this.showToast('⚠️ 画像の挿入に失敗しました');
      }
    }
  }

  // --------------------------------------------------------
  // インタラクティブ関数グラフ描画エンジン (Canvas / 数式・不等式・任意座標軸パーサー)
  // --------------------------------------------------------
  formatAxisLabelText(raw) {
    if (raw === undefined || raw === null) return '';
    return String(raw)
      .trim()
      .replace(/^\$+|\$+$/g, '')
      .replace(/\\alpha\b/g, 'α')
      .replace(/\\beta\b/g, 'β')
      .replace(/\\gamma\b/g, 'γ')
      .replace(/\\delta\b/g, 'δ')
      .replace(/\\theta\b/g, 'θ')
      .replace(/\\lambda\b/g, 'λ')
      .replace(/\\mu\b/g, 'μ')
      .replace(/\\pi\b/g, 'π')
      .replace(/\\sigma\b/g, 'σ')
      .replace(/\\tau\b/g, 'τ')
      .replace(/\\phi\b/g, 'φ')
      .replace(/\\omega\b/g, 'ω')
      .replace(/\\Delta\b/g, 'Δ')
      .replace(/\\Omega\b/g, 'Ω')
      .trim();
  }

  extractAxisVariableName(axisLabel, fallbackVar) {
    if (!axisLabel) return fallbackVar;
    const cleaned = this.formatAxisLabelText(axisLabel)
      .replace(/軸$/, '')
      .replace(/\s*\(.*?\)\s*$/, '')
      .trim();
    if (/^[a-zA-Zαβγδθλμστφω]$/.test(cleaned)) {
      return cleaned;
    }
    return fallbackVar;
  }

  // Canvas 2D 描画用ラベル整形 (\sqrt{2} -> √2, sqrt(x+1) -> √(x+1), \frac{a}{b} -> a/b 等)
  formatCanvasMathLabel(raw) {
    if (raw === undefined || raw === null) return '';
    let s = this.formatAxisLabelText(raw);
    for (let i = 0; i < 4; i++) {
      s = s.replace(/\\sqrt\s*\[\s*3\s*\]\s*\{([^{}]*)\}/g, (_, a) => /^[a-zA-Z0-9α-ω]+$/.test(a.trim()) ? `∛${a.trim()}` : `∛(${a.trim()})`);
      s = s.replace(/\\sqrt\s*\[\s*4\s*\]\s*\{([^{}]*)\}/g, (_, a) => /^[a-zA-Z0-9α-ω]+$/.test(a.trim()) ? `∜${a.trim()}` : `∜(${a.trim()})`);
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, (_, a) => /^[a-zA-Z0-9α-ω]+$/.test(a.trim()) ? `√${a.trim()}` : `√(${a.trim()})`);
      s = s.replace(/\bsqrt\s*\(\s*([^()]+)\s*\)/gi, (_, a) => /^[a-zA-Z0-9α-ω]+$/.test(a.trim()) ? `√${a.trim()}` : `√(${a.trim()})`);
      s = s.replace(/\bcbrt\s*\(\s*([^()]+)\s*\)/gi, (_, a) => /^[a-zA-Z0-9α-ω]+$/.test(a.trim()) ? `∛${a.trim()}` : `∛(${a.trim()})`);
      s = s.replace(/\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1/$2');
      s = s.replace(/\^\s*\{([^{}]*)\}/g, '^$1');
    }
    s = s.replace(/\\sqrt\s*([a-zA-Z0-9α-ω]+)/g, '√$1')
         .replace(/\\(?:leqq|leqslant|le)\b|<=/g, '≦')
         .replace(/\\(?:geqq|geqslant|ge)\b|>=/g, '≧')
         .replace(/\\cdot\b/g, '・')
         .replace(/\\times\b/g, '×');
    return s;
  }

  convertUnicodeMathToLatex(str) {
    return String(str || '')
      .replace(/√\s*\{([^{}]+)\}/g, '\\sqrt{$1}')
      .replace(/√\s*\(([^()]+)\)/g, '\\sqrt{$1}')
      .replace(/√\s*([a-zA-Z0-9α-ω]+)/g, '\\sqrt{$1}')
      .replace(/∛\s*\{([^{}]+)\}/g, '\\sqrt[3]{$1}')
      .replace(/∛\s*\(([^()]+)\)/g, '\\sqrt[3]{$1}')
      .replace(/∛\s*([a-zA-Z0-9α-ω]+)/g, '\\sqrt[3]{$1}')
      .replace(/∜\s*\{([^{}]+)\}/g, '\\sqrt[4]{$1}')
      .replace(/∜\s*\(([^()]+)\)/g, '\\sqrt[4]{$1}')
      .replace(/∜\s*([a-zA-Z0-9α-ω]+)/g, '\\sqrt[4]{$1}')
      .replace(/<=/g, ' \\leqq ')
      .replace(/>=/g, ' \\geqq ')
      .replace(/[≦≤]/g, ' \\leqq ')
      .replace(/[≧≥]/g, ' \\geqq ')
      .replace(/₁/g, '_1')
      .replace(/₂/g, '_2')
      .replace(/₃/g, '_3')
      .replace(/₄/g, '_4');
  }

  // グラフタイトル・下部凡例・点ラベル用の完全 LaTeX (KaTeX) レンダリング
  renderGraphLabelHtml(raw) {
    if (raw === undefined || raw === null) return '';
    const str = String(raw).trim();
    if (!str) return '';
    if (!window.katex) {
      return this.escapeHtml(this.formatCanvasMathLabel(str));
    }

    const renderMathSegment = (seg) => {
      const trimmed = seg.trim();
      if (!trimmed) return this.escapeHtml(seg);
      // 記号のみの区切り文字 (コロンやスラッシュ単体など) はそのままエスケープ
      if (/^[:：,、/／・|\-\s[\]()]+$/.test(trimmed)) {
        return this.escapeHtml(seg);
      }
      const leadSpace = /^\s+/.test(seg) ? ' ' : '';
      const trailSpace = /\s+$/.test(seg) ? ' ' : '';
      const latex = this.convertUnicodeMathToLatex(trimmed);
      try {
        return leadSpace + window.katex.renderToString(latex, {
          throwOnError: false,
          strict: false,
          trust: true
        }) + trailSpace;
      } catch (_) {
        return this.escapeHtml(this.formatCanvasMathLabel(seg));
      }
    };

    const renderMixedSegment = (input) => {
      // 中括弧 { ... } の外にある日本語文字ランと数式ランを自動分離して数式部分を丸ごと KaTeX で描画
      const runs = [];
      let curr = '';
      let currIsJp = null;
      let braceDepth = 0;
      const isJpChar = (ch) => /[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\uFF00-\uFFEF]/.test(ch);

      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === '{') braceDepth++;
        else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);

        const jp = braceDepth === 0 && isJpChar(ch);
        if (currIsJp === null) {
          currIsJp = jp;
          curr = ch;
        } else if (jp === currIsJp) {
          curr += ch;
        } else {
          runs.push({ text: curr, isJp: currIsJp });
          curr = ch;
          currIsJp = jp;
        }
      }
      if (curr) runs.push({ text: curr, isJp: currIsJp });

      return runs.map(r => r.isJp ? this.escapeHtml(r.text) : renderMathSegment(r.text)).join('');
    };

    // 1. $...$ が明示されている場合は $...$ 内を KaTeX、外側も自動判定で描画
    if (str.includes('$')) {
      const parts = str.split(/(\$(?:\\.|[^$])+\$)/g);
      return parts.map(part => {
        if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
          return renderMathSegment(part.slice(1, -1));
        }
        return renderMixedSegment(part);
      }).join('');
    }

    // 2. $...$ なしで直接書かれた LaTeX / 数式 (例: y = \dfrac{2x^2-2x+2}{x+1}) を丸ごと KaTeX 描画
    return renderMixedSegment(str);
  }

  extractParenPair(str) {
    const s = String(str || '').trim();
    const openIdx = s.indexOf('(');
    const closeIdx = s.lastIndexOf(')');
    if (openIdx === -1 || closeIdx <= openIdx) return null;
    const inner = s.slice(openIdx + 1, closeIdx);
    let depth = 0;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (ch === '(' || ch === '{' || ch === '[') depth++;
      else if (ch === ')' || ch === '}' || ch === ']') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        return [inner.slice(0, i).trim(), inner.slice(i + 1).trim()];
      }
    }
    return null;
  }

  compileMathExpr2D(rawExpr, primaryVar = 'x', xVar = 'x', yVar = 'y') {
    if (!rawExpr || !String(rawExpr).trim()) return () => NaN;
    // ツールバーから $\sqrt{x}$ 等が挿入されてもそのまま動くよう $ をすべて除去
    let s = String(rawExpr).trim().replace(/\$/g, '').trim();

    // 全角記号・LaTeX構文の正規化
    s = s.replace(/＋/g, '+')
         .replace(/[－−–—]/g, '-')
         .replace(/[＊×]/g, '*')
         .replace(/\\times\b|\\cdot\b/g, '*')
         .replace(/[／÷]/g, '/')
         .replace(/\\div\b/g, '/')
         .replace(/＾/g, '^')
         .replace(/（/g, '(')
         .replace(/）/g, ')')
         .replace(/｜/g, '|')
         .replace(/\\left|\\right/g, '');

    // ネストされた中括弧 { } にも対応した \sqrt[n]{a}, \sqrt{a}, √{a}, \frac{a}{b}, ^{a} の段階的展開
    for (let i = 0; i < 8; i++) {
      const prev = s;
      s = s.replace(/\\sqrt\s*\[\s*([^\]]+?)\s*\]\s*\{([^{}]*)\}/g, 'nthroot(($1),($2))');
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, 'sqrt($1)');
      s = s.replace(/√\s*\{([^{}]*)\}/g, 'sqrt($1)');
      s = s.replace(/∛\s*\{([^{}]*)\}/g, 'cbrt($1)');
      s = s.replace(/∜\s*\{([^{}]*)\}/g, 'fourthroot($1)');
      s = s.replace(/\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
      s = s.replace(/\^\s*\{([^{}]*)\}/g, '^($1)');
      if (s === prev) {
        // これ以上 \sqrt や \frac が直接マッチしない場合、内側の汎用 { ... } を ( ... ) に変換して外側を解く
        const unlocked = s.replace(/\{([^{}]*)\}/g, '($1)');
        if (unlocked === s) break;
        s = unlocked;
      }
    }
    s = s.replace(/\{/g, '(').replace(/\}/g, ')');

    // |expr| を abs(expr) に変換
    for (let i = 0; i < 3; i++) {
      const next = s.replace(/\|([^|]+)\|/g, 'abs($1)');
      if (next === s) break;
      s = next;
    }

    // ギリシャ文字変数の正規化と \sin, \cos, \sqrt 等のバックスラッシュ除去
    s = this.formatAxisLabelText(s);
    s = s.replace(/\\([a-zA-Z]+)/g, '$1');

    const nthRootFn = (n, val) => {
      if (!Number.isFinite(n) || !Number.isFinite(val) || n === 0) return NaN;
      if (n === 2) return Math.sqrt(val);
      if (n === 3) return Math.cbrt(val);
      if (val < 0) {
        const rounded = Math.round(n);
        if (Math.abs(n - rounded) < 1e-9 && Math.abs(rounded % 2) === 1) {
          return -Math.pow(-val, 1 / rounded);
        }
        return NaN;
      }
      return Math.pow(val, 1 / n);
    };

    const FUNC_MAP = {
      sin: Math.sin, cos: Math.cos, tan: Math.tan,
      asin: Math.asin, acos: Math.acos, atan: Math.atan,
      arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
      sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
      sec: (v) => 1 / Math.cos(v), csc: (v) => 1 / Math.sin(v), cot: (v) => 1 / Math.tan(v),
      log10: Math.log10, log2: Math.log2,
      log: (a, b) => (b !== undefined ? Math.log(b) / Math.log(a) : Math.log(a)),
      ln: Math.log,
      exp: Math.exp,
      sqrt: Math.sqrt,
      cbrt: Math.cbrt,
      fourthroot: (v) => Math.pow(v, 0.25),
      nthroot: nthRootFn,
      root: nthRootFn,
      pow: Math.pow,
      abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign
    };
    const FUNC_NAMES = Object.keys(FUNC_MAP).sort((a, b) => b.length - a.length);

    // トークナイザー (x, y, カスタム変数 xVar, yVar, および根号記号 √, ∛, ∜ に完全対応)
    const rawTokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/\d/.test(ch) || (ch === '.' && /\d/.test(s[i + 1] || ''))) {
        let numStr = '';
        while (i < s.length && /[\d.]/.test(s[i])) { numStr += s[i++]; }
        rawTokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
        continue;
      }
      if ('+-*/^'.includes(ch)) {
        rawTokens.push({ type: 'OP', value: ch });
        i++;
        continue;
      }
      if (ch === '(') { rawTokens.push({ type: 'LPAREN' }); i++; continue; }
      if (ch === ')') { rawTokens.push({ type: 'RPAREN' }); i++; continue; }
      if (ch === ',') { rawTokens.push({ type: 'COMMA' }); i++; continue; }
      if (ch === 'π') { rawTokens.push({ type: 'CONST', value: Math.PI }); i++; continue; }
      if (ch === '√') { rawTokens.push({ type: 'FUNC', fn: Math.sqrt, name: 'sqrt' }); i++; continue; }
      if (ch === '∛') { rawTokens.push({ type: 'FUNC', fn: Math.cbrt, name: 'cbrt' }); i++; continue; }
      if (ch === '∜') { rawTokens.push({ type: 'FUNC', fn: FUNC_MAP.fourthroot, name: 'fourthroot' }); i++; continue; }

      if (/[a-zA-Zαβγδθλμστφω]/.test(ch)) {
        const rest = s.slice(i);
        let matched = false;
        for (const fn of FUNC_NAMES) {
          if (rest.toLowerCase().startsWith(fn)) {
            const after = rest[fn.length] || '';
            if (!/[a-zA-Z]/.test(after) || /^[xyzt]$/i.test(after) || after === xVar || after === yVar) {
              rawTokens.push({ type: 'FUNC', fn: FUNC_MAP[fn], name: fn });
              i += fn.length;
              matched = true;
              break;
            }
          }
        }
        if (matched) continue;

        if (rest.toLowerCase().startsWith('pi')) {
          rawTokens.push({ type: 'CONST', value: Math.PI });
          i += 2;
          continue;
        }
        // カスタム軸変数 (例: a軸 -> xVar='a', b軸 -> yVar='b') を優先判定
        if (ch === xVar || (xVar.toLowerCase() !== yVar.toLowerCase() && ch.toLowerCase() === xVar.toLowerCase())) {
          rawTokens.push({ type: 'VAR_X' });
          i++;
          continue;
        }
        if (ch === yVar || (xVar.toLowerCase() !== yVar.toLowerCase() && ch.toLowerCase() === yVar.toLowerCase())) {
          rawTokens.push({ type: 'VAR_Y' });
          i++;
          continue;
        }
        if ((ch === 'x' || ch === 'X') && yVar.toLowerCase() !== 'x') {
          rawTokens.push({ type: 'VAR_X' });
          i++;
          continue;
        }
        if ((ch === 'y' || ch === 'Y') && xVar.toLowerCase() !== 'y') {
          rawTokens.push({ type: 'VAR_Y' });
          i++;
          continue;
        }
        if (ch.toLowerCase() === primaryVar.toLowerCase()) {
          rawTokens.push({ type: 'VAR_X' });
          i++;
          continue;
        }
        if (ch === 'e' || ch === 'E') {
          rawTokens.push({ type: 'CONST', value: Math.E });
          i++;
          continue;
        }
        rawTokens.push({ type: 'VAR_X' });
        i++;
        continue;
      }
      i++;
    }

    // 暗黙の乗算 (*) を補完 (例: 2x -> 2*x, 2xy -> 2*x*y, (x-y)(x+y) -> (x-y)*(x+y))
    const isValToken = (t) => t.type === 'NUMBER' || t.type === 'CONST' || t.type === 'VAR_X' || t.type === 'VAR_Y' || t.type === 'RPAREN';
    const isRightValToken = (t) => t.type === 'NUMBER' || t.type === 'CONST' || t.type === 'VAR_X' || t.type === 'VAR_Y' || t.type === 'FUNC' || t.type === 'LPAREN';
    const tokens = [];
    for (let k = 0; k < rawTokens.length; k++) {
      const curr = rawTokens[k];
      if (k > 0 && isValToken(rawTokens[k - 1]) && isRightValToken(curr)) {
        tokens.push({ type: 'OP', value: '*' });
      }
      tokens.push(curr);
    }

    // 再帰下降パーサー (-x^2 = -(x^2), e^-x = e^(-x))
    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const parseExpr = () => {
      let left = parseTerm();
      while (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        const prevLeft = left;
        left = op === '+' ? (x, y) => prevLeft(x, y) + right(x, y) : (x, y) => prevLeft(x, y) - right(x, y);
      }
      return left;
    };

    const parseTerm = () => {
      let left = parseUnary();
      while (peek() && peek().type === 'OP' && (peek().value === '*' || peek().value === '/')) {
        const op = consume().value;
        const right = parseUnary();
        const prevLeft = left;
        left = op === '*' ? (x, y) => prevLeft(x, y) * right(x, y) : (x, y) => prevLeft(x, y) / right(x, y);
      }
      return left;
    };

    const parseUnary = () => {
      if (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const operand = parseUnary();
        return op === '-' ? (x, y) => -operand(x, y) : operand;
      }
      return parsePower();
    };

    const parsePower = () => {
      const base = parsePrimary();
      if (peek() && peek().type === 'OP' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        return (x, y) => Math.pow(base(x, y), exp(x, y));
      }
      return base;
    };

    const parsePrimary = () => {
      const t = peek();
      if (!t) return () => NaN;
      if (t.type === 'NUMBER') { consume(); const val = t.value; return () => val; }
      if (t.type === 'CONST') { consume(); const val = t.value; return () => val; }
      if (t.type === 'VAR_X') { consume(); return (x) => x; }
      if (t.type === 'VAR_Y') { consume(); return (_, y) => y; }
      if (t.type === 'FUNC') {
        consume();
        const fn = t.fn;
        if (peek() && peek().type === 'LPAREN') {
          consume();
          const arg1 = parseExpr();
          if (peek() && peek().type === 'COMMA') {
            consume();
            const arg2 = parseExpr();
            if (peek() && peek().type === 'RPAREN') consume();
            return (x, y) => fn(arg1(x, y), arg2(x, y));
          }
          if (peek() && peek().type === 'RPAREN') consume();
          return (x, y) => fn(arg1(x, y));
        }
        const arg = parseUnary();
        return (x, y) => fn(arg(x, y));
      }
      if (t.type === 'LPAREN') {
        consume();
        const inner = parseExpr();
        if (peek() && peek().type === 'RPAREN') consume();
        return inner;
      }
      consume();
      return () => NaN;
    };

    try {
      const ast = parseExpr();
      return (x, y = 0) => {
        try {
          const res = ast(x, y);
          return typeof res === 'number' ? res : NaN;
        } catch (_) {
          return NaN;
        }
      };
    } catch (_) {
      return () => NaN;
    }
  }

  compileMathExpr(rawExpr, varName = 'x', xVar = 'x', yVar = 'y') {
    const fn2d = this.compileMathExpr2D(rawExpr, varName, xVar, yVar);
    if (varName === yVar || (varName.toLowerCase() === 'y' && xVar.toLowerCase() !== 'y')) {
      return (y) => fn2d(0, y);
    }
    return (x) => fn2d(x, 0);
  }

  evalMathConst(exprStr, fallback = 0) {
    if (exprStr === undefined || exprStr === null) return fallback;
    const trimmed = String(exprStr).trim().replace(/\$/g, '').trim();
    if (!trimmed) return fallback;
    if (/^[+]?\s*(?:\\infty|infty|inf|∞)$/i.test(trimmed)) return Infinity;
    if (/^[-－−]\s*(?:\\infty|infty|inf|∞)$/i.test(trimmed)) return -Infinity;
    const val = this.compileMathExpr2D(trimmed)(0, 0);
    return Number.isFinite(val) ? val : fallback;
  }

  parseBracketPair(str, fallback = [-5, 5]) {
    const s = String(str || '').trim();
    const openIdx = s.search(/[\[(]/);
    const closeIdx = Math.max(s.lastIndexOf(']'), s.lastIndexOf(')'));
    if (openIdx === -1 || closeIdx <= openIdx) return fallback;
    const inner = s.slice(openIdx + 1, closeIdx);
    let depth = 0;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (ch === '(' || ch === '{' || ch === '[') depth++;
      else if (ch === ')' || ch === '}' || ch === ']') depth = Math.max(0, depth - 1);
      else if (ch === ',' && depth === 0) {
        const defA = Array.isArray(fallback) ? fallback[0] : -Infinity;
        const defB = Array.isArray(fallback) ? fallback[1] : Infinity;
        const a = this.evalMathConst(inner.slice(0, i), defA);
        const b = this.evalMathConst(inner.slice(i + 1), defB);
        return a < b ? [a, b] : fallback;
      }
    }
    return fallback;
  }

  // 単一変数のみの定義域不等式 (例: 0 <= a <= 1/\sqrt{3}, 1/\sqrt{3} < a < 1, a >= 1) から区間 [min, max] を抽出
  extractPureVarInterval(clause, exactVarRegex, hasOtherVarRegex) {
    if (hasOtherVarRegex.test(clause)) return null;
    const norm = this.normalizeInequalityOperators(clause);
    const tokens = norm.split(/(<=|>=|<|>)/).map(t => t.trim());
    if (tokens.length < 3) return null;

    let min = -Infinity;
    let max = Infinity;
    let minStrict = false;
    let maxStrict = false;
    let matchedAny = false;

    for (let i = 0; i <= tokens.length - 3; i += 2) {
      const lhs = tokens[i];
      const op = tokens[i + 1];
      const rhs = tokens[i + 2];
      if (exactVarRegex.test(lhs) && !exactVarRegex.test(rhs)) {
        const c = this.evalMathConst(rhs, NaN);
        if (Number.isNaN(c)) return null;
        if (op === '>=' || op === '>') {
          if (c > min) { min = c; minStrict = (op === '>'); }
        } else {
          if (c < max) { max = c; maxStrict = (op === '<'); }
        }
        matchedAny = true;
      } else if (exactVarRegex.test(rhs) && !exactVarRegex.test(lhs)) {
        const c = this.evalMathConst(lhs, NaN);
        if (Number.isNaN(c)) return null;
        if (op === '<=' || op === '<') {
          if (c > min) { min = c; minStrict = (op === '<'); }
        } else {
          if (c < max) { max = c; maxStrict = (op === '>'); }
        }
        matchedAny = true;
      } else {
        return null;
      }
    }
    if (!matchedAny || !(min < max)) return null;
    return { range: [min, max], minStrict, maxStrict };
  }

  normalizeInequalityOperators(str) {
    return String(str)
      .replace(/\\(?:leqq|leqslant|le)\b|[≦≤]/g, '<=')
      .replace(/\\(?:geqq|geqslant|ge)\b|[≧≥]/g, '>=')
      .replace(/\\lt\b/g, '<')
      .replace(/\\gt\b/g, '>');
  }

  formatInequalityDisplay(str) {
    return String(str)
      .replace(/<=/g, ' ≦ ')
      .replace(/>=/g, ' ≧ ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  normalizeHatchStyle(raw) {
    if (!raw) return 'auto';
    const v = String(raw).trim().toLowerCase();
    if (v === '/' || v === 'slash' || v === 'right' || v === '45') return '/';
    if (v === '\\' || v === 'backslash' || v === 'left' || v === '-45' || v === 'reverse') return '\\';
    if (v === 'cross' || v === 'x' || v === 'grid' || v === 'both') return 'cross';
    if (v === 'steep/' || v === '60') return 'steep/';
    if (v === 'steep\\' || v === '-60') return 'steep\\';
    if (v === 'none' || v === 'solid' || v === 'false' || v === 'off') return 'none';
    return 'auto';
  }

  splitTopLevelOrBranches(rawText) {
    const s = String(rawText || '').trim();
    if (!s) return [];
    const branches = [];
    let start = 0;
    let depth = 0;
    let i = 0;

    while (i < s.length) {
      const ch = s[i];
      if (ch === '(' || ch === '[' || ch === '{') { depth++; i++; continue; }
      if (ch === ')' || ch === ']' || ch === '}') { depth = Math.max(0, depth - 1); i++; continue; }

      if (depth === 0) {
        if (s.slice(i, i + 2) === '||') {
          branches.push(s.slice(start, i).trim());
          i += 2;
          start = i;
          continue;
        }
        if (s.slice(i, i + 3) === 'または') {
          branches.push(s.slice(start, i).trim());
          i += 3;
          start = i;
          continue;
        }
        if (ch === '∪') {
          branches.push(s.slice(start, i).trim());
          i += 1;
          start = i;
          continue;
        }
        const rest = s.slice(i);
        const orMatch = rest.match(/^(?:\s+)or(?:\s+)/i);
        if (orMatch) {
          branches.push(s.slice(start, i).trim());
          i += orMatch[0].length;
          start = i;
          continue;
        }
      }
      i++;
    }
    branches.push(s.slice(start).trim());

    // 各分岐の外側全体が (...) で囲まれており、中身に不等式やカンマを含む場合のみ外側の括弧を剥がす
    return branches.filter(Boolean).map(b => {
      let trimmed = b.trim();
      if (trimmed.startsWith('(') && trimmed.endsWith(')')) {
        let d = 0;
        let wrapsAll = true;
        for (let k = 0; k < trimmed.length - 1; k++) {
          if (trimmed[k] === '(') d++;
          else if (trimmed[k] === ')') {
            d--;
            if (d === 0) { wrapsAll = false; break; }
          }
        }
        if (wrapsAll) {
          const inner = trimmed.slice(1, -1).trim();
          const normInner = this.normalizeInequalityOperators(inner);
          if (/(<=|>=|<|>)/.test(normInner)) {
            trimmed = inner;
          }
        }
      }
      return trimmed;
    });
  }

  parseSingleInequalityClause(clause, color, opts, addBoundaryCurve = true, xVar = 'x', yVar = 'y') {
    const norm = this.normalizeInequalityOperators(clause);
    const tokens = norm.split(/(<=|>=|<|>)/).map(t => t.trim());
    if (tokens.length < 3) return [];

    // a <= b <= c のような連なった不等式も分解して両方サポート
    const pairs = [];
    for (let i = 0; i <= tokens.length - 3; i += 2) {
      const lhs = tokens[i];
      const op = tokens[i + 1];
      const rhs = tokens[i + 2];
      if (lhs && op && rhs) {
        pairs.push({ lhs, op, rhs });
      }
    }

    const escapeRx = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const xVarPat = xVar.toLowerCase() === 'x' ? '[xX]' : `(?:[xX]|${escapeRx(xVar)})`;
    const yVarPat = yVar.toLowerCase() === 'y' ? '[yY]' : `(?:[yY]|${escapeRx(yVar)})`;
    const exactXRegex = new RegExp(`^${xVarPat}$`);
    const exactYRegex = new RegExp(`^${yVarPat}$`);
    const hasXRegex = new RegExp(`(?<![a-zA-Z])${xVarPat}(?![a-zA-Z])`);
    const hasYRegex = new RegExp(`(?<![a-zA-Z])${yVarPat}(?![a-zA-Z])`);

    const subDomain = opts._effectiveDomain || ((opts.domain || opts.x) ? this.parseBracketPair(opts.domain || opts.x, null) : null);
    const subRange = (opts.range || opts.y) ? this.parseBracketPair(opts.range || opts.y, null) : null;
    const minStrict = Boolean(opts._minStrict);
    const maxStrict = Boolean(opts._maxStrict);

    const results = [];
    pairs.forEach((p, idx) => {
      const fnL = this.compileMathExpr2D(p.lhs, 'x', xVar, yVar);
      const fnR = this.compileMathExpr2D(p.rhs, 'x', xVar, yVar);
      const diffFn = (x, y) => fnL(x, y) - fnR(x, y);
      const strict = p.op === '<' || p.op === '>';
      let baseCheckFn;
      if (p.op === '<=') baseCheckFn = (x, y) => diffFn(x, y) <= 1e-9;
      else if (p.op === '<') baseCheckFn = (x, y) => diffFn(x, y) < -1e-9;
      else if (p.op === '>=') baseCheckFn = (x, y) => diffFn(x, y) >= -1e-9;
      else baseCheckFn = (x, y) => diffFn(x, y) > 1e-9;

      const checkFn = (x, y) => {
        if (subDomain) {
          if (minStrict ? !(x > subDomain[0] - 1e-9) : !(x >= subDomain[0] - 1e-9)) return false;
          if (maxStrict ? !(x < subDomain[1] + 1e-9) : !(x <= subDomain[1] + 1e-9)) return false;
        }
        if (subRange && (y < subRange[0] - 1e-9 || y > subRange[1] + 1e-9)) return false;
        return baseCheckFn(x, y);
      };

      const hasYInL = hasYRegex.test(p.lhs);
      const hasYInR = hasYRegex.test(p.rhs);
      const hasXInL = hasXRegex.test(p.lhs);
      const hasXInR = hasXRegex.test(p.rhs);

      let yBoundType = null;
      let yBoundFn = null;
      if (exactYRegex.test(p.lhs) && !hasYInR) {
        yBoundType = (p.op === '>=' || p.op === '>') ? 'lower' : 'upper';
        yBoundFn = (x) => fnR(x, 0);
      } else if (exactYRegex.test(p.rhs) && !hasYInL) {
        yBoundType = (p.op === '<=' || p.op === '<') ? 'lower' : 'upper';
        yBoundFn = (x) => fnL(x, 0);
      }

      // 境界線データの自動生成 (実線: 境界を含む / 破線: 境界を含まない)
      let boundaryCurve = null;
      if (addBoundaryCurve && opts.boundary !== 'false' && !opts.noboundary) {
        const isDashed = opts.dashed !== undefined ? Boolean(opts.dashed) : strict;
        const lbl = idx === 0
          ? (opts.label !== undefined ? opts.label : this.formatInequalityDisplay(clause))
          : '';

        if (exactYRegex.test(p.lhs) && !hasYInR) {
          boundaryCurve = { type: 'y', fn: (x) => fnR(x, 0), color, dashed: isDashed, label: lbl, subDomain, subRange };
        } else if (exactYRegex.test(p.rhs) && !hasYInL) {
          boundaryCurve = { type: 'y', fn: (x) => fnL(x, 0), color, dashed: isDashed, label: lbl, subDomain, subRange };
        } else if (exactXRegex.test(p.lhs) && !hasXInR) {
          boundaryCurve = { type: 'x', fn: (y) => fnR(0, y), color, dashed: isDashed, label: lbl, subDomain, subRange };
        } else if (exactXRegex.test(p.rhs) && !hasXInL) {
          boundaryCurve = { type: 'x', fn: (y) => fnL(0, y), color, dashed: isDashed, label: lbl, subDomain, subRange };
        } else {
          const clippedFn2d = (x, y) => {
            if (subDomain && (x < subDomain[0] || x > subDomain[1])) return NaN;
            if (subRange && (y < subRange[0] || y > subRange[1])) return NaN;
            return diffFn(x, y);
          };
          boundaryCurve = { type: 'implicit', fn2d: clippedFn2d, color, dashed: isDashed, label: lbl, subDomain, subRange };
        }
      }

      results.push({
        checkFn,
        strict,
        color,
        boundaryCurve,
        subDomain,
        yBoundType,
        yBoundFn
      });
    });

    return results;
  }

  parseGraphSpec(specText) {
    const palette = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];
    let colorIdx = 0;
    const nextColor = () => palette[(colorIdx++) % palette.length];

    const config = {
      title: '関数グラフ',
      xLabel: 'x',
      yLabel: 'y',
      originLabel: 'O',
      xVar: 'x',
      yVar: 'y',
      domain: [-5, 5],
      range: [-5, 5],
      grid: true,
      aspect: 'equal',
      shades: [],
      ineqGroups: [],
      curves: [],
      points: []
    };

    const lines = String(specText || '').split('\n');

    // 第1パス: 座標軸ラベル (axes: [a, b], xlabel: a, ylabel: b 等) を先に読み取って変数名を確定
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;
      const main = line.split(/(?<!\|)\|(?!\|)/)[0].trim();
      const m = main.match(/^([a-zA-Z_]+)\s*:\s*(.+)$/);
      if (!m) continue;
      const key = m[1].toLowerCase();
      const val = m[2].trim();
      if (key === 'axes' || key === 'axis' || key === 'vars' || key === 'variables') {
        const inner = val.replace(/^\[|\]$/g, '').split(',');
        if (inner.length >= 2) {
          config.xLabel = this.formatAxisLabelText(inner[0]) || 'x';
          config.yLabel = this.formatAxisLabelText(inner[1]) || 'y';
          config.xVar = this.extractAxisVariableName(config.xLabel, 'x');
          config.yVar = this.extractAxisVariableName(config.yLabel, 'y');
        }
      } else if (key === 'xlabel' || key === 'xaxis' || key === 'x_label' || key === 'x_axis') {
        config.xLabel = this.formatAxisLabelText(val) || 'x';
        config.xVar = this.extractAxisVariableName(config.xLabel, 'x');
      } else if (key === 'ylabel' || key === 'yaxis' || key === 'y_label' || key === 'y_axis') {
        config.yLabel = this.formatAxisLabelText(val) || 'y';
        config.yVar = this.extractAxisVariableName(config.yLabel, 'y');
      } else if (key === 'origin') {
        config.originLabel = this.formatAxisLabelText(val) || 'O';
      }
    }

    const { xVar, yVar } = config;
    const escapeRx = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const xVarPat = xVar.toLowerCase() === 'x' ? '[xX]' : `(?:[xX]|${escapeRx(xVar)})`;
    const yVarPat = yVar.toLowerCase() === 'y' ? '[yY]' : `(?:[yY]|${escapeRx(yVar)})`;
    const exactXVarRegex = new RegExp(`^${xVarPat}$`);
    const lhsXEqualRegex = new RegExp(`^${xVarPat}\\s*=`);
    const lhsYOrFuncEqualRegex = new RegExp(`^(?:${yVarPat}|[a-zA-Z]\\s*\\(\\s*${xVarPat}\\s*\\))\\s*=`);
    const hasXInStrRegex = new RegExp(`(?<![a-zA-Z])${xVarPat}(?![a-zA-Z])`);
    const hasYInStrRegex = new RegExp(`(?<![a-zA-Z])${yVarPat}(?![a-zA-Z])`);

    // 1行内のカンマ区切り不等式から定義域指定節 (例: 0 <= a <= 1/\sqrt{3}, 2-2a^3 <= b <= 3-3a^2) を自動抽出して統合
    const resolveInequalityLineClauses = (rawText, opts) => {
      const clauses = String(rawText || '').split(/\s*(?:&&|かつ|のとき[、,\s]*|[,，、])\s*/).filter(Boolean);
      const hasAnyYClause = clauses.some(cl => hasYInStrRegex.test(cl));
      let domMin = -Infinity;
      let domMax = Infinity;
      let minStrict = false;
      let maxStrict = false;
      let hasMinFromClause = false;
      let hasMaxFromClause = false;
      let hasInlineDom = false;
      const activeClauses = [];

      if (hasAnyYClause && clauses.length >= 2) {
        for (const cl of clauses) {
          const iv = this.extractPureVarInterval(cl, exactXVarRegex, hasYInStrRegex);
          if (iv) {
            hasInlineDom = true;
            if (Number.isFinite(iv.range[0]) && iv.range[0] > domMin) {
              domMin = iv.range[0];
              minStrict = iv.minStrict;
              hasMinFromClause = true;
            }
            if (Number.isFinite(iv.range[1]) && iv.range[1] < domMax) {
              domMax = iv.range[1];
              maxStrict = iv.maxStrict;
              hasMaxFromClause = true;
            }
          } else {
            activeClauses.push(cl);
          }
        }
      }

      if (!hasInlineDom || activeClauses.length === 0) {
        const explicitDom = (opts.domain || opts.x) ? this.parseBracketPair(opts.domain || opts.x, null) : null;
        return {
          activeClauses: clauses,
          lineOpts: explicitDom ? { ...opts, _effectiveDomain: explicitDom, _hasMinFromClause: false, _hasMaxFromClause: false } : opts
        };
      }

      if (opts.domain || opts.x) {
        const explicitDom = this.parseBracketPair(opts.domain || opts.x, null);
        if (explicitDom) {
          if (explicitDom[0] > domMin) { domMin = explicitDom[0]; minStrict = false; hasMinFromClause = false; }
          if (explicitDom[1] < domMax) { domMax = explicitDom[1]; maxStrict = false; hasMaxFromClause = false; }
        }
      }

      return {
        activeClauses,
        lineOpts: {
          ...opts,
          _effectiveDomain: [domMin, domMax],
          _minStrict: minStrict,
          _maxStrict: maxStrict,
          _hasMinFromClause: hasMinFromClause,
          _hasMaxFromClause: hasMaxFromClause
        }
      };
    };

    const defaultIneqList = [];
    const domainIneqGroupsMap = new Map();
    const namedIneqGroupsMap = new Map();
    let defaultRegionColor = null;
    let defaultRegionLabel = '';
    let defaultRegionHatch = 'auto';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;

      const parts = line.split(/(?<!\|)\|(?!\|)/).map(p => p.trim());
      const main = parts[0];
      const opts = {};

      for (let i = 1; i < parts.length; i++) {
        const opt = parts[i];
        const lower = opt.toLowerCase();
        if (lower === 'dashed') { opts.dashed = true; continue; }
        if (lower === 'dotted') { opts.dotted = true; continue; }
        if (lower === 'guide') { opts.guide = true; continue; }
        if (lower === 'noboundary') { opts.noboundary = true; continue; }
        const kv = opt.match(/^([a-zA-Z_]+)\s*:\s*(.+)$/);
        if (kv) {
          const k = kv[1].toLowerCase();
          const v = kv[2].trim();
          opts[k] = v;
        }
      }

      // トップレベル設定行
      const settingMatch = main.match(/^([a-zA-Z_]+)\s*:\s*(.+)$/);
      if (settingMatch) {
        const key = settingMatch[1].toLowerCase();
        const val = settingMatch[2].trim();

        if (key === 'title') {
          config.title = val;
          continue;
        }
        if (['axes', 'axis', 'vars', 'variables', 'xlabel', 'xaxis', 'x_label', 'x_axis', 'ylabel', 'yaxis', 'y_label', 'y_axis', 'origin'].includes(key)) {
          continue;
        }
        if (key === 'domain' || key === 'xrange' || key === 'x' || key === xVar.toLowerCase()) {
          config.domain = this.parseBracketPair(val, config.domain);
          continue;
        }
        if (key === 'range' || key === 'yrange' || key === 'y' || key === yVar.toLowerCase()) {
          config.range = this.parseBracketPair(val, config.range);
          continue;
        }
        if (key === 'grid') {
          config.grid = val.toLowerCase() !== 'false';
          continue;
        }
        if (key === 'aspect' || key === 'ratio') {
          const v = val.toLowerCase();
          config.aspect = (v === 'free' || v === 'auto' || v === 'stretch' || v === 'false') ? 'free' : 'equal';
          continue;
        }
        if (key === 'square') {
          config.aspect = val.toLowerCase() === 'false' ? 'free' : 'equal';
          continue;
        }

        // 0. 不等式領域グループ指定 (region: x >= 0, y >= 0, x + y <= 3 | color: #3b82f6 | label: 領域 D | hatch: /)
        //    OR分岐も対応 (例: region: (x > 0, y > 0) または (x < 0, y < 0) | color: #3b82f6)
        if (key === 'region' || key === 'ineq' || key === 'system') {
          const groupColor = opts.color || nextColor();
          const groupHatch = this.normalizeHatchStyle(opts.hatch);
          const groupLabel = opts.region_label || opts.label || '';
          const orBranches = this.splitTopLevelOrBranches(val);

          orBranches.forEach(branchStr => {
            const { activeClauses, lineOpts } = resolveInequalityLineClauses(branchStr, opts);
            const groupChecks = [];
            activeClauses.forEach((cl) => {
              // region に明示ラベルがある場合は領域凡例のみ表示し、境界線の重複ラベルを防ぐ
              const cOpts = {
                ...lineOpts,
                label: groupLabel ? '' : this.formatInequalityDisplay(cl)
              };
              const parsedList = this.parseSingleInequalityClause(cl, groupColor, cOpts, true, xVar, yVar);
              parsedList.forEach(item => {
                groupChecks.push(item);
                if (item.boundaryCurve) config.curves.push(item.boundaryCurve);
              });
            });
            if (groupChecks.length > 0) {
              config.ineqGroups.push({
                items: groupChecks,
                color: groupColor,
                hatch: groupHatch,
                label: groupLabel,
                subDomain: lineOpts._effectiveDomain || null,
                minStrict: Boolean(lineOpts._minStrict),
                maxStrict: Boolean(lineOpts._maxStrict),
                hasMinFromClause: Boolean(lineOpts._hasMinFromClause),
                hasMaxFromClause: Boolean(lineOpts._hasMaxFromClause),
                noboundary: Boolean(opts.noboundary)
              });
            }
          });
          continue;
        }

        // 1. 面積・定積分塗りつぶし (shade: f(x), g(x) | from: a | to: b | hatch: /)
        if (key === 'shade' || key === 'area') {
          const exprs = val.split(',').map(e => e.trim()).filter(Boolean);
          const fn1 = this.compileMathExpr(exprs[0].replace(lhsYOrFuncEqualRegex, ''), xVar, xVar, yVar);
          const fn2 = exprs[1] ? this.compileMathExpr(exprs[1].replace(lhsYOrFuncEqualRegex, ''), xVar, xVar, yVar) : () => 0;
          let [fromX, toX] = opts.domain || opts.x
            ? this.parseBracketPair(opts.domain || opts.x, config.domain)
            : [...config.domain];
          if (opts.from !== undefined) fromX = this.evalMathConst(opts.from, fromX);
          if (opts.to !== undefined) toX = this.evalMathConst(opts.to, toX);
          config.shades.push({
            fn1,
            fn2,
            from: Math.min(fromX, toX),
            to: Math.max(fromX, toX),
            color: opts.color || '#3b82f6',
            hatch: this.normalizeHatchStyle(opts.hatch),
            label: opts.label || ''
          });
          continue;
        }

        // 2. 点プロット (point: (x, y) | label: P | guide)
        if (key === 'point' || key === 'pt') {
          const pm = this.extractParenPair(val);
          if (pm) {
            const px = this.evalMathConst(pm[0], 0);
            const py = this.evalMathConst(pm[1], 0);
            const rawLbl = opts.label !== undefined ? opts.label : `(${pm[0]}, ${pm[1]})`;
            config.points.push({
              x: px,
              y: py,
              color: opts.color || '#ef4444',
              label: this.formatCanvasMathLabel(rawLbl),
              rawLabel: rawLbl,
              guide: opts.guide !== undefined ? opts.guide !== 'false' : true
            });
          }
          continue;
        }

        // 3. 接線の自動計算・描画 (tangent: f(x) | at: a)
        if (key === 'tangent') {
          const cleanExpr = val.replace(lhsYOrFuncEqualRegex, '');
          const fn = this.compileMathExpr(cleanExpr, xVar, xVar, yVar);
          const a = this.evalMathConst(opts.at ?? opts.x ?? 0, 0);
          const fa = fn(a);
          const h = 1e-5;
          const slope = (fn(a + h) - fn(a - h)) / (2 * h);
          if (Number.isFinite(fa) && Number.isFinite(slope)) {
            const color = opts.color || nextColor();
            config.curves.push({
              type: 'y',
              fn: (x) => slope * (x - a) + fa,
              color,
              dashed: Boolean(opts.dashed),
              dotted: Boolean(opts.dotted),
              label: opts.label || `${config.xLabel}=${a} における接線`,
              subDomain: opts.domain ? this.parseBracketPair(opts.domain, null) : null
            });
            config.points.push({
              x: a,
              y: fa,
              color,
              label: `(${Number(a.toFixed(2))}, ${Number(fa.toFixed(2))})`,
              guide: true
            });
          }
          continue;
        }

        // 4. 媒介変数曲線 (param: (x(t), y(t)) | t: [0, 2*pi])
        if (key === 'param' || key === 'parametric') {
          const pm = this.extractParenPair(val);
          if (pm) {
            const fx = this.compileMathExpr(pm[0], 't', 't', 'y');
            const fy = this.compileMathExpr(pm[1], 't', 't', 'y');
            const tRange = this.parseBracketPair(opts.t || opts.domain || '[0, 2*pi]', [0, 2 * Math.PI]);
            config.curves.push({
              type: 'param',
              fx,
              fy,
              tMin: tRange[0],
              tMax: tRange[1],
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              dotted: Boolean(opts.dotted),
              label: opts.label || `(${pm[0]}, ${pm[1]})`
            });
          }
          continue;
        }

        // 5. 円 (circle: (cx, cy), r)
        if (key === 'circle') {
          const closeParen = val.lastIndexOf(')');
          const pm = closeParen !== -1 ? this.extractParenPair(val.slice(0, closeParen + 1)) : null;
          const rMatch = closeParen !== -1 ? val.slice(closeParen + 1).match(/,\s*(?:r\s*=\s*)?(.+)/) : null;
          if (pm && rMatch) {
            const cx = this.evalMathConst(pm[0], 0);
            const cy = this.evalMathConst(pm[1], 0);
            const r = Math.abs(this.evalMathConst(rMatch[1], 1));
            config.curves.push({
              type: 'param',
              fx: (t) => cx + r * Math.cos(t),
              fy: (t) => cy + r * Math.sin(t),
              tMin: 0,
              tMax: 2 * Math.PI,
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              dotted: Boolean(opts.dotted),
              label: opts.label || `円 (中心(${this.formatCanvasMathLabel(pm[0])},${this.formatCanvasMathLabel(pm[1])}), r=${this.formatCanvasMathLabel(rMatch[1].trim())})`
            });
          }
          continue;
        }
      }

      // 6. 不等式 (例: y >= x^2 - 1, b <= a^2/4, 0 <= a <= 1/\sqrt{3}, 2-2a^3 <= b <= 3-3a^2, または / || / group: A)
      const normMain = this.normalizeInequalityOperators(main);
      if (/(<=|>=|<|>)/.test(normMain)) {
        const orBranches = this.splitTopLevelOrBranches(main);
        const groupKey = (opts.group || opts.region_id || opts.set || '').trim();
        const lineHatch = this.normalizeHatchStyle(opts.hatch);

        // 6a. 論理和 (||, または, or, ∪) を含む不等式行は各分岐を独立した領域グループとして登録
        if (orBranches.length > 1) {
          const branchColor = opts.region_color || opts.color || nextColor();
          const branchLabel = opts.region_label || opts.label || '';
          orBranches.forEach(branchStr => {
            const { activeClauses, lineOpts } = resolveInequalityLineClauses(branchStr, opts);
            const groupChecks = [];
            activeClauses.forEach((cl) => {
              const cOpts = {
                ...lineOpts,
                label: branchLabel ? '' : this.formatInequalityDisplay(cl)
              };
              const parsedList = this.parseSingleInequalityClause(cl, branchColor, cOpts, true, xVar, yVar);
              parsedList.forEach(item => {
                groupChecks.push(item);
                if (item.boundaryCurve) config.curves.push(item.boundaryCurve);
              });
            });
            if (groupChecks.length > 0) {
              config.ineqGroups.push({
                items: groupChecks,
                color: branchColor,
                hatch: lineHatch,
                label: branchLabel,
                subDomain: lineOpts._effectiveDomain || null,
                minStrict: Boolean(lineOpts._minStrict),
                maxStrict: Boolean(lineOpts._maxStrict),
                hasMinFromClause: Boolean(lineOpts._hasMinFromClause),
                hasMaxFromClause: Boolean(lineOpts._hasMaxFromClause),
                noboundary: Boolean(opts.noboundary)
              });
            }
          });
          continue;
        }

        const { activeClauses, lineOpts } = resolveInequalityLineClauses(main, opts);

        // 6b. 名前付き領域グループ (| group: A など) — 複数行を同じ領域に束ねてAND結合
        if (groupKey) {
          let namedGrp = namedIneqGroupsMap.get(groupKey);
          if (!namedGrp) {
            namedGrp = {
              items: [],
              color: opts.region_color || opts.color || nextColor(),
              hatch: lineHatch,
              label: opts.region_label || opts.label || '',
              subDomain: lineOpts._effectiveDomain ? [...lineOpts._effectiveDomain] : null,
              minStrict: Boolean(lineOpts._minStrict),
              maxStrict: Boolean(lineOpts._maxStrict),
              hasMinFromClause: Boolean(lineOpts._hasMinFromClause),
              hasMaxFromClause: Boolean(lineOpts._hasMaxFromClause),
              noboundary: Boolean(opts.noboundary)
            };
            namedIneqGroupsMap.set(groupKey, namedGrp);
          } else {
            if (opts.region_color) namedGrp.color = opts.region_color;
            if (opts.hatch) namedGrp.hatch = lineHatch;
            if (opts.region_label) namedGrp.label = opts.region_label;
            else if (!namedGrp.label && opts.label) namedGrp.label = opts.label;
            if (opts.noboundary) namedGrp.noboundary = true;
            if (lineOpts._effectiveDomain) {
              if (!namedGrp.subDomain) {
                namedGrp.subDomain = [...lineOpts._effectiveDomain];
                namedGrp.minStrict = Boolean(lineOpts._minStrict);
                namedGrp.maxStrict = Boolean(lineOpts._maxStrict);
                namedGrp.hasMinFromClause = Boolean(lineOpts._hasMinFromClause);
                namedGrp.hasMaxFromClause = Boolean(lineOpts._hasMaxFromClause);
              } else {
                if (lineOpts._effectiveDomain[0] > namedGrp.subDomain[0]) {
                  namedGrp.subDomain[0] = lineOpts._effectiveDomain[0];
                  namedGrp.minStrict = Boolean(lineOpts._minStrict);
                  namedGrp.hasMinFromClause = Boolean(lineOpts._hasMinFromClause);
                }
                if (lineOpts._effectiveDomain[1] < namedGrp.subDomain[1]) {
                  namedGrp.subDomain[1] = lineOpts._effectiveDomain[1];
                  namedGrp.maxStrict = Boolean(lineOpts._maxStrict);
                  namedGrp.hasMaxFromClause = Boolean(lineOpts._hasMaxFromClause);
                }
              }
            }
          }

          const suppressCurveLabel = Boolean(!opts.region_label && opts.label && opts.label === namedGrp.label);
          activeClauses.forEach((cl) => {
            const cColor = opts.color || namedGrp.color;
            const cOpts = suppressCurveLabel ? { ...lineOpts, label: '' } : lineOpts;
            const parsedList = this.parseSingleInequalityClause(cl, cColor, cOpts, true, xVar, yVar);
            parsedList.forEach(item => {
              namedGrp.items.push(item);
              if (item.boundaryCurve) config.curves.push(item.boundaryCurve);
            });
          });
          continue;
        }

        // 6c. 通常の不等式・場合分け定義域付き不等式
        if (!defaultRegionColor) defaultRegionColor = opts.region_color || opts.color || '#3b82f6';
        if (opts.region_label) defaultRegionLabel = opts.region_label;
        if (opts.hatch && defaultRegionHatch === 'auto') defaultRegionHatch = lineHatch;

        const effDom = lineOpts._effectiveDomain;
        let targetList = defaultIneqList;
        if (effDom) {
          const domGrpColor = opts.region_color || opts.color || defaultRegionColor || '#3b82f6';
          const domGrpHatch = opts.hatch ? lineHatch : defaultRegionHatch;
          const domKey = `${Number.isFinite(effDom[0]) ? effDom[0].toFixed(6) : '-inf'}_${Number.isFinite(effDom[1]) ? effDom[1].toFixed(6) : 'inf'}::${String(domGrpColor).toLowerCase()}::${domGrpHatch}`;
          let domGroup = domainIneqGroupsMap.get(domKey);
          if (!domGroup) {
            domGroup = {
              items: [],
              color: domGrpColor,
              hatch: domGrpHatch,
              label: opts.region_label || defaultRegionLabel || '',
              subDomain: effDom,
              minStrict: Boolean(lineOpts._minStrict),
              maxStrict: Boolean(lineOpts._maxStrict),
              hasMinFromClause: Boolean(lineOpts._hasMinFromClause),
              hasMaxFromClause: Boolean(lineOpts._hasMaxFromClause),
              noboundary: Boolean(opts.noboundary)
            };
            domainIneqGroupsMap.set(domKey, domGroup);
          }
          targetList = domGroup.items;
        }

        activeClauses.forEach((cl) => {
          const cColor = opts.color || nextColor();
          const parsedList = this.parseSingleInequalityClause(cl, cColor, lineOpts, true, xVar, yVar);
          parsedList.forEach(item => {
            targetList.push(item);
            if (item.boundaryCurve) config.curves.push(item.boundaryCurve);
          });
        });
        continue;
      }

      // 7. x = g(y) または a = g(b) または垂直線 x = c / a = c
      if (lhsXEqualRegex.test(main)) {
        const rhs = main.replace(lhsXEqualRegex, '').trim();
        if (!hasXInStrRegex.test(rhs)) {
          const fnY = this.compileMathExpr(rhs, yVar, xVar, yVar);
          config.curves.push({
            type: 'x',
            fn: fnY,
            rawExpr: main,
            color: opts.color || nextColor(),
            dashed: Boolean(opts.dashed),
            dotted: Boolean(opts.dotted),
            label: opts.label !== undefined ? opts.label : main,
            subRange: (opts.range || opts.y) ? this.parseBracketPair(opts.range || opts.y, null) : null
          });
          continue;
        }
      }

      // 8. 2変数陰関数方程式 F(x, y) = G(x, y) または F(a, b) = G(a, b)
      if (main.includes('=') && !lhsYOrFuncEqualRegex.test(main)) {
        const eqParts = main.split('=');
        if (eqParts.length === 2) {
          const fnL = this.compileMathExpr2D(eqParts[0], 'x', xVar, yVar);
          const fnR = this.compileMathExpr2D(eqParts[1], 'x', xVar, yVar);
          config.curves.push({
            type: 'implicit',
            fn2d: (x, y) => fnL(x, y) - fnR(x, y),
            color: opts.color || nextColor(),
            dashed: Boolean(opts.dashed),
            dotted: Boolean(opts.dotted),
            label: opts.label !== undefined ? opts.label : main
          });
          continue;
        }
      }

      // 9. 陽関数 y = f(x), b = f(a), f(x) = ..., または式のみ
      let exprStr = main;
      if (lhsYOrFuncEqualRegex.test(main)) {
        exprStr = main.replace(lhsYOrFuncEqualRegex, '').trim();
      }
      const fnX = this.compileMathExpr(exprStr, xVar, xVar, yVar);
      config.curves.push({
        type: 'y',
        fn: fnX,
        rawExpr: exprStr,
        color: opts.color || nextColor(),
        dashed: Boolean(opts.dashed),
        dotted: Boolean(opts.dotted),
        label: opts.label !== undefined ? opts.label : (main.includes('=') ? main : `${config.yLabel} = ${main}`),
        subDomain: (opts.domain || opts.x) ? this.parseBracketPair(opts.domain || opts.x, null) : null
      });
    }

    if (namedIneqGroupsMap.size > 0) {
      namedIneqGroupsMap.forEach(grp => {
        if (grp.items.length > 0) config.ineqGroups.push(grp);
      });
    }

    if (domainIneqGroupsMap.size > 0) {
      const domGroups = Array.from(domainIneqGroupsMap.values());
      domGroups.forEach(grp => {
        if (defaultIneqList.length > 0) {
          grp.items.push(...defaultIneqList);
        }
        config.ineqGroups.push(grp);
      });
    } else if (defaultIneqList.length > 0) {
      config.ineqGroups.push({
        items: defaultIneqList,
        color: defaultRegionColor || '#3b82f6',
        hatch: defaultRegionHatch || 'auto',
        label: defaultRegionLabel
      });
    }

    // 場合分け領域の外側端点 (例: a = 0 における 2 <= b <= 3) および x >= 0 等の垂直境界線分を自動補完
    // 同一色・同一ハッチングで縦区間が重なる内側のつなぎ目は線を描かず、別色領域や対角象限の境界は保持する
    const slicedGroups = config.ineqGroups.filter(g => Array.isArray(g.subDomain));
    if (slicedGroups.length > 0) {
      const getVerticalIntervalAt = (grp, a0) => {
        const lowers = grp.items.filter(it => it.yBoundType === 'lower' && it.yBoundFn);
        const uppers = grp.items.filter(it => it.yBoundType === 'upper' && it.yBoundFn);
        let yLow = lowers.length > 0 ? Math.max(...lowers.map(it => it.yBoundFn(a0))) : -Infinity;
        let yHigh = uppers.length > 0 ? Math.min(...uppers.map(it => it.yBoundFn(a0))) : Infinity;
        if (Number.isNaN(yLow)) yLow = -Infinity;
        if (Number.isNaN(yHigh)) yHigh = Infinity;
        return { yLow, yHigh, hasLower: lowers.length > 0, hasUpper: uppers.length > 0 };
      };

      slicedGroups.forEach((grp, gIdx) => {
        if (grp.noboundary) return;

        [0, 1].forEach(endIdx => {
          const a0 = grp.subDomain[endIdx];
          if (!Number.isFinite(a0)) return;

          const { yLow, yHigh, hasLower, hasUpper } = getVerticalIntervalAt(grp, a0);
          const hasClauseEdge = endIdx === 0 ? Boolean(grp.hasMinFromClause) : Boolean(grp.hasMaxFromClause);
          // domain:[a,b] 指定のみの場合は上下が明示されている時だけ垂直境界を補完。x>=a 等の不等式由来なら必ず補完。
          if (!hasClauseEdge && !(hasLower && hasUpper)) return;
          if (!(yLow < yHigh - 1e-5)) return;

          const grpCol = String(grp.color || '#3b82f6').toLowerCase();
          const grpHatch = grp.hatch || 'auto';
          const isSharedSeam = slicedGroups.some((other, oIdx) => {
            if (oIdx === gIdx) return false;
            if (String(other.color || '#3b82f6').toLowerCase() !== grpCol) return false;
            if ((other.hatch || 'auto') !== grpHatch) return false;
            const touchesEdge = Math.abs(other.subDomain[0] - a0) < 1e-4 || Math.abs(other.subDomain[1] - a0) < 1e-4;
            if (!touchesEdge) return false;
            const otherIv = getVerticalIntervalAt(other, a0);
            const overlapLo = Math.max(yLow, otherIv.yLow);
            const overlapHi = Math.min(yHigh, otherIv.yHigh);
            return overlapHi - overlapLo > 1e-4;
          });
          if (isSharedSeam) return;

          const isStrictEdge = endIdx === 0 ? Boolean(grp.minStrict) : Boolean(grp.maxStrict);
          const edgeColor = grp.color || grp.items[0]?.color || '#3b82f6';
          const subRange = (Number.isFinite(yLow) || Number.isFinite(yHigh)) ? [yLow, yHigh] : null;
          config.curves.push({
            type: 'x',
            fn: () => a0,
            color: edgeColor,
            dashed: isStrictEdge,
            label: '',
            subRange
          });
        });
      });
    }

    return config;
  }

  // マーチング・スクエア法による2変数陰関数 F(x, y) = 0 の連続ポリライン抽出
  traceImplicitContourPolylines(fn2d, view, w, h) {
    const nx = 140;
    const ny = 140;
    const vals = new Float64Array((nx + 1) * (ny + 1));
    for (let j = 0; j <= ny; j++) {
      const y = view.ymax - (j / ny) * (view.ymax - view.ymin);
      for (let i = 0; i <= nx; i++) {
        const x = view.xmin + (i / nx) * (view.xmax - view.xmin);
        vals[j * (nx + 1) + i] = fn2d(x, y);
      }
    }

    const cellW = w / nx;
    const cellH = h / ny;
    const interp = (v1, v2) => {
      const denom = v1 - v2;
      if (Math.abs(denom) < 1e-12) return 0.5;
      return Math.min(Math.max(v1 / denom, 0), 1);
    };

    const segments = [];
    for (let j = 0; j < ny; j++) {
      const py0 = j * cellH;
      const py1 = (j + 1) * cellH;
      for (let i = 0; i < nx; i++) {
        const px0 = i * cellW;
        const px1 = (i + 1) * cellW;

        const v0 = vals[j * (nx + 1) + i];
        const v1 = vals[j * (nx + 1) + (i + 1)];
        const v2 = vals[(j + 1) * (nx + 1) + (i + 1)];
        const v3 = vals[(j + 1) * (nx + 1) + i];

        if (!Number.isFinite(v0) || !Number.isFinite(v1) || !Number.isFinite(v2) || !Number.isFinite(v3)) continue;

        let mask = 0;
        if (v0 >= 0) mask |= 1;
        if (v1 >= 0) mask |= 2;
        if (v2 >= 0) mask |= 4;
        if (v3 >= 0) mask |= 8;
        if (mask === 0 || mask === 15) continue;

        const top = { x: px0 + interp(v0, v1) * cellW, y: py0 };
        const right = { x: px1, y: py0 + interp(v1, v2) * cellH };
        const bottom = { x: px0 + interp(v3, v2) * cellW, y: py1 };
        const left = { x: px0, y: py0 + interp(v0, v3) * cellH };

        const addSeg = (pA, pB) => segments.push({ x1: pA.x, y1: pA.y, x2: pB.x, y2: pB.y, used: false });

        switch (mask) {
          case 1: case 14: addSeg(left, top); break;
          case 2: case 13: addSeg(top, right); break;
          case 3: case 12: addSeg(left, right); break;
          case 4: case 11: addSeg(right, bottom); break;
          case 5: addSeg(left, bottom); addSeg(top, right); break;
          case 6: case 9: addSeg(top, bottom); break;
          case 7: case 8: addSeg(left, bottom); break;
          case 10: addSeg(left, top); addSeg(bottom, right); break;
        }
      }
    }

    // 破線 (setLineDash) が綺麗に描画されるよう隣接セグメントを連続ポリラインに結合
    const keyOf = (x, y) => `${Math.round(x * 4)},${Math.round(y * 4)}`;
    const endpointMap = new Map();
    segments.forEach((seg, idx) => {
      const k1 = keyOf(seg.x1, seg.y1);
      const k2 = keyOf(seg.x2, seg.y2);
      if (!endpointMap.has(k1)) endpointMap.set(k1, []);
      if (!endpointMap.has(k2)) endpointMap.set(k2, []);
      endpointMap.get(k1).push({ idx, atStart: true });
      endpointMap.get(k2).push({ idx, atStart: false });
    });

    const polylines = [];
    for (let i = 0; i < segments.length; i++) {
      const startSeg = segments[i];
      if (startSeg.used) continue;
      startSeg.used = true;

      const chain = [{ x: startSeg.x1, y: startSeg.y1 }, { x: startSeg.x2, y: startSeg.y2 }];

      // 前方へ延長
      let curr = chain[chain.length - 1];
      while (true) {
        const list = endpointMap.get(keyOf(curr.x, curr.y));
        if (!list) break;
        const nextEntry = list.find(entry => !segments[entry.idx].used);
        if (!nextEntry) break;
        const nextSeg = segments[nextEntry.idx];
        nextSeg.used = true;
        curr = nextEntry.atStart ? { x: nextSeg.x2, y: nextSeg.y2 } : { x: nextSeg.x1, y: nextSeg.y1 };
        chain.push(curr);
      }

      // 後方へ延長
      curr = chain[0];
      while (true) {
        const list = endpointMap.get(keyOf(curr.x, curr.y));
        if (!list) break;
        const prevEntry = list.find(entry => !segments[entry.idx].used);
        if (!prevEntry) break;
        const prevSeg = segments[prevEntry.idx];
        prevSeg.used = true;
        curr = prevEntry.atStart ? { x: prevSeg.x2, y: prevSeg.y2 } : { x: prevSeg.x1, y: prevSeg.y1 };
        chain.unshift(curr);
      }

      polylines.push(chain);
    }

    return polylines;
  }

  niceGridStep(span) {
    if (!Number.isFinite(span) || span <= 0) return 1;
    const raw = span / 8;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    if (norm < 1.5) return 1 * mag;
    if (norm < 3.5) return 2 * mag;
    if (norm < 7.5) return 5 * mag;
    return 10 * mag;
  }

  niceGridStepFromPx(pxPerUnit, targetPx = 56) {
    if (!Number.isFinite(pxPerUnit) || pxPerUnit <= 0) return 1;
    const raw = targetPx / pxPerUnit;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    if (norm < 1.5) return 1 * mag;
    if (norm < 3.5) return 2 * mag;
    if (norm < 7.5) return 5 * mag;
    return 10 * mag;
  }

  formatTickNumber(val, step) {
    if (Math.abs(val) < 1e-10) return '0';
    const decimals = step < 0.01 ? 3 : step < 0.1 ? 2 : step < 1 ? 1 : 0;
    return Number(val.toFixed(decimals)).toString();
  }

  isGraph3DSpec(specText) {
    const lines = String(specText || '').split('\n');
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;
      const main = line.split(/(?<!\|)\|(?!\|)/)[0].trim();
      const m = main.match(/^([a-zA-Z_0-9]+)\s*:\s*(.+)$/);
      if (m) {
        const key = m[1].toLowerCase();
        const val = m[2].trim();
        if (key === 'dim' && /^3\b|^3d$/i.test(val)) return true;
        if (key === '3d' && val.toLowerCase() !== 'false') return true;
        if (key === 'zrange' || key === 'zlabel' || key === 'zaxis' || key === 'z_label' || key === 'z_axis') return true;
        if (key === 'sphere' || key === 'plane' || key === 'tetrahedron' || key === 'box' || key === 'cuboid' || key === 'vector' || key === 'vec' || key === 'segment' || key === 'seg' || key === 'polygon' || key === 'face' || key === 'triangle' || key === 'line' || key === 'circle3d') return true;
        if ((key === 'axes' || key === 'axis' || key === 'vars' || key === 'variables')) {
          const inner = val.replace(/^\[|\]$/g, '').split(',').map(s => s.trim()).filter(Boolean);
          if (inner.length >= 3) return true;
        }
        if (key === 'point' || key === 'pt' || key === 'param' || key === 'parametric') {
          const tuples = this.extractParenTuples(val);
          if (tuples.length > 0 && tuples[0].length >= 3) return true;
        }
      } else if (/^[zZ]\s*=/.test(main)) {
        return true;
      }
    }
    return false;
  }

  extractParenTuples(str) {
    const s = String(str || '');
    const tuples = [];
    let i = 0;
    while (i < s.length) {
      if (s[i] === '(') {
        let depth = 1;
        let j = i + 1;
        while (j < s.length && depth > 0) {
          if (s[j] === '(') depth++;
          else if (s[j] === ')') depth--;
          j++;
        }
        if (depth === 0) {
          const inner = s.slice(i + 1, j - 1);
          const items = [];
          let cur = '';
          let subDepth = 0;
          for (let k = 0; k < inner.length; k++) {
            const ch = inner[k];
            if (ch === '(' || ch === '{' || ch === '[') subDepth++;
            else if (ch === ')' || ch === '}' || ch === ']') subDepth = Math.max(0, subDepth - 1);
            if (ch === ',' && subDepth === 0) {
              items.push(cur.trim());
              cur = '';
            } else {
              cur += ch;
            }
          }
          if (cur.trim() !== '') items.push(cur.trim());
          tuples.push(items);
          i = j;
          continue;
        }
      }
      i++;
    }
    return tuples;
  }

  colorWithAlpha(colorStr, alpha) {
    const c = String(colorStr || '#3b82f6').trim();
    const a = Math.max(0, Math.min(1, Number(alpha)));
    const hex6 = c.match(/^#([0-9a-fA-F]{6})$/);
    if (hex6) {
      const n = parseInt(hex6[1], 16);
      return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
    }
    const hex3 = c.match(/^#([0-9a-fA-F]{3})$/);
    if (hex3) {
      const r = parseInt(hex3[1][0] + hex3[1][0], 16);
      const g = parseInt(hex3[1][1] + hex3[1][1], 16);
      const b = parseInt(hex3[1][2] + hex3[1][2], 16);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    }
    const rgb = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
    if (rgb) {
      return `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${a})`;
    }
    return c;
  }

  parseLinearPlane3D(rawEq, xVar = 'x', yVar = 'y', zVar = 'z') {
    const clean = String(rawEq || '').trim().replace(/\$/g, '');
    const eqParts = clean.split('=');
    const exprStr = eqParts.length === 2 ? `(${eqParts[0]}) - (${eqParts[1]})` : clean;
    const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const zPat = new RegExp(`(?<![a-zA-Z])${esc(zVar)}(?![a-zA-Z])`, 'g');
    const evalAt = (x, y, z) => {
      const sub = exprStr.replace(zPat, `(${z})`);
      const fn = this.compileMathExpr2D(sub, xVar, xVar, yVar);
      return fn(x, y);
    };
    const f000 = evalAt(0, 0, 0);
    const f100 = evalAt(1, 0, 0);
    const f010 = evalAt(0, 1, 0);
    const f001 = evalAt(0, 0, 1);
    if (![f000, f100, f010, f001].every(Number.isFinite)) return null;
    const a = f100 - f000;
    const b = f010 - f000;
    const c = f001 - f000;
    const d = -f000;
    if (Math.hypot(a, b, c) < 1e-10) return null;
    return { a, b, c, d };
  }

  clipPlaneToBox3D(a, b, c, d, box) {
    const [xmin, xmax] = box.x;
    const [ymin, ymax] = box.y;
    const [zmin, zmax] = box.z;
    const corners = [
      [xmin, ymin, zmin], [xmax, ymin, zmin], [xmax, ymax, zmin], [xmin, ymax, zmin],
      [xmin, ymin, zmax], [xmax, ymin, zmax], [xmax, ymax, zmax], [xmin, ymax, zmax]
    ];
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    const evalP = (p) => a * p[0] + b * p[1] + c * p[2] - d;
    const pts = [];
    const addUnique = (p) => {
      for (const q of pts) {
        if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-5) return;
      }
      pts.push(p);
    };
    for (const [i, j] of edges) {
      const p1 = corners[i];
      const p2 = corners[j];
      const v1 = evalP(p1);
      const v2 = evalP(p2);
      if (Math.abs(v1) < 1e-8) addUnique(p1);
      if (Math.abs(v2) < 1e-8) addUnique(p2);
      if ((v1 > 1e-8 && v2 < -1e-8) || (v1 < -1e-8 && v2 > 1e-8)) {
        const t = v1 / (v1 - v2);
        addUnique([
          p1[0] + t * (p2[0] - p1[0]),
          p1[1] + t * (p2[1] - p1[1]),
          p1[2] + t * (p2[2] - p1[2])
        ]);
      }
    }
    if (pts.length < 3) return [];
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    const cz = pts.reduce((s, p) => s + p[2], 0) / pts.length;
    const nLen = Math.hypot(a, b, c);
    const nx = a / nLen, ny = b / nLen, nz = c / nLen;
    const ref = Math.abs(nz) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let ux = ny * ref[2] - nz * ref[1];
    let uy = nz * ref[0] - nx * ref[2];
    let uz = nx * ref[1] - ny * ref[0];
    const uLen = Math.hypot(ux, uy, uz) || 1;
    ux /= uLen; uy /= uLen; uz /= uLen;
    const vx = ny * uz - nz * uy;
    const vy = nz * ux - nx * uz;
    const vz = nx * uy - ny * ux;
    pts.sort((p, q) => {
      const ap = Math.atan2((p[0] - cx) * vx + (p[1] - cy) * vy + (p[2] - cz) * vz, (p[0] - cx) * ux + (p[1] - cy) * uy + (p[2] - cz) * uz);
      const aq = Math.atan2((q[0] - cx) * vx + (q[1] - cy) * vy + (q[2] - cz) * vz, (q[0] - cx) * ux + (q[1] - cy) * uy + (q[2] - cz) * uz);
      return ap - aq;
    });
    return pts;
  }

  parseGraph3DSpec(specText) {
    const palette = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];
    let colorIdx = 0;
    const nextColor = () => palette[(colorIdx++) % palette.length];

    const config = {
      is3D: true,
      title: '空間座標グラフ',
      xLabel: 'x',
      yLabel: 'y',
      zLabel: 'z',
      originLabel: 'O',
      xVar: 'x',
      yVar: 'y',
      zVar: 'z',
      xrange: null,
      yrange: null,
      zrange: null,
      grid: true,
      view: [32, 22], // [azimuthDeg, elevationDeg] 日本の教科書標準の右手系
      points: [],
      segments: [],
      vectors: [],
      lines: [],
      polygons: [],
      planes: [],
      spheres: [],
      circles: [],
      curves: [],
      surfaces: []
    };

    const lines = String(specText || '').split('\n');
    const evalTuple3 = (t) => {
      if (!t || t.length < 3) return null;
      const x = this.evalMathConst(t[0], NaN);
      const y = this.evalMathConst(t[1], NaN);
      const z = this.evalMathConst(t[2], NaN);
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return null;
      return [x, y, z];
    };

    // 第1パス: 軸ラベル・範囲・カメラ設定を先行取得
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;
      const main = line.split(/(?<!\|)\|(?!\|)/)[0].trim();
      const m = main.match(/^([a-zA-Z_0-9]+)\s*:\s*(.+)$/);
      if (!m) continue;
      const key = m[1].toLowerCase();
      const val = m[2].trim();
      if (key === 'axes' || key === 'axis' || key === 'vars' || key === 'variables') {
        const inner = val.replace(/^\[|\]$/g, '').split(',');
        if (inner.length >= 3) {
          config.xLabel = this.formatAxisLabelText(inner[0]) || 'x';
          config.yLabel = this.formatAxisLabelText(inner[1]) || 'y';
          config.zLabel = this.formatAxisLabelText(inner[2]) || 'z';
          config.xVar = this.extractAxisVariableName(config.xLabel, 'x');
          config.yVar = this.extractAxisVariableName(config.yLabel, 'y');
          config.zVar = this.extractAxisVariableName(config.zLabel, 'z');
        }
      } else if (key === 'xlabel' || key === 'xaxis' || key === 'x_label' || key === 'x_axis') {
        config.xLabel = this.formatAxisLabelText(val) || 'x';
        config.xVar = this.extractAxisVariableName(config.xLabel, 'x');
      } else if (key === 'ylabel' || key === 'yaxis' || key === 'y_label' || key === 'y_axis') {
        config.yLabel = this.formatAxisLabelText(val) || 'y';
        config.yVar = this.extractAxisVariableName(config.yLabel, 'y');
      } else if (key === 'zlabel' || key === 'zaxis' || key === 'z_label' || key === 'z_axis') {
        config.zLabel = this.formatAxisLabelText(val) || 'z';
        config.zVar = this.extractAxisVariableName(config.zLabel, 'z');
      } else if (key === 'origin') {
        config.originLabel = this.formatAxisLabelText(val) || 'O';
      } else if (key === 'title') {
        config.title = val;
      } else if (key === 'xrange' || key === 'domain') {
        config.xrange = this.parseBracketPair(val, [-4, 4]);
      } else if (key === 'yrange' || key === 'range') {
        config.yrange = this.parseBracketPair(val, [-4, 4]);
      } else if (key === 'zrange') {
        config.zrange = this.parseBracketPair(val, [-4, 4]);
      } else if (key === 'grid') {
        config.grid = val.toLowerCase() !== 'false';
      } else if (key === 'view' || key === 'camera') {
        const inner = val.replace(/^[\[(]|[\])]$/g, '').split(',');
        if (inner.length >= 2) {
          const azDeg = this.evalMathConst(inner[0], 32);
          const elDeg = this.evalMathConst(inner[1], 22);
          if (Number.isFinite(azDeg) && Number.isFinite(elDeg)) {
            config.view = [azDeg, Math.max(-89, Math.min(89, elDeg))];
          }
        }
      }
    }

    const { xVar, yVar, zVar } = config;
    const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const lhsZRegex = new RegExp(`^${esc(zVar)}\\s*=`, 'i');

    // 第2パス: 各3Dプリミティブを解析
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;
      const parts = line.split(/(?<!\|)\|(?!\|)/).map(p => p.trim());
      const main = parts[0];
      const opts = {};
      for (let i = 1; i < parts.length; i++) {
        const kv = parts[i].match(/^([a-zA-Z_]+)\s*:\s*(.+)$/);
        if (kv) opts[kv[1].toLowerCase()] = kv[2].trim();
        else if (parts[i]) opts[parts[i].toLowerCase()] = true;
      }

      const m = main.match(/^([a-zA-Z_0-9]+)\s*:\s*(.+)$/);
      if (m) {
        const key = m[1].toLowerCase();
        const val = m[2].trim();
        if (['title', 'dim', '3d', 'axes', 'axis', 'vars', 'variables', 'xlabel', 'ylabel', 'zlabel', 'xaxis', 'yaxis', 'zaxis', 'x_label', 'y_label', 'z_label', 'x_axis', 'y_axis', 'z_axis', 'origin', 'xrange', 'yrange', 'zrange', 'domain', 'range', 'grid', 'view', 'camera', 'aspect'].includes(key)) {
          continue;
        }

        if (key === 'point' || key === 'pt') {
          const tuples = this.extractParenTuples(val);
          const p = evalTuple3(tuples[0]);
          if (p) {
            const rawLbl = opts.label !== undefined ? opts.label : `(${tuples[0].join(', ')})`;
            config.points.push({
              p,
              color: opts.color || '#ef4444',
              label: this.formatCanvasMathLabel(rawLbl),
              rawLabel: rawLbl,
              guide: opts.guide !== undefined ? opts.guide !== 'false' : true
            });
          }
          continue;
        }

        if (key === 'segment' || key === 'seg') {
          const tuples = this.extractParenTuples(val);
          const p1 = evalTuple3(tuples[0]);
          const p2 = evalTuple3(tuples[1]);
          if (p1 && p2) {
            config.segments.push({
              p1, p2,
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              dotted: Boolean(opts.dotted),
              width: opts.width ? Number(opts.width) : 2.2,
              label: opts.label || ''
            });
          }
          continue;
        }

        if (key === 'vector' || key === 'vec') {
          const tuples = this.extractParenTuples(val);
          let p1 = [0, 0, 0], p2 = null;
          if (tuples.length >= 2) {
            p1 = evalTuple3(tuples[0]);
            p2 = evalTuple3(tuples[1]);
          } else if (tuples.length === 1) {
            p2 = evalTuple3(tuples[0]);
          }
          if (p1 && p2) {
            config.vectors.push({
              p1, p2,
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              label: opts.label || ''
            });
          }
          continue;
        }

        if (key === 'line') {
          const tuples = this.extractParenTuples(val);
          const p0 = evalTuple3(tuples[0]);
          const dir = evalTuple3(tuples[1]);
          if (p0 && dir && Math.hypot(dir[0], dir[1], dir[2]) > 1e-10) {
            const tRange = opts.t ? this.parseBracketPair(opts.t, null) : null;
            config.lines.push({
              p0, dir, tRange,
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              dotted: Boolean(opts.dotted),
              label: opts.label || ''
            });
          }
          continue;
        }

        if (key === 'polygon' || key === 'face' || key === 'triangle') {
          const tuples = this.extractParenTuples(val);
          const pts = tuples.map(evalTuple3).filter(Boolean);
          if (pts.length >= 3) {
            config.polygons.push({
              pts,
              color: opts.color || nextColor(),
              opacity: opts.opacity !== undefined ? Number(opts.opacity) : 0.22,
              edge: opts.edge !== undefined ? opts.edge !== 'false' : true,
              dashed: Boolean(opts.dashed),
              label: opts.label || ''
            });
          }
          continue;
        }

        if (key === 'tetrahedron') {
          const tuples = this.extractParenTuples(val);
          const pts = tuples.map(evalTuple3).filter(Boolean);
          if (pts.length >= 4) {
            const col = opts.color || nextColor();
            const op = opts.opacity !== undefined ? Number(opts.opacity) : 0.16;
            const lbl = opts.label || '';
            const faces = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
            faces.forEach((f, fi) => {
              config.polygons.push({
                pts: [pts[f[0]], pts[f[1]], pts[f[2]]],
                color: col,
                opacity: op,
                edge: true,
                dashed: Boolean(opts.dashed),
                label: fi === 0 ? lbl : ''
              });
            });
          }
          continue;
        }

        if (key === 'box' || key === 'cuboid') {
          const tuples = this.extractParenTuples(val);
          const p1 = evalTuple3(tuples[0]);
          const p2 = evalTuple3(tuples[1]);
          if (p1 && p2) {
            const col = opts.color || nextColor();
            const op = opts.opacity !== undefined ? Number(opts.opacity) : 0.12;
            const lbl = opts.label || '';
            const [x0, x1] = [Math.min(p1[0], p2[0]), Math.max(p1[0], p2[0])];
            const [y0, y1] = [Math.min(p1[1], p2[1]), Math.max(p1[1], p2[1])];
            const [z0, z1] = [Math.min(p1[2], p2[2]), Math.max(p1[2], p2[2])];
            const v = [
              [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
              [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]
            ];
            const faces = [
              [0, 1, 2, 3], [4, 5, 6, 7],
              [0, 1, 5, 4], [2, 3, 7, 6],
              [1, 2, 6, 5], [3, 0, 4, 7]
            ];
            faces.forEach((f, fi) => {
              config.polygons.push({
                pts: f.map(idx => v[idx]),
                color: col,
                opacity: op,
                edge: true,
                dashed: Boolean(opts.dashed),
                label: fi === 0 ? lbl : ''
              });
            });
          }
          continue;
        }

        if (key === 'plane') {
          const eq = this.parseLinearPlane3D(val, xVar, yVar, zVar);
          if (eq) {
            config.planes.push({
              ...eq,
              color: opts.color || nextColor(),
              opacity: opts.opacity !== undefined ? Number(opts.opacity) : 0.22,
              dashed: Boolean(opts.dashed),
              label: opts.label || val
            });
          }
          continue;
        }

        if (key === 'sphere') {
          const tuples = this.extractParenTuples(val);
          const center = evalTuple3(tuples[0]);
          const openIdx = val.indexOf('(');
          let closeIdx = -1;
          if (openIdx !== -1) {
            let depth = 0;
            for (let k = openIdx; k < val.length; k++) {
              if (val[k] === '(') depth++;
              else if (val[k] === ')') {
                depth--;
                if (depth === 0) { closeIdx = k; break; }
              }
            }
          }
          const rest = closeIdx !== -1 ? val.slice(closeIdx + 1).replace(/^\s*,\s*/, '').trim() : '';
          const r = this.evalMathConst(opts.r || opts.radius || rest, NaN);
          if (center && Number.isFinite(r) && r > 0) {
            config.spheres.push({
              center, r,
              color: opts.color || nextColor(),
              opacity: opts.opacity !== undefined ? Number(opts.opacity) : 0.16,
              label: opts.label || ''
            });
          }
          continue;
        }

        if (key === 'circle' || key === 'circle3d') {
          const tuples = this.extractParenTuples(val);
          const center = evalTuple3(tuples[0]);
          const openIdx = val.indexOf('(');
          let closeIdx = -1;
          if (openIdx !== -1) {
            let depth = 0;
            for (let k = openIdx; k < val.length; k++) {
              if (val[k] === '(') depth++;
              else if (val[k] === ')') {
                depth--;
                if (depth === 0) { closeIdx = k; break; }
              }
            }
          }
          const rest = closeIdx !== -1 ? val.slice(closeIdx + 1).replace(/^\s*,\s*/, '').trim() : '';
          const r = this.evalMathConst(opts.r || opts.radius || rest, NaN);
          let normal = [0, 0, 1];
          if (opts.normal) {
            const nt = this.extractParenTuples(opts.normal);
            const nv = evalTuple3(nt[0]);
            if (nv && Math.hypot(nv[0], nv[1], nv[2]) > 1e-10) normal = nv;
          }
          if (center && Number.isFinite(r) && r > 0) {
            config.circles.push({
              center, r, normal,
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              fill: opts.fill !== undefined ? opts.fill !== 'false' : false,
              opacity: opts.opacity !== undefined ? Number(opts.opacity) : 0.18,
              label: opts.label || ''
            });
          }
          continue;
        }

        if (key === 'param' || key === 'parametric') {
          const tuples = this.extractParenTuples(val);
          if (tuples[0] && tuples[0].length >= 3) {
            const fx = this.compileMathExpr(tuples[0][0], 't', 't', 'y');
            const fy = this.compileMathExpr(tuples[0][1], 't', 't', 'y');
            const fz = this.compileMathExpr(tuples[0][2], 't', 't', 'y');
            const tRange = this.parseBracketPair(opts.t || opts.domain || '[0, 2*pi]', [0, 2 * Math.PI]);
            config.curves.push({
              fx, fy, fz,
              tMin: tRange[0],
              tMax: tRange[1],
              color: opts.color || nextColor(),
              dashed: Boolean(opts.dashed),
              label: opts.label || ''
            });
          }
          continue;
        }
      }

      // 曲面 z = f(x, y)
      if (lhsZRegex.test(main)) {
        const rhs = main.replace(lhsZRegex, '').trim();
        const fn = this.compileMathExpr2D(rhs, xVar, xVar, yVar);
        config.surfaces.push({
          fn,
          color: opts.color || nextColor(),
          opacity: opts.opacity !== undefined ? Number(opts.opacity) : 0.42,
          steps: opts.steps ? Math.max(6, Math.min(36, Number(opts.steps))) : 16,
          xSub: opts.xrange ? this.parseBracketPair(opts.xrange, null) : (opts.domain ? this.parseBracketPair(opts.domain, null) : null),
          ySub: opts.yrange ? this.parseBracketPair(opts.yrange, null) : (opts.range ? this.parseBracketPair(opts.range, null) : null),
          label: opts.label || main
        });
      }
    }

    // 未指定の軸範囲をオブジェクトから自動フィット
    let bxMin = 0, bxMax = 0, byMin = 0, byMax = 0, bzMin = 0, bzMax = 0;
    let hasBounds = false;
    const includeP = (p) => {
      if (!p) return;
      if (!hasBounds) {
        bxMin = Math.min(0, p[0]); bxMax = Math.max(0, p[0]);
        byMin = Math.min(0, p[1]); byMax = Math.max(0, p[1]);
        bzMin = Math.min(0, p[2]); bzMax = Math.max(0, p[2]);
        hasBounds = true;
      } else {
        bxMin = Math.min(bxMin, p[0]); bxMax = Math.max(bxMax, p[0]);
        byMin = Math.min(byMin, p[1]); byMax = Math.max(byMax, p[1]);
        bzMin = Math.min(bzMin, p[2]); bzMax = Math.max(bzMax, p[2]);
      }
    };
    config.points.forEach(pt => includeP(pt.p));
    config.segments.forEach(s => { includeP(s.p1); includeP(s.p2); });
    config.vectors.forEach(v => { includeP(v.p1); includeP(v.p2); });
    config.polygons.forEach(pg => pg.pts.forEach(includeP));
    config.spheres.forEach(sp => {
      includeP([sp.center[0] - sp.r, sp.center[1] - sp.r, sp.center[2] - sp.r]);
      includeP([sp.center[0] + sp.r, sp.center[1] + sp.r, sp.center[2] + sp.r]);
    });
    config.circles.forEach(ci => {
      includeP([ci.center[0] - ci.r, ci.center[1] - ci.r, ci.center[2] - ci.r]);
      includeP([ci.center[0] + ci.r, ci.center[1] + ci.r, ci.center[2] + ci.r]);
    });

    const padRange = (lo, hi) => {
      if (!hasBounds) return [-3, 3];
      const span = Math.max(hi - lo, 2);
      const pad = span * 0.22;
      return [Math.floor((lo - pad) * 2) / 2, Math.ceil((hi + pad) * 2) / 2];
    };
    if (!config.xrange) config.xrange = padRange(bxMin, bxMax);
    if (!config.yrange) config.yrange = padRange(byMin, byMax);
    if (!config.zrange) config.zrange = padRange(bzMin, bzMax);

    return config;
  }

  mountGraph3DWidget(widgetEl, specText) {
    const spec = this.parseGraph3DSpec(specText);
    const box = { x: spec.xrange, y: spec.yrange, z: spec.zrange };
    const center = [
      (box.x[0] + box.x[1]) / 2,
      (box.y[0] + box.y[1]) / 2,
      (box.z[0] + box.z[1]) / 2
    ];
    const xSpan = Math.max(box.x[1] - box.x[0], 1e-4);
    const ySpan = Math.max(box.y[1] - box.y[0], 1e-4);
    const zSpan = Math.max(box.z[1] - box.z[0], 1e-4);
    const sceneRadius = Math.max(xSpan, ySpan, zSpan) * 0.58;

    const initCam = {
      az: (spec.view[0] * Math.PI) / 180,
      el: (spec.view[1] * Math.PI) / 180,
      zoom: 1
    };
    const cam = { ...initCam };

    const formatDeg = (rad) => `${Math.round((rad * 180) / Math.PI)}°`;

    widgetEl.innerHTML = `
      <div class="graph-toolbar">
        <div class="graph-title">🧊 ${this.renderGraphLabelHtml(spec.title)}</div>
        <div class="graph-controls">
          <span class="graph-coords-badge">視点 (${formatDeg(cam.az)}, ${formatDeg(cam.el)})</span>
          <button type="button" class="graph-ctrl-btn active" data-act="view-3d" title="標準3D視点">3D</button>
          <button type="button" class="graph-ctrl-btn" data-act="view-xy" title="xy平面 (真上)">${this.escapeHtml(spec.xLabel + spec.yLabel)}</button>
          <button type="button" class="graph-ctrl-btn" data-act="view-xz" title="xz平面">${this.escapeHtml(spec.xLabel + spec.zLabel)}</button>
          <button type="button" class="graph-ctrl-btn" data-act="view-yz" title="yz平面">${this.escapeHtml(spec.yLabel + spec.zLabel)}</button>
          <button type="button" class="graph-ctrl-btn" data-act="zoom-in" title="拡大">＋</button>
          <button type="button" class="graph-ctrl-btn" data-act="zoom-out" title="縮小">－</button>
          <button type="button" class="graph-ctrl-btn" data-act="reset" title="視点をリセット">リセット</button>
          <button type="button" class="graph-ctrl-btn" data-act="download" title="グラフをPNG画像で保存">PNG保存</button>
        </div>
      </div>
      <div class="graph-canvas-wrap graph-3d-wrap">
        <canvas class="graph-canvas graph-3d-canvas"></canvas>
        <div class="graph-point-labels-layer"></div>
        <div class="graph-3d-hint">ドラッグで回転・ホイールで拡大縮小</div>
      </div>
      <div class="graph-legend"></div>
    `;

    const canvas = widgetEl.querySelector('.graph-canvas');
    const pointLabelsLayer = widgetEl.querySelector('.graph-point-labels-layer');
    const angleBadge = widgetEl.querySelector('.graph-coords-badge');
    const legendEl = widgetEl.querySelector('.graph-legend');
    const viewBtns = widgetEl.querySelectorAll('[data-act^="view-"]');

    // 特徴点 HTML KaTeX バッジ
    const pointBadgeEls = spec.points.map(pt => {
      const rawText = pt.rawLabel || pt.label || '';
      if (!rawText) return null;
      const badge = document.createElement('div');
      badge.className = 'graph-point-badge';
      badge.style.borderColor = pt.color;
      badge.innerHTML = this.renderGraphLabelHtml(rawText);
      pointLabelsLayer.appendChild(badge);
      return badge;
    });

    // 凡例生成
    const legendHtml = [];
    const seenLegend = new Set();
    const pushLegend = (swatchHtml, rawLabel) => {
      if (!rawLabel) return;
      const key = swatchHtml + '::' + rawLabel;
      if (seenLegend.has(key)) return;
      seenLegend.add(key);
      legendHtml.push(`<span class="graph-legend-item">${swatchHtml}<span>${this.renderGraphLabelHtml(rawLabel)}</span></span>`);
    };
    spec.planes.forEach(pl => pushLegend(`<span class="graph-legend-swatch swatch-shade" style="--swatch-color:${this.escapeHtml(pl.color)}"></span>`, pl.label));
    spec.spheres.forEach(sp => pushLegend(`<span class="graph-legend-swatch swatch-shade" style="--swatch-color:${this.escapeHtml(sp.color)};border-radius:50%"></span>`, sp.label));
    spec.surfaces.forEach(sf => pushLegend(`<span class="graph-legend-swatch swatch-shade" style="--swatch-color:${this.escapeHtml(sf.color)}"></span>`, sf.label));
    spec.polygons.forEach(pg => pushLegend(`<span class="graph-legend-swatch swatch-shade" style="--swatch-color:${this.escapeHtml(pg.color)}"></span>`, pg.label));
    spec.circles.forEach(ci => pushLegend(`<span class="graph-legend-swatch" style="background:${this.escapeHtml(ci.color)}"></span>`, ci.label));
    spec.segments.forEach(sg => pushLegend(`<span class="graph-legend-swatch" style="background:${this.escapeHtml(sg.color)}"></span>`, sg.label));
    spec.vectors.forEach(vc => pushLegend(`<span class="graph-legend-swatch" style="background:${this.escapeHtml(vc.color)}"></span>`, vc.label));
    spec.lines.forEach(ln => pushLegend(`<span class="graph-legend-swatch" style="background:${this.escapeHtml(ln.color)}"></span>`, ln.label));
    spec.curves.forEach(cv => pushLegend(`<span class="graph-legend-swatch" style="background:${this.escapeHtml(cv.color)}"></span>`, cv.label));
    spec.points.forEach(pt => pushLegend(`<span class="graph-legend-swatch swatch-point" style="background:${this.escapeHtml(pt.color)}"></span>`, pt.rawLabel || pt.label));

    if (legendHtml.length > 0) {
      legendEl.innerHTML = legendHtml.join('');
    } else {
      legendEl.style.display = 'none';
    }

    const draw = (exportMode = false) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(Math.floor(rect.width), 320);
      const h = Math.max(Math.floor(rect.height), 320);
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const isDark = document.body.classList.contains('theme-dark');
      const bgCol = isDark ? '#0f172a' : '#ffffff';
      const gridCol = isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(100, 116, 139, 0.18)';
      const axisCol = isDark ? '#94a3b8' : '#475569';
      const tickCol = isDark ? '#cbd5e1' : '#64748b';
      const textCol = isDark ? '#f8fafc' : '#0f172a';

      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, w, h);

      // カメラ基底ベクトル (右手系: +z上, az=32°, el=22° で +x手前左, +y右)
      const cosEl = Math.cos(cam.el), sinEl = Math.sin(cam.el);
      const cosAz = Math.cos(cam.az), sinAz = Math.sin(cam.az);
      const fwd = [cosEl * cosAz, cosEl * sinAz, sinEl]; // カメラ方向（大きいほど手前）
      const right = [-sinAz, cosAz, 0];
      const up = [-sinEl * cosAz, -sinEl * sinAz, cosEl];
      const lightDir = [
        0.45 * right[0] + 0.65 * up[0] + 0.6 * fwd[0],
        0.45 * right[1] + 0.65 * up[1] + 0.6 * fwd[1],
        0.45 * right[2] + 0.65 * up[2] + 0.6 * fwd[2]
      ];
      const lLen = Math.hypot(lightDir[0], lightDir[1], lightDir[2]) || 1;
      lightDir[0] /= lLen; lightDir[1] /= lLen; lightDir[2] /= lLen;

      const baseScale = (Math.min(w, h) * 0.36 * cam.zoom) / sceneRadius;
      const fovDist = sceneRadius * 5.2;

      const project = (x, y, z) => {
        const dx = x - center[0];
        const dy = y - center[1];
        const dz = z - center[2];
        const rx = dx * right[0] + dy * right[1] + dz * right[2];
        const uy = dx * up[0] + dy * up[1] + dz * up[2];
        const depth = dx * fwd[0] + dy * fwd[1] + dz * fwd[2];
        const persp = fovDist / Math.max(fovDist - depth, sceneRadius * 0.6);
        return {
          sx: w / 2 + rx * baseScale * persp,
          sy: h / 2 - uy * baseScale * persp,
          depth,
          scale: baseScale * persp
        };
      };

      const drawQueue = [];

      const pushSegment = (p1, p2, color, width = 2, dashed = false, dotted = false, subdiv = 6) => {
        const steps = Math.max(1, subdiv);
        for (let i = 0; i < steps; i++) {
          const t0 = i / steps;
          const t1 = (i + 1) / steps;
          const q1 = [p1[0] + (p2[0] - p1[0]) * t0, p1[1] + (p2[1] - p1[1]) * t0, p1[2] + (p2[2] - p1[2]) * t0];
          const q2 = [p1[0] + (p2[0] - p1[0]) * t1, p1[1] + (p2[1] - p1[1]) * t1, p1[2] + (p2[2] - p1[2]) * t1];
          const pr1 = project(q1[0], q1[1], q1[2]);
          const pr2 = project(q2[0], q2[1], q2[2]);
          drawQueue.push({
            depth: (pr1.depth + pr2.depth) / 2,
            draw: (c) => {
              c.save();
              c.strokeStyle = color;
              c.lineWidth = width;
              c.lineCap = 'round';
              if (dashed) c.setLineDash([6, 4]);
              else if (dotted) c.setLineDash([2, 4]);
              c.beginPath();
              c.moveTo(pr1.sx, pr1.sy);
              c.lineTo(pr2.sx, pr2.sy);
              c.stroke();
              c.restore();
            }
          });
        }
      };

      const drawArrowHead = (c, x1, y1, x2, y2, color, size = 8) => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        c.save();
        c.fillStyle = color;
        c.beginPath();
        c.moveTo(x2, y2);
        c.lineTo(x2 - size * Math.cos(ang - 0.36), y2 - size * Math.sin(ang - 0.36));
        c.lineTo(x2 - size * Math.cos(ang + 0.36), y2 - size * Math.sin(ang + 0.36));
        c.closePath();
        c.fill();
        c.restore();
      };

      const pushPolygon = (pts, color, opacity, edge = true, dashed = false, subdivLevel = 1) => {
        if (pts.length < 3) return;
        // 法線による簡易陰影
        const e1 = [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1], pts[1][2] - pts[0][2]];
        const e2 = [pts[2][0] - pts[0][0], pts[2][1] - pts[0][1], pts[2][2] - pts[0][2]];
        let nx = e1[1] * e2[2] - e1[2] * e2[1];
        let ny = e1[2] * e2[0] - e1[0] * e2[2];
        let nz = e1[0] * e2[1] - e1[1] * e2[0];
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
        const shadeFactor = 0.72 + 0.28 * Math.abs(nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]);
        const effAlpha = Math.min(0.85, opacity * shadeFactor);

        const emitTri = (a, b, cPt, lvl) => {
          if (lvl > 0) {
            const ab = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
            const bc = [(b[0] + cPt[0]) / 2, (b[1] + cPt[1]) / 2, (b[2] + cPt[2]) / 2];
            const ca = [(cPt[0] + a[0]) / 2, (cPt[1] + a[1]) / 2, (cPt[2] + a[2]) / 2];
            emitTri(a, ab, ca, lvl - 1);
            emitTri(ab, b, bc, lvl - 1);
            emitTri(ca, bc, cPt, lvl - 1);
            emitTri(ab, bc, ca, lvl - 1);
            return;
          }
          const pa = project(a[0], a[1], a[2]);
          const pb = project(b[0], b[1], b[2]);
          const pc = project(cPt[0], cPt[1], cPt[2]);
          drawQueue.push({
            depth: (pa.depth + pb.depth + pc.depth) / 3,
            draw: (ctx2) => {
              ctx2.save();
              ctx2.fillStyle = this.colorWithAlpha(color, effAlpha);
              ctx2.beginPath();
              ctx2.moveTo(pa.sx, pa.sy);
              ctx2.lineTo(pb.sx, pb.sy);
              ctx2.lineTo(pc.sx, pc.sy);
              ctx2.closePath();
              ctx2.fill();
              ctx2.restore();
            }
          });
        };

        for (let i = 1; i < pts.length - 1; i++) {
          emitTri(pts[0], pts[i], pts[i + 1], subdivLevel);
        }
        if (edge) {
          for (let i = 0; i < pts.length; i++) {
            pushSegment(pts[i], pts[(i + 1) % pts.length], color, 1.8, dashed, false, 4);
          }
        }
      };

      // 1. xy平面 (z = 0) グリッド
      const tickStep = this.niceGridStep(Math.max(xSpan, ySpan, zSpan) * 2.0);
      if (spec.grid && box.z[0] <= 0 && box.z[1] >= 0) {
        const gxStart = Math.ceil(box.x[0] / tickStep) * tickStep;
        for (let gx = gxStart; gx <= box.x[1] + tickStep * 1e-4; gx += tickStep) {
          pushSegment([gx, box.y[0], 0], [gx, box.y[1], 0], gridCol, 1, false, false, 4);
        }
        const gyStart = Math.ceil(box.y[0] / tickStep) * tickStep;
        for (let gy = gyStart; gy <= box.y[1] + tickStep * 1e-4; gy += tickStep) {
          pushSegment([box.x[0], gy, 0], [box.x[1], gy, 0], gridCol, 1, false, false, 4);
        }
      }

      // 2. 座標軸 x, y, z（目盛り・矢印・ラベル）
      const xAxisMin = Math.min(box.x[0], 0);
      const xAxisMax = Math.max(box.x[1], 0);
      const yAxisMin = Math.min(box.y[0], 0);
      const yAxisMax = Math.max(box.y[1], 0);
      const zAxisMin = Math.min(box.z[0], 0);
      const zAxisMax = Math.max(box.z[1], 0);

      pushSegment([xAxisMin, 0, 0], [xAxisMax, 0, 0], axisCol, 1.7, false, false, 8);
      pushSegment([0, yAxisMin, 0], [0, yAxisMax, 0], axisCol, 1.7, false, false, 8);
      pushSegment([0, 0, zAxisMin], [0, 0, zAxisMax], axisCol, 1.7, false, false, 8);

      // 軸の矢印とラベル
      const axisTips = [
        { from: [xAxisMin, 0, 0], to: [xAxisMax, 0, 0], lbl: spec.xLabel },
        { from: [0, yAxisMin, 0], to: [0, yAxisMax, 0], lbl: spec.yLabel },
        { from: [0, 0, zAxisMin], to: [0, 0, zAxisMax], lbl: spec.zLabel }
      ];
      axisTips.forEach(ax => {
        const pFrom = project(ax.from[0], ax.from[1], ax.from[2]);
        const pTo = project(ax.to[0], ax.to[1], ax.to[2]);
        const dirX = pTo.sx - pFrom.sx;
        const dirY = pTo.sy - pFrom.sy;
        const len = Math.hypot(dirX, dirY) || 1;
        drawQueue.push({
          depth: pTo.depth + 0.02,
          draw: (c) => {
            if (len > 4) drawArrowHead(c, pFrom.sx, pFrom.sy, pTo.sx, pTo.sy, axisCol, 8);
            c.save();
            c.fillStyle = textCol;
            c.font = 'italic bold 14px "Inter", "Noto Sans JP", serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(ax.lbl, pTo.sx + (dirX / len) * 14, pTo.sy + (dirY / len) * 14);
            c.restore();
          }
        });
      });

      // 原点ラベル O と軸目盛り数値
      const pO = project(0, 0, 0);
      drawQueue.push({
        depth: pO.depth + 0.01,
        draw: (c) => {
          c.save();
          c.fillStyle = textCol;
          c.font = 'italic bold 13px "Inter", serif';
          c.textAlign = 'right';
          c.textBaseline = 'top';
          c.fillText(spec.originLabel || 'O', pO.sx - 6, pO.sy + 5);
          c.restore();
        }
      });

      const addAxisTicks = (lo, hi, mkPt, offX, offY) => {
        const start = Math.ceil(lo / tickStep) * tickStep;
        for (let v = start; v <= hi + tickStep * 1e-4; v += tickStep) {
          if (Math.abs(v) < tickStep * 1e-3) continue;
          if (hi > 0 && Math.abs(v - hi) < tickStep * 0.25) continue;
          const pt = mkPt(v);
          const pr = project(pt[0], pt[1], pt[2]);
          const txt = this.formatTickNumber(v, tickStep);
          drawQueue.push({
            depth: pr.depth - 0.01,
            draw: (c) => {
              c.save();
              c.fillStyle = tickCol;
              c.beginPath();
              c.arc(pr.sx, pr.sy, 2, 0, Math.PI * 2);
              c.fill();
              c.font = '10.5px "JetBrains Mono", monospace';
              c.textAlign = 'center';
              c.textBaseline = 'middle';
              c.fillText(txt, pr.sx + offX, pr.sy + offY);
              c.restore();
            }
          });
        }
      };
      addAxisTicks(xAxisMin, xAxisMax, v => [v, 0, 0], -9, 10);
      addAxisTicks(yAxisMin, yAxisMax, v => [0, v, 0], 4, 12);
      addAxisTicks(zAxisMin, zAxisMax, v => [0, 0, v], -13, 0);

      // 3. 平面 (plane: ax + by + cz = d)
      spec.planes.forEach(pl => {
        const poly = this.clipPlaneToBox3D(pl.a, pl.b, pl.c, pl.d, box);
        if (poly.length >= 3) {
          pushPolygon(poly, pl.color, pl.opacity, true, pl.dashed, 2);
        }
      });

      // 4. 多角形・四面体・直方体
      spec.polygons.forEach(pg => {
        pushPolygon(pg.pts, pg.color, pg.opacity, pg.edge, pg.dashed, 1);
      });

      // 5. 曲面 z = f(x, y)
      spec.surfaces.forEach(sf => {
        const xLo = sf.xSub ? sf.xSub[0] : box.x[0];
        const xHi = sf.xSub ? sf.xSub[1] : box.x[1];
        const yLo = sf.ySub ? sf.ySub[0] : box.y[0];
        const yHi = sf.ySub ? sf.ySub[1] : box.y[1];
        const N = sf.steps;
        const gridPts = [];
        for (let i = 0; i <= N; i++) {
          const row = [];
          const x = xLo + ((xHi - xLo) * i) / N;
          for (let j = 0; j <= N; j++) {
            const y = yLo + ((yHi - yLo) * j) / N;
            const z = sf.fn(x, y);
            row.push(Number.isFinite(z) && z >= box.z[0] - zSpan * 0.5 && z <= box.z[1] + zSpan * 0.5 ? [x, y, z] : null);
          }
          gridPts.push(row);
        }
        for (let i = 0; i < N; i++) {
          for (let j = 0; j < N; j++) {
            const a = gridPts[i][j], b = gridPts[i + 1][j], cPt = gridPts[i + 1][j + 1], dPt = gridPts[i][j + 1];
            if (!a || !b || !cPt || !dPt) continue;
            const pa = project(a[0], a[1], a[2]);
            const pb = project(b[0], b[1], b[2]);
            const pc = project(cPt[0], cPt[1], cPt[2]);
            const pd = project(dPt[0], dPt[1], dPt[2]);
            const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
            const e2 = [dPt[0] - a[0], dPt[1] - a[1], dPt[2] - a[2]];
            let nx = e1[1] * e2[2] - e1[2] * e2[1];
            let ny = e1[2] * e2[0] - e1[0] * e2[2];
            let nz = e1[0] * e2[1] - e1[1] * e2[0];
            const nl = Math.hypot(nx, ny, nz) || 1;
            const shade = 0.58 + 0.42 * Math.abs((nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]) / nl);
            drawQueue.push({
              depth: (pa.depth + pb.depth + pc.depth + pd.depth) / 4,
              draw: (ctx2) => {
                ctx2.save();
                ctx2.fillStyle = this.colorWithAlpha(sf.color, Math.min(0.85, sf.opacity * shade));
                ctx2.strokeStyle = this.colorWithAlpha(sf.color, 0.55);
                ctx2.lineWidth = 0.8;
                ctx2.beginPath();
                ctx2.moveTo(pa.sx, pa.sy);
                ctx2.lineTo(pb.sx, pb.sy);
                ctx2.lineTo(pc.sx, pc.sy);
                ctx2.lineTo(pd.sx, pd.sy);
                ctx2.closePath();
                ctx2.fill();
                ctx2.stroke();
                ctx2.restore();
              }
            });
          }
        }
      });

      // 6. 球面 (sphere: (cx, cy, cz), r)
      spec.spheres.forEach(sp => {
        const [cx, cy, cz] = sp.center;
        const pc = project(cx, cy, cz);
        const rPx = sp.r * pc.scale;
        drawQueue.push({
          depth: pc.depth,
          draw: (c) => {
            c.save();
            const grad = c.createRadialGradient(
              pc.sx - rPx * 0.28, pc.sy - rPx * 0.28, rPx * 0.08,
              pc.sx, pc.sy, Math.max(rPx, 1)
            );
            grad.addColorStop(0, this.colorWithAlpha(sp.color, Math.min(0.32, sp.opacity * 1.4)));
            grad.addColorStop(1, this.colorWithAlpha(sp.color, sp.opacity * 0.55));
            c.fillStyle = grad;
            c.beginPath();
            c.arc(pc.sx, pc.sy, Math.max(rPx, 1), 0, Math.PI * 2);
            c.fill();
            c.strokeStyle = this.colorWithAlpha(sp.color, 0.85);
            c.lineWidth = 1.8;
            c.stroke();
            c.restore();
          }
        });

        // 3本の大円（赤道・子午線2本）を前面実線・背面破線で描画
        const ringAxes = [
          [[1, 0, 0], [0, 1, 0]],
          [[1, 0, 0], [0, 0, 1]],
          [[0, 1, 0], [0, 0, 1]]
        ];
        const ringSegs = 60;
        ringAxes.forEach(([u, v]) => {
          for (let i = 0; i < ringSegs; i++) {
            const t0 = (i / ringSegs) * Math.PI * 2;
            const t1 = ((i + 1) / ringSegs) * Math.PI * 2;
            const tm = (t0 + t1) / 2;
            const mk = (t) => [
              cx + sp.r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]),
              cy + sp.r * (Math.cos(t) * u[1] + Math.sin(t) * v[1]),
              cz + sp.r * (Math.cos(t) * u[2] + Math.sin(t) * v[2])
            ];
            const p0 = mk(t0), p1 = mk(t1), pm = mk(tm);
            const dotFwd = (pm[0] - cx) * fwd[0] + (pm[1] - cy) * fwd[1] + (pm[2] - cz) * fwd[2];
            const isFront = dotFwd >= -1e-4;
            const pr0 = project(p0[0], p0[1], p0[2]);
            const pr1 = project(p1[0], p1[1], p1[2]);
            drawQueue.push({
              depth: (pr0.depth + pr1.depth) / 2,
              draw: (c) => {
                c.save();
                c.strokeStyle = this.colorWithAlpha(sp.color, isFront ? 0.65 : 0.28);
                c.lineWidth = isFront ? 1.25 : 1;
                if (!isFront) c.setLineDash([4, 4]);
                c.beginPath();
                c.moveTo(pr0.sx, pr0.sy);
                c.lineTo(pr1.sx, pr1.sy);
                c.stroke();
                c.restore();
              }
            });
          }
        });
      });

      // 7. 空間上の円 (circle: (cx, cy, cz), r | normal: (nx, ny, nz))
      spec.circles.forEach(ci => {
        const [cx, cy, cz] = ci.center;
        const nLen = Math.hypot(ci.normal[0], ci.normal[1], ci.normal[2]) || 1;
        const nx = ci.normal[0] / nLen, ny = ci.normal[1] / nLen, nz = ci.normal[2] / nLen;
        const ref = Math.abs(nz) < 0.9 ? [0, 0, 1] : [1, 0, 0];
        let ux = ny * ref[2] - nz * ref[1];
        let uy = nz * ref[0] - nx * ref[2];
        let uz = nx * ref[1] - ny * ref[0];
        const uLen = Math.hypot(ux, uy, uz) || 1;
        ux /= uLen; uy /= uLen; uz /= uLen;
        const vx = ny * uz - nz * uy;
        const vy = nz * ux - nx * uz;
        const vz = nx * uy - ny * ux;

        const segs = 64;
        const ringPts = [];
        for (let i = 0; i < segs; i++) {
          const t = (i / segs) * Math.PI * 2;
          ringPts.push([
            cx + ci.r * (Math.cos(t) * ux + Math.sin(t) * vx),
            cy + ci.r * (Math.cos(t) * uy + Math.sin(t) * vy),
            cz + ci.r * (Math.cos(t) * uz + Math.sin(t) * vz)
          ]);
        }
        if (ci.fill) {
          pushPolygon(ringPts, ci.color, ci.opacity, false, false, 0);
        }
        for (let i = 0; i < segs; i++) {
          pushSegment(ringPts[i], ringPts[(i + 1) % segs], ci.color, 2.3, ci.dashed, false, 1);
        }
      });

      // 8. 線分・直線・ベクトル・3D媒介変数曲線
      spec.segments.forEach(sg => {
        pushSegment(sg.p1, sg.p2, sg.color, sg.width, sg.dashed, sg.dotted, 10);
      });

      spec.lines.forEach(ln => {
        const span = Math.max(xSpan, ySpan, zSpan);
        const tLo = ln.tRange ? ln.tRange[0] : -span / Math.hypot(ln.dir[0], ln.dir[1], ln.dir[2]);
        const tHi = ln.tRange ? ln.tRange[1] : span / Math.hypot(ln.dir[0], ln.dir[1], ln.dir[2]);
        const p1 = [ln.p0[0] + ln.dir[0] * tLo, ln.p0[1] + ln.dir[1] * tLo, ln.p0[2] + ln.dir[2] * tLo];
        const p2 = [ln.p0[0] + ln.dir[0] * tHi, ln.p0[1] + ln.dir[1] * tHi, ln.p0[2] + ln.dir[2] * tHi];
        pushSegment(p1, p2, ln.color, 2.1, ln.dashed, ln.dotted, 14);
      });

      spec.vectors.forEach(vc => {
        pushSegment(vc.p1, vc.p2, vc.color, 2.6, vc.dashed, false, 10);
        const pr1 = project(vc.p1[0], vc.p1[1], vc.p1[2]);
        const pr2 = project(vc.p2[0], vc.p2[1], vc.p2[2]);
        drawQueue.push({
          depth: pr2.depth + 0.03,
          draw: (c) => drawArrowHead(c, pr1.sx, pr1.sy, pr2.sx, pr2.sy, vc.color, 10)
        });
      });

      spec.curves.forEach(cv => {
        const steps = 160;
        let prev = null;
        for (let i = 0; i <= steps; i++) {
          const t = cv.tMin + ((cv.tMax - cv.tMin) * i) / steps;
          const x = cv.fx(t), y = cv.fy(t), z = cv.fz(t);
          if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
            const cur = [x, y, z];
            if (prev) pushSegment(prev, cur, cv.color, 2.3, cv.dashed, false, 1);
            prev = cur;
          } else {
            prev = null;
          }
        }
      });

      // 9. 特徴点と3D座標補助線 (point -> xy平面への垂線 -> x軸・y軸への垂線)
      spec.points.forEach((pt, idx) => {
        const [x, y, z] = pt.p;
        if (pt.guide) {
          const gCol = this.colorWithAlpha(pt.color, 0.55);
          if (Math.abs(z) > 1e-6) {
            pushSegment([x, y, z], [x, y, 0], gCol, 1.2, true, false, 4);
          }
          if (Math.abs(y) > 1e-6) {
            pushSegment([x, y, 0], [x, 0, 0], gCol, 1.1, true, false, 4);
          }
          if (Math.abs(x) > 1e-6) {
            pushSegment([x, y, 0], [0, y, 0], gCol, 1.1, true, false, 4);
          }
        }
        const pr = project(x, y, z);
        drawQueue.push({
          depth: pr.depth + 0.05,
          draw: (c) => {
            c.save();
            c.fillStyle = bgCol;
            c.beginPath();
            c.arc(pr.sx, pr.sy, 5.5, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = pt.color;
            c.beginPath();
            c.arc(pr.sx, pr.sy, 4.2, 0, Math.PI * 2);
            c.fill();
            c.restore();

            if (exportMode && pt.label) {
              c.save();
              c.font = 'bold 12px "Inter", "Noto Sans JP", sans-serif';
              const tw = c.measureText(pt.label).width;
              const bx = Math.max(4, Math.min(w - tw - 14, pr.sx - (tw + 10) / 2));
              const by = Math.max(4, pr.sy - 28);
              c.fillStyle = isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.92)';
              c.strokeStyle = pt.color;
              c.lineWidth = 1.2;
              c.fillRect(bx, by, tw + 10, 20);
              c.strokeRect(bx, by, tw + 10, 20);
              c.fillStyle = textCol;
              c.textAlign = 'left';
              c.textBaseline = 'middle';
              c.fillText(pt.label, bx + 5, by + 10);
              c.restore();
            }
          }
        });

        const badgeEl = pointBadgeEls[idx];
        if (badgeEl) {
          badgeEl.style.display = exportMode ? 'none' : 'block';
          const bw = badgeEl.offsetWidth || 44;
          const bh = badgeEl.offsetHeight || 22;
          const bx = Math.max(bw / 2 + 4, Math.min(w - bw / 2 - 4, pr.sx));
          const by = Math.max(bh + 4, Math.min(h - 4, pr.sy - 10));
          badgeEl.style.left = `${bx}px`;
          badgeEl.style.top = `${by}px`;
          badgeEl.style.zIndex = String(Math.max(1, Math.round((pr.depth + sceneRadius * 4) * 10)));
        }
      });

      // Painter's Algorithm (奥から手前へ描画)
      drawQueue.sort((a, b) => a.depth - b.depth);
      for (const item of drawQueue) {
        item.draw(ctx);
      }

      if (angleBadge) {
        angleBadge.textContent = `視点 (${formatDeg(cam.az)}, ${formatDeg(cam.el)})`;
      }
      ctx.restore();
    };

    widgetEl._redrawGraph = () => draw(false);

    // マウス・タッチドラッグで3D回転
    let isDragging = false;
    let dragStart = null;
    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('dragging');
      dragStart = { x: e.clientX, y: e.clientY, az: cam.az, el: cam.el };
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging || !dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      cam.az = dragStart.az - dx * 0.011;
      cam.el = Math.max(-Math.PI * 0.497, Math.min(Math.PI * 0.497, dragStart.el + dy * 0.011));
      viewBtns.forEach(b => b.classList.remove('active'));
      draw(false);
    });
    const endDrag = () => {
      isDragging = false;
      canvas.classList.remove('dragging');
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    // ホイールズーム
    const zoomBy = (factor) => {
      const next = cam.zoom * factor;
      if (next >= 0.3 && next <= 5) {
        cam.zoom = next;
        draw(false);
      }
    };
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomBy(e.deltaY > 0 ? 0.9 : 1.11);
    }, { passive: false });

    // ツールバー操作
    const setActiveViewBtn = (actName) => {
      viewBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-act') === actName));
    };
    widgetEl.querySelectorAll('.graph-ctrl-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-act');
        if (act === 'view-3d') {
          cam.az = initCam.az; cam.el = initCam.el;
          setActiveViewBtn('view-3d');
          draw(false);
        } else if (act === 'view-xy') {
          cam.az = -Math.PI / 2; cam.el = Math.PI * 0.497;
          setActiveViewBtn('view-xy');
          draw(false);
        } else if (act === 'view-xz') {
          cam.az = -Math.PI / 2; cam.el = 0;
          setActiveViewBtn('view-xz');
          draw(false);
        } else if (act === 'view-yz') {
          cam.az = 0; cam.el = 0;
          setActiveViewBtn('view-yz');
          draw(false);
        } else if (act === 'zoom-in') {
          zoomBy(1.2);
        } else if (act === 'zoom-out') {
          zoomBy(0.83);
        } else if (act === 'reset') {
          Object.assign(cam, initCam);
          setActiveViewBtn('view-3d');
          draw(false);
        } else if (act === 'download') {
          draw(true);
          const link = document.createElement('a');
          link.download = `${(spec.title || 'math-graph-3d').replace(/\s+/g, '_')}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          draw(false);
        }
      });
    });

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => draw(false));
      ro.observe(widgetEl);
    }
    requestAnimationFrame(() => draw(false));
  }

  mountGraphWidget(widgetEl, specText) {
    if (this.isGraph3DSpec(specText)) {
      this.mountGraph3DWidget(widgetEl, specText);
      return;
    }
    const spec = this.parseGraphSpec(specText);
    const initCamera = {
      cx: (spec.domain[0] + spec.domain[1]) / 2,
      cy: (spec.range[0] + spec.range[1]) / 2,
      reqXSpan: Math.max(spec.domain[1] - spec.domain[0], 1e-6),
      reqYSpan: Math.max(spec.range[1] - spec.range[0], 1e-6),
      zoom: 1
    };
    const camera = { ...initCamera };
    let squareMode = spec.aspect !== 'free';
    let hoverState = null;

    const getViewForSize = (w, h) => {
      const targetXSpan = camera.reqXSpan * camera.zoom;
      const targetYSpan = camera.reqYSpan * camera.zoom;
      let visXSpan = targetXSpan;
      let visYSpan = targetYSpan;
      if (squareMode) {
        const scale = Math.min(w / targetXSpan, h / targetYSpan);
        visXSpan = w / scale;
        visYSpan = h / scale;
      }
      return {
        xmin: camera.cx - visXSpan / 2,
        xmax: camera.cx + visXSpan / 2,
        ymin: camera.cy - visYSpan / 2,
        ymax: camera.cy + visYSpan / 2
      };
    };

    const xAxisName = spec.xLabel || 'x';
    const yAxisName = spec.yLabel || 'y';
    const originName = spec.originLabel || 'O';
    const emptyCoordsText = `(${xAxisName}, ${yAxisName}) = (-, -)`;

    widgetEl.innerHTML = `
      <div class="graph-toolbar">
        <div class="graph-title">📈 ${this.renderGraphLabelHtml(spec.title)}</div>
        <div class="graph-controls">
          <span class="graph-coords-badge">${this.escapeHtml(emptyCoordsText)}</span>
          <button type="button" class="graph-ctrl-btn ${squareMode ? 'active' : ''}" data-act="toggle-aspect" title="グリッドを正方形（1:1等倍）⇔ 範囲フィットで切り替え">1:1</button>
          <button type="button" class="graph-ctrl-btn" data-act="zoom-in" title="拡大">＋</button>
          <button type="button" class="graph-ctrl-btn" data-act="zoom-out" title="縮小">－</button>
          <button type="button" class="graph-ctrl-btn" data-act="reset" title="表示範囲をリセット">リセット</button>
          <button type="button" class="graph-ctrl-btn" data-act="download" title="グラフをPNG画像で保存">PNG保存</button>
        </div>
      </div>
      <div class="graph-canvas-wrap">
        <canvas class="graph-canvas"></canvas>
        <div class="graph-point-labels-layer"></div>
      </div>
      <div class="graph-legend"></div>
    `;

    const canvas = widgetEl.querySelector('.graph-canvas');
    const pointLabelsLayer = widgetEl.querySelector('.graph-point-labels-layer');
    const coordsBadge = widgetEl.querySelector('.graph-coords-badge');
    const legendEl = widgetEl.querySelector('.graph-legend');
    const aspectBtn = widgetEl.querySelector('[data-act="toggle-aspect"]');

    // グラフ上の特徴点ラベルを KaTeX 対応 HTML バッジとして生成
    const pointBadgeEls = spec.points.map(pt => {
      const rawText = pt.rawLabel || pt.label || '';
      if (!rawText) return null;
      const badge = document.createElement('div');
      badge.className = 'graph-point-badge';
      badge.style.borderColor = pt.color;
      badge.innerHTML = this.renderGraphLabelHtml(rawText);
      pointLabelsLayer.appendChild(badge);
      return badge;
    });

    // 複数領域の斜線方向を自動割り当て（色ごとに /, \, steep/, steep\ を交互割当して重なりが交差斜線になるようにする）
    const autoHatchCycle = ['/', '\\', 'steep/', 'steep\\'];
    const colorHatchMap = new Map();
    let autoHatchIdx = 0;
    const resolveHatchStyle = (color, rawHatch) => {
      if (rawHatch && rawHatch !== 'auto') return rawHatch;
      const key = String(color || '#3b82f6').toLowerCase();
      if (!colorHatchMap.has(key)) {
        colorHatchMap.set(key, autoHatchCycle[(autoHatchIdx++) % autoHatchCycle.length]);
      }
      return colorHatchMap.get(key);
    };
    const hatchToSwatchClass = (hatch) => {
      if (hatch === '\\' || hatch === 'steep\\') return 'swatch-hatch-backslash';
      if (hatch === 'cross') return 'swatch-hatch-cross';
      if (hatch === 'none') return 'swatch-hatch-none';
      return 'swatch-hatch-slash';
    };
    const getHatchPasses = (hatch) => {
      if (hatch === 'none') return [];
      if (hatch === '\\') return [{ slope: 1, spacing: 10 }];
      if (hatch === 'steep/') return [{ slope: -0.5, spacing: 9 }];
      if (hatch === 'steep\\') return [{ slope: 0.5, spacing: 9 }];
      if (hatch === 'cross') return [{ slope: -1, spacing: 10 }, { slope: 1, spacing: 10 }];
      return [{ slope: -1, spacing: 10 }];
    };

    const resolvedShades = (spec.shades || []).map(sh => ({
      ...sh,
      resolvedHatch: resolveHatchStyle(sh.color || '#3b82f6', sh.hatch)
    }));

    const resolvedIneqGroups = (spec.ineqGroups || []).map(grp => ({
      ...grp,
      color: grp.color || '#3b82f6',
      resolvedHatch: resolveHatchStyle(grp.color || '#3b82f6', grp.hatch)
    }));

    const ineqRenderLayers = [];
    if (resolvedIneqGroups.length > 0) {
      const layerMap = new Map();
      resolvedIneqGroups.forEach(grp => {
        const layerKey = `${String(grp.color).toLowerCase()}::${grp.resolvedHatch}`;
        if (!layerMap.has(layerKey)) {
          const layer = { color: grp.color, hatch: grp.resolvedHatch, groups: [] };
          layerMap.set(layerKey, layer);
          ineqRenderLayers.push(layer);
        }
        layerMap.get(layerKey).groups.push(grp);
      });
    }

    // 凡例の生成 (根号 \sqrt{...} や √ などの数式表記、斜線パターン見本にも対応)
    const legendItems = [];
    spec.curves.forEach(c => {
      if (c.label) {
        legendItems.push(`<span class="graph-legend-item"><span class="graph-legend-swatch" style="background:${this.escapeHtml(c.color)}"></span><span>${this.renderGraphLabelHtml(c.label)}</span></span>`);
      }
    });
    resolvedShades.forEach(sh => {
      const lbl = sh.label || `面積区間 [${Number(sh.from.toFixed(2))}, ${Number(sh.to.toFixed(2))}]`;
      const swatchCls = hatchToSwatchClass(sh.resolvedHatch);
      legendItems.push(`<span class="graph-legend-item"><span class="graph-legend-swatch swatch-shade ${swatchCls}" style="--swatch-color:${this.escapeHtml(sh.color)}"></span><span>${this.renderGraphLabelHtml(lbl)}</span></span>`);
    });
    if (resolvedIneqGroups.length > 0) {
      const legendRegionMap = new Map();
      resolvedIneqGroups.forEach(grp => {
        const key = `${String(grp.color).toLowerCase()}::${grp.resolvedHatch}::${grp.label || ''}`;
        let entry = legendRegionMap.get(key);
        if (!entry) {
          entry = { color: grp.color, hatch: grp.resolvedHatch, label: grp.label || '', hasStrict: false, hasInclusive: false };
          legendRegionMap.set(key, entry);
        }
        if (grp.items.some(it => it.strict) || (grp.hasMinFromClause && grp.minStrict) || (grp.hasMaxFromClause && grp.maxStrict)) {
          entry.hasStrict = true;
        }
        if (grp.items.some(it => !it.strict) || (grp.hasMinFromClause && !grp.minStrict) || (grp.hasMaxFromClause && !grp.maxStrict)) {
          entry.hasInclusive = true;
        }
      });
      legendRegionMap.forEach(entry => {
        let boundaryNote = '境界線を含む（実線）';
        if (entry.hasStrict && entry.hasInclusive) boundaryNote = '実線:境界を含む / 破線:含まない';
        else if (entry.hasStrict) boundaryNote = '境界線を含まない（破線）';
        const lbl = entry.label ? `${entry.label}（${boundaryNote}）` : `不等式の領域（${boundaryNote}）`;
        const swatchCls = hatchToSwatchClass(entry.hatch);
        legendItems.push(`<span class="graph-legend-item"><span class="graph-legend-swatch swatch-shade ${swatchCls}" style="--swatch-color:${this.escapeHtml(entry.color)}"></span><span>${this.renderGraphLabelHtml(lbl)}</span></span>`);
      });
    }
    spec.points.forEach(pt => {
      if (pt.rawLabel || pt.label) {
        legendItems.push(`<span class="graph-legend-item"><span class="graph-legend-swatch swatch-point" style="background:${this.escapeHtml(pt.color)}"></span><span>${this.renderGraphLabelHtml(pt.rawLabel || pt.label)}</span></span>`);
      }
    });
    legendEl.innerHTML = Array.from(new Set(legendItems)).join('');

    const draw = (forExport = false) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width || 560, 260);
      const h = Math.max(rect.height || 400, 200);
      const dpr = window.devicePixelRatio || 1;
      const view = getViewForSize(w, h);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const isDark = document.body.classList.contains('theme-dark');
      const bgCol = isDark ? '#131b2e' : '#ffffff';
      const gridCol = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(148, 163, 184, 0.24)';
      const subGridCol = isDark ? 'rgba(148, 163, 184, 0.06)' : 'rgba(148, 163, 184, 0.10)';
      const axisCol = isDark ? '#94a3b8' : '#475569';
      const textCol = isDark ? '#cbd5e1' : '#334155';

      // 背景クリア
      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, w, h);

      const xSpanView = view.xmax - view.xmin;
      const ySpanView = view.ymax - view.ymin;
      const pxPerUnitX = w / xSpanView;
      const pxPerUnitY = h / ySpanView;

      const toPxX = (x) => ((x - view.xmin) / xSpanView) * w;
      const toPxY = (y) => h - ((y - view.ymin) / ySpanView) * h;
      const toMathX = (px) => view.xmin + (px / w) * xSpanView;
      const toMathY = (py) => view.ymin + ((h - py) / h) * ySpanView;

      let xStep;
      let yStep;
      if (squareMode) {
        const unifiedStep = this.niceGridStepFromPx(pxPerUnitX, 56);
        xStep = unifiedStep;
        yStep = unifiedStep;
      } else {
        xStep = this.niceGridStepFromPx(pxPerUnitX, 56);
        yStep = this.niceGridStepFromPx(pxPerUnitY, 56);
      }

      canvas.dataset.squareMode = squareMode ? 'true' : 'false';
      canvas.dataset.cellWidthPx = (xStep * pxPerUnitX).toFixed(3);
      canvas.dataset.cellHeightPx = (yStep * pxPerUnitY).toFixed(3);
      canvas.dataset.regionCount = String(resolvedShades.length + ineqRenderLayers.length);
      canvas.dataset.ineqGroupCount = String(resolvedIneqGroups.length);
      canvas.dataset.regionHatches = [
        ...resolvedShades.map(sh => `${sh.color}:${sh.resolvedHatch}`),
        ...ineqRenderLayers.map(l => `${l.color}:${l.hatch}`)
      ].join(',');

      // 1. グリッド線 (1:1モード時は縦横ピクセル間隔が完全一致する正方形グリッド)
      if (spec.grid) {
        // サブグリッド
        ctx.strokeStyle = subGridCol;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const xSub = xStep / 2;
        const xSubStart = Math.ceil(view.xmin / xSub);
        const xSubEnd = Math.floor(view.xmax / xSub);
        if (xSubEnd - xSubStart <= 400) {
          for (let k = xSubStart; k <= xSubEnd; k++) {
            const px = toPxX(k * xSub);
            ctx.moveTo(px, 0);
            ctx.lineTo(px, h);
          }
        }
        const ySub = yStep / 2;
        const ySubStart = Math.ceil(view.ymin / ySub);
        const ySubEnd = Math.floor(view.ymax / ySub);
        if (ySubEnd - ySubStart <= 400) {
          for (let k = ySubStart; k <= ySubEnd; k++) {
            const py = toPxY(k * ySub);
            ctx.moveTo(0, py);
            ctx.lineTo(w, py);
          }
        }
        ctx.stroke();

        // メイングリッド
        ctx.strokeStyle = gridCol;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const xMainStart = Math.ceil(view.xmin / xStep);
        const xMainEnd = Math.floor(view.xmax / xStep);
        if (xMainEnd - xMainStart <= 250) {
          for (let k = xMainStart; k <= xMainEnd; k++) {
            const px = toPxX(k * xStep);
            ctx.moveTo(px, 0);
            ctx.lineTo(px, h);
          }
        }
        const yMainStart = Math.ceil(view.ymin / yStep);
        const yMainEnd = Math.floor(view.ymax / yStep);
        if (yMainEnd - yMainStart <= 250) {
          for (let k = yMainStart; k <= yMainEnd; k++) {
            const py = toPxY(k * yStep);
            ctx.moveTo(0, py);
            ctx.lineTo(w, py);
          }
        }
        ctx.stroke();
      }

      // 2. 面積・定積分塗りつぶし (半透明カラー + 教科書風の斜線ハッチング、複数領域は自動で角度を変化)
      resolvedShades.forEach(sh => {
        const x0 = Math.max(sh.from, view.xmin);
        const x1 = Math.min(sh.to, view.xmax);
        if (x0 >= x1) return;

        const steps = 220;
        const dx = (x1 - x0) / steps;
        const topPts = [];
        const botPts = [];

        for (let k = 0; k <= steps; k++) {
          const x = x0 + k * dx;
          const y1 = sh.fn1(x);
          const y2 = sh.fn2(x);
          if (Number.isFinite(y1) && Number.isFinite(y2)) {
            topPts.push({ px: toPxX(x), py: toPxY(y1) });
            botPts.push({ px: toPxX(x), py: toPxY(y2) });
          }
        }
        if (topPts.length < 2) return;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(topPts[0].px, topPts[0].py);
        for (let k = 1; k < topPts.length; k++) ctx.lineTo(topPts[k].px, topPts[k].py);
        for (let k = botPts.length - 1; k >= 0; k--) ctx.lineTo(botPts[k].px, botPts[k].py);
        ctx.closePath();

        ctx.fillStyle = sh.color;
        ctx.globalAlpha = isDark ? 0.22 : 0.18;
        ctx.fill();

        // 斜線ハッチング
        const passes = getHatchPasses(sh.resolvedHatch);
        if (passes.length > 0) {
          ctx.clip();
          ctx.strokeStyle = sh.color;
          ctx.globalAlpha = isDark ? 0.48 : 0.38;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          passes.forEach(({ slope, spacing }) => {
            const dMin = slope >= 0 ? -slope * h : 0;
            const dMax = slope >= 0 ? w : w - slope * h;
            const dStart = Math.floor(dMin / spacing) * spacing;
            for (let d = dStart; d <= dMax; d += spacing) {
              ctx.moveTo(d, 0);
              ctx.lineTo(d + slope * h, h);
            }
          });
          ctx.stroke();
        }
        ctx.restore();
      });

      // 2.5. 2変数不等式・連立不等式の領域塗りつぶし (半透明カラー + 角度自動切替ベクター斜線ハッチング)
      // 同一色・同一ハッチングの複数分岐や場合分け領域はシームレス統合し、別領域は交差斜線で重なりを明示
      if (ineqRenderLayers.length > 0) {
        ineqRenderLayers.forEach(layer => {
          const { color, hatch, groups: groupList } = layer;
          const inRegion = (px, py) => {
            const x = toMathX(px);
            const y = toMathY(py);
            for (let g = 0; g < groupList.length; g++) {
              const items = groupList[g].items;
              let allMatch = true;
              for (let k = 0; k < items.length; k++) {
                if (!items[k].checkFn(x, y)) {
                  allMatch = false;
                  break;
                }
              }
              if (allMatch) return true;
            }
            return false;
          };

          // (a) 半透明スキャンライン塗りつぶし
          ctx.save();
          ctx.fillStyle = color;
          ctx.globalAlpha = isDark ? 0.22 : 0.17;
          const stepPx = 2;
          for (let py = 0; py < h; py += stepPx) {
            let runStart = -1;
            for (let px = 0; px <= w; px += stepPx) {
              const inside = px < w && inRegion(px + 0.5, py + 0.5);
              if (inside && runStart < 0) {
                runStart = px;
              } else if (!inside && runStart >= 0) {
                ctx.fillRect(runStart, py, px - runStart, stepPx);
                runStart = -1;
              }
            }
          }

          // (b) 教科書風のベクター斜線ハッチング (/, \, steep/, steep\, cross, none 対応)
          const passes = getHatchPasses(hatch);
          if (passes.length > 0) {
            ctx.strokeStyle = color;
            ctx.globalAlpha = isDark ? 0.52 : 0.42;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            const diagStep = 2;
            passes.forEach(({ slope, spacing }) => {
              const dMin = slope >= 0 ? -slope * h : 0;
              const dMax = slope >= 0 ? w : w - slope * h;
              const dStart = Math.floor(dMin / spacing) * spacing;
              for (let d = dStart; d <= dMax; d += spacing) {
                const tStart = slope < 0
                  ? Math.max(0, (w - d) / slope)
                  : Math.max(0, -d / slope);
                const tEnd = slope < 0
                  ? Math.min(h, -d / slope)
                  : Math.min(h, (w - d) / slope);
                let drawingSeg = false;
                for (let t = tStart; t <= tEnd; t += diagStep) {
                  const px = d + slope * t;
                  const py = t;
                  if (inRegion(px, py)) {
                    if (!drawingSeg) {
                      ctx.moveTo(px, py);
                      drawingSeg = true;
                    } else {
                      ctx.lineTo(px, py);
                    }
                  } else if (drawingSeg) {
                    drawingSeg = false;
                  }
                }
              }
            });
            ctx.stroke();
          }
          ctx.restore();
        });
      }

      // 3. 座標軸 (x軸・y軸・矢印・目盛り・原点O)
      const axisX0 = Math.min(Math.max(toPxX(0), 24), w - 24);
      const axisY0 = Math.min(Math.max(toPxY(0), 20), h - 24);

      ctx.strokeStyle = axisCol;
      ctx.fillStyle = axisCol;
      ctx.lineWidth = 1.6;

      // x軸
      ctx.beginPath();
      ctx.moveTo(0, axisY0);
      ctx.lineTo(w - 2, axisY0);
      ctx.stroke();
      // x軸矢印
      ctx.beginPath();
      ctx.moveTo(w - 1, axisY0);
      ctx.lineTo(w - 9, axisY0 - 4);
      ctx.lineTo(w - 9, axisY0 + 4);
      ctx.closePath();
      ctx.fill();

      // y軸
      ctx.beginPath();
      ctx.moveTo(axisX0, h);
      ctx.lineTo(axisX0, 2);
      ctx.stroke();
      // y軸矢印
      ctx.beginPath();
      ctx.moveTo(axisX0, 1);
      ctx.lineTo(axisX0 - 4, 9);
      ctx.lineTo(axisX0 + 4, 9);
      ctx.closePath();
      ctx.fill();

      // 目盛り数値と軸ラベル
      ctx.fillStyle = textCol;
      ctx.font = '11px "JetBrains Mono", "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const xTickStart = Math.ceil(view.xmin / xStep);
      const xTickEnd = Math.floor(view.xmax / xStep);
      if (xTickEnd - xTickStart <= 250) {
        for (let k = xTickStart; k <= xTickEnd; k++) {
          const gx = k * xStep;
          if (Math.abs(gx) < xStep * 1e-4) continue;
          const px = toPxX(gx);
          if (px < 18 || px > w - 22) continue;
          ctx.fillText(this.formatTickNumber(gx, xStep), px, Math.min(axisY0 + 5, h - 16));
        }
      }

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const yTickStart = Math.ceil(view.ymin / yStep);
      const yTickEnd = Math.floor(view.ymax / yStep);
      if (yTickEnd - yTickStart <= 250) {
        for (let k = yTickStart; k <= yTickEnd; k++) {
          const gy = k * yStep;
          if (Math.abs(gy) < yStep * 1e-4) continue;
          const py = toPxY(gy);
          if (py < 16 || py > h - 16) continue;
          ctx.fillText(this.formatTickNumber(gy, yStep), Math.max(axisX0 - 6, 26), py);
        }
      }

      // 原点 O と x軸, y軸 (または a軸, b軸等のカスタム軸) ラベル
      ctx.font = 'italic 600 13px "Inter", "Noto Sans JP", serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      if (toPxX(0) >= 12 && toPxX(0) <= w - 12 && toPxY(0) >= 12 && toPxY(0) <= h - 12) {
        ctx.fillText(originName, axisX0 - 5, axisY0 + 4);
      }
      ctx.fillText(xAxisName, w - 6, axisY0 - 18);
      ctx.textAlign = 'left';
      ctx.fillText(yAxisName, axisX0 + 8, 6);

      // 4. 曲線・関数のプロット
      const samples = Math.min(Math.max(Math.round(w * 1.5), 600), 1200);
      const ySpan = view.ymax - view.ymin;

      spec.curves.forEach(curve => {
        ctx.save();
        ctx.strokeStyle = curve.color;
        ctx.lineWidth = 2.4;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        if (curve.dashed) ctx.setLineDash([7, 5]);
        else if (curve.dotted) ctx.setLineDash([2.5, 4]);

        ctx.beginPath();
        let drawing = false;
        let prevY = null;

        if (curve.type === 'y') {
          const cMin = curve.subDomain ? Math.max(view.xmin, curve.subDomain[0]) : view.xmin;
          const cMax = curve.subDomain ? Math.min(view.xmax, curve.subDomain[1]) : view.xmax;
          if (cMin < cMax) {
            let prevSampleX = null;
            let prevSampleFinite = false;
            for (let k = 0; k <= samples; k++) {
              const x = cMin + (k / samples) * (cMax - cMin);
              const y = curve.fn(x);
              const isValid = Number.isFinite(y) && y >= view.ymin - ySpan * 4 && y <= view.ymax + ySpan * 4;
              if (!isValid) {
                // 根号関数 (例: √(4-x^2)) の定義域右端で途切れないよう二分探索で境界端点を補間
                if (drawing && prevSampleX !== null && prevSampleFinite && !Number.isFinite(y)) {
                  let lo = prevSampleX, hi = x, edgeX = prevSampleX, edgeY = prevY;
                  for (let b = 0; b < 16; b++) {
                    const mid = 0.5 * (lo + hi);
                    const my = curve.fn(mid);
                    if (Number.isFinite(my)) { lo = mid; edgeX = mid; edgeY = my; }
                    else { hi = mid; }
                  }
                  if (prevY !== null && Math.abs(edgeY - prevY) <= ySpan * 1.6) {
                    ctx.lineTo(toPxX(edgeX), toPxY(edgeY));
                  }
                }
                drawing = false;
                prevY = null;
                prevSampleX = x;
                prevSampleFinite = false;
                continue;
              }
              // 根号関数 (例: √x, √(x-1)) の定義域左端で原点や端点から隙間なく始まるよう二分探索で補間
              if (!drawing && prevSampleX !== null && !prevSampleFinite) {
                let lo = prevSampleX, hi = x, edgeX = x, edgeY = y;
                for (let b = 0; b < 16; b++) {
                  const mid = 0.5 * (lo + hi);
                  const my = curve.fn(mid);
                  if (Number.isFinite(my)) { hi = mid; edgeX = mid; edgeY = my; }
                  else { lo = mid; }
                }
                ctx.moveTo(toPxX(edgeX), toPxY(edgeY));
                drawing = true;
                prevY = edgeY;
              }
              // 漸近線（不連続ジャンプ）の検出
              if (prevY !== null && Math.abs(y - prevY) > ySpan * 1.6) {
                drawing = false;
              }
              const px = toPxX(x);
              const py = toPxY(y);
              if (!drawing) {
                ctx.moveTo(px, py);
                drawing = true;
              } else {
                ctx.lineTo(px, py);
              }
              prevY = y;
              prevSampleX = x;
              prevSampleFinite = true;
            }
          }
        } else if (curve.type === 'x') {
          const cYMin = curve.subRange ? Math.max(view.ymin, curve.subRange[0]) : view.ymin;
          const cYMax = curve.subRange ? Math.min(view.ymax, curve.subRange[1]) : view.ymax;
          if (cYMin < cYMax) {
            let prevSampleY = null;
            let prevSampleFinite = false;
            for (let k = 0; k <= samples; k++) {
              const y = cYMin + (k / samples) * (cYMax - cYMin);
              const x = curve.fn(y);
              if (!Number.isFinite(x)) {
                if (drawing && prevSampleY !== null && prevSampleFinite) {
                  let lo = prevSampleY, hi = y, edgeY = prevSampleY, edgeX = curve.fn(prevSampleY);
                  for (let b = 0; b < 16; b++) {
                    const mid = 0.5 * (lo + hi);
                    const mx = curve.fn(mid);
                    if (Number.isFinite(mx)) { lo = mid; edgeY = mid; edgeX = mx; }
                    else { hi = mid; }
                  }
                  ctx.lineTo(toPxX(edgeX), toPxY(edgeY));
                }
                drawing = false;
                prevSampleY = y;
                prevSampleFinite = false;
                continue;
              }
              if (!drawing && prevSampleY !== null && !prevSampleFinite) {
                let lo = prevSampleY, hi = y, edgeY = y, edgeX = x;
                for (let b = 0; b < 16; b++) {
                  const mid = 0.5 * (lo + hi);
                  const mx = curve.fn(mid);
                  if (Number.isFinite(mx)) { hi = mid; edgeY = mid; edgeX = mx; }
                  else { lo = mid; }
                }
                ctx.moveTo(toPxX(edgeX), toPxY(edgeY));
                drawing = true;
              }
              const px = toPxX(x);
              const py = toPxY(y);
              if (!drawing) { ctx.moveTo(px, py); drawing = true; }
              else { ctx.lineTo(px, py); }
              prevSampleY = y;
              prevSampleFinite = true;
            }
          }
        } else if (curve.type === 'param') {
          for (let k = 0; k <= samples; k++) {
            const t = curve.tMin + (k / samples) * (curve.tMax - curve.tMin);
            const x = curve.fx(t);
            const y = curve.fy(t);
            if (!Number.isFinite(x) || !Number.isFinite(y)) { drawing = false; continue; }
            const px = toPxX(x);
            const py = toPxY(y);
            if (!drawing) { ctx.moveTo(px, py); drawing = true; }
            else { ctx.lineTo(px, py); }
          }
        } else if (curve.type === 'implicit') {
          const polylines = this.traceImplicitContourPolylines(curve.fn2d, view, w, h);
          polylines.forEach(chain => {
            if (chain.length < 2) return;
            ctx.moveTo(chain[0].x, chain[0].y);
            for (let k = 1; k < chain.length; k++) {
              ctx.lineTo(chain[k].x, chain[k].y);
            }
          });
        }
        ctx.stroke();
        ctx.restore();
      });

      // 5. 特徴点 (極大・極小・交点・座標ガイド点線)
      spec.points.forEach((pt, ptIdx) => {
        const px = toPxX(pt.x);
        const py = toPxY(pt.y);
        const badgeEl = pointBadgeEls[ptIdx];
        if (px < -20 || px > w + 20 || py < -20 || py > h + 20) {
          if (badgeEl) badgeEl.style.display = 'none';
          return;
        }

        // 座標軸への点線ガイド
        if (pt.guide) {
          ctx.save();
          ctx.strokeStyle = pt.color;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          if (Math.abs(pt.y) > 1e-6) {
            ctx.moveTo(px, py);
            ctx.lineTo(px, toPxY(0));
          }
          if (Math.abs(pt.x) > 1e-6) {
            ctx.moveTo(px, py);
            ctx.lineTo(toPxX(0), py);
          }
          ctx.stroke();
          ctx.restore();
        }

        // 点マーカー
        ctx.save();
        ctx.fillStyle = bgCol;
        ctx.beginPath();
        ctx.arc(px, py, 6, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, 2 * Math.PI);
        ctx.fill();

        // HTML KaTeX バッジの位置更新
        if (badgeEl) {
          badgeEl.style.display = 'block';
          const clampedX = Math.min(Math.max(px, 28), w - 28);
          badgeEl.style.left = `${clampedX}px`;
          if (py < 42) {
            badgeEl.style.top = `${py + 10}px`;
            badgeEl.style.transform = 'translate(-50%, 0%)';
          } else {
            badgeEl.style.top = `${py - 9}px`;
            badgeEl.style.transform = 'translate(-50%, -100%)';
          }
        }

        // PNG保存時用の Canvas フォールバックラベル描画
        if (forExport && pt.label) {
          ctx.font = '600 11.5px "Noto Sans JP", "Inter", sans-serif';
          const textW = ctx.measureText(pt.label).width;
          const offsetY = py < 36 ? 15 : -13;
          const boxX = Math.min(Math.max(px - textW / 2 - 5, 4), w - textW - 14);
          const boxY = py + offsetY - 9;

          ctx.fillStyle = isDark ? 'rgba(19, 27, 46, 0.88)' : 'rgba(255, 255, 255, 0.90)';
          ctx.strokeStyle = pt.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, textW + 10, 18, 4);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = textCol;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(pt.label, boxX + 5, boxY + 9);
        }
        ctx.restore();
      });

      // 6. マウスホバー時のクロスヘア＆曲線上のスナップ点表示
      if (hoverState) {
        const hx = toMathX(hoverState.px);
        const hy = toMathY(hoverState.py);

        ctx.save();
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.35)' : 'rgba(100, 116, 139, 0.35)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(hoverState.px, 0);
        ctx.lineTo(hoverState.px, h);
        ctx.moveTo(0, hoverState.py);
        ctx.lineTo(w, hoverState.py);
        ctx.stroke();

        // 最も近い y = f(x) 曲線上の点をハイライト
        let bestCurve = null;
        let bestY = null;
        let bestDist = 28;
        spec.curves.forEach(c => {
          if (c.type === 'y') {
            if (c.subDomain && (hx < c.subDomain[0] || hx > c.subDomain[1])) return;
            const cy = c.fn(hx);
            if (Number.isFinite(cy)) {
              const cpy = toPxY(cy);
              const dist = Math.abs(cpy - hoverState.py);
              if (dist < bestDist) {
                bestDist = dist;
                bestCurve = c;
                bestY = cy;
              }
            }
          }
        });

        if (bestCurve && bestY !== null) {
          const snapPy = toPxY(bestY);
          ctx.fillStyle = bestCurve.color;
          ctx.beginPath();
          ctx.arc(hoverState.px, snapPy, 5, 0, 2 * Math.PI);
          ctx.fill();
          coordsBadge.textContent = `(${xAxisName}, ${yAxisName}) = (${hx.toFixed(2)}, ${bestY.toFixed(2)})`;
        } else {
          coordsBadge.textContent = `(${xAxisName}, ${yAxisName}) = (${hx.toFixed(2)}, ${hy.toFixed(2)})`;
        }
        ctx.restore();
      }

      ctx.restore();
    };

    widgetEl._redrawGraph = draw;

    // ドラッグ移動 (Pan) & ホバー座標追跡
    let isDragging = false;
    let dragStart = { x: 0, y: 0, cx: 0, cy: 0, xSpan: 10, ySpan: 10 };

    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const curW = Math.max(rect.width || 560, 260);
      const curH = Math.max(rect.height || 400, 200);
      const curView = getViewForSize(curW, curH);
      isDragging = true;
      canvas.setPointerCapture(e.pointerId);
      dragStart = {
        x: e.clientX,
        y: e.clientY,
        cx: camera.cx,
        cy: camera.cy,
        xSpan: curView.xmax - curView.xmin,
        ySpan: curView.ymax - curView.ymin
      };
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;

      if (isDragging && rect.width > 0 && rect.height > 0) {
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;
        camera.cx = dragStart.cx - (dx / rect.width) * dragStart.xSpan;
        camera.cy = dragStart.cy + (dy / rect.height) * dragStart.ySpan;
      }
      hoverState = { px, py };
      draw();
    });

    const endDrag = () => { isDragging = false; };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', () => {
      isDragging = false;
      hoverState = null;
      coordsBadge.textContent = emptyCoordsText;
      draw();
    });

    // ホイールでのズーム
    const zoomBy = (factor) => {
      const nextZoom = camera.zoom * factor;
      const nextXHalf = (camera.reqXSpan * nextZoom) / 2;
      const nextYHalf = (camera.reqYSpan * nextZoom) / 2;
      if (Math.min(nextXHalf, nextYHalf) > 1e-4 && Math.max(nextXHalf, nextYHalf) < 1e5) {
        camera.zoom = nextZoom;
        draw();
      }
    };

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoomBy(e.deltaY > 0 ? 1.15 : 0.87);
    }, { passive: false });

    // ツールバーボタン操作
    widgetEl.querySelectorAll('.graph-ctrl-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-act');
        if (act === 'toggle-aspect') {
          squareMode = !squareMode;
          aspectBtn?.classList.toggle('active', squareMode);
          draw();
        } else if (act === 'zoom-in') zoomBy(0.8);
        else if (act === 'zoom-out') zoomBy(1.25);
        else if (act === 'reset') {
          Object.assign(camera, initCamera);
          squareMode = spec.aspect !== 'free';
          aspectBtn?.classList.toggle('active', squareMode);
          draw();
        } else if (act === 'download') {
          draw(true);
          const link = document.createElement('a');
          link.download = `${(spec.title || 'math-graph').replace(/\s+/g, '_')}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          draw(false);
        }
      });
    });

    // アコーディオン展開時やウィンドウリサイズ時に自動で鮮明に再描画
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => draw());
      ro.observe(widgetEl);
    }
    requestAnimationFrame(() => draw());
  }

  bindEditorPreview(textareaId, previewId) {
    const textarea = document.getElementById(textareaId);
    const preview = document.getElementById(previewId);
    if (!textarea || !preview) return;

    const update = () => {
      this.renderMarkdownAndKaTeX(textarea.value, preview);
    };

    textarea.addEventListener('focus', () => {
      this.lastActiveTextarea = textarea;
    });

    textarea.addEventListener('input', () => {
      clearTimeout(this.debounceTimers[textareaId]);
      this.debounceTimers[textareaId] = setTimeout(update, 150);
    });

    // クリップボードからの画像直接貼り付け (Ctrl + V)
    textarea.addEventListener('paste', async (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const imageFiles = [];
      for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) imageFiles.push(file);
        }
      }
      if (imageFiles.length > 0) {
        e.preventDefault();
        await this.handleImageFilesInsert(imageFiles, textarea);
      }
    });

    // 画像ファイルのドラッグ＆ドロップ挿入
    textarea.addEventListener('dragover', (e) => {
      if (e.dataTransfer?.types?.includes('Files')) {
        e.preventDefault();
        textarea.classList.add('drag-over');
      }
    });
    textarea.addEventListener('dragleave', () => {
      textarea.classList.remove('drag-over');
    });
    textarea.addEventListener('drop', async (e) => {
      textarea.classList.remove('drag-over');
      const files = Array.from(e.dataTransfer?.files || []).filter(f => f.type && f.type.startsWith('image/'));
      if (files.length > 0) {
        e.preventDefault();
        await this.handleImageFilesInsert(files, textarea);
      }
    });
  }

  insertMathSnippet(snippet) {
    // 現在アクティブな（あるいは直前にフォーカスしていた）textareaに挿入
    let target = document.activeElement;
    if (!target || target.tagName !== 'TEXTAREA') {
      target = this.lastActiveTextarea || document.getElementById('form-problem');
    }
    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;
    const val = target.value;

    // カーソルが ```graph ... ``` ブロック内部にある場合、$\sqrt{x}$ 等の外側の $ を自動除去して挿入
    let toInsert = snippet;
    const beforeCursor = val.substring(0, start);
    const lastFenceOpen = beforeCursor.lastIndexOf('```');
    if (lastFenceOpen !== -1) {
      const sinceFence = beforeCursor.slice(lastFenceOpen);
      if (/^```(?:graph3d|plot3d|space3d|space|graph|plot)\b/i.test(sinceFence) && /^\$[^$\n]+\$$/.test(toInsert)) {
        toInsert = toInsert.slice(1, -1);
      }
    }

    target.value = val.substring(0, start) + toInsert + val.substring(end);
    target.selectionStart = target.selectionEnd = start + toInsert.length;
    target.focus();
    target.dispatchEvent(new Event('input'));
  }

  // --------------------------------------------------------
  // 閲覧モードの描画 (問題一覧、カテゴリ、統計)
  // --------------------------------------------------------
  render() {
    this.updateCategoryFilter();
    this.renderTagCloud();
    this.renderQuestionList();
    this.updateStats();
  }

  updateCategoryFilter() {
    const select = document.getElementById('filter-category');
    const currentVal = select.value;
    const categories = Array.from(new Set(this.questions.map(q => q.category).filter(Boolean))).sort();

    select.innerHTML = '<option value="all">すべてのカテゴリ</option>';
    categories.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      select.appendChild(opt);
    });

    if (categories.includes(currentVal)) {
      select.value = currentVal;
    }
  }

  renderTagCloud() {
    const cloudEl = document.getElementById('tag-cloud');
    const container = document.getElementById('tag-cloud-container');
    const allTags = new Set();
    this.questions.forEach(q => {
      (q.tags || []).forEach(t => allTags.add(t.trim()));
    });

    const tagsArray = Array.from(allTags).filter(Boolean).sort();
    if (tagsArray.length === 0) {
      container.style.display = 'none';
      return;
    }

    container.style.display = 'flex';
    cloudEl.innerHTML = '';

    tagsArray.forEach(tag => {
      const pill = document.createElement('span');
      pill.className = `tag-pill ${this.activeTag === tag ? 'active' : ''}`;
      pill.textContent = `#${tag}`;
      pill.addEventListener('click', () => {
        this.activeTag = (this.activeTag === tag) ? null : tag;
        this.renderTagCloud();
        this.renderQuestionList();
      });
      cloudEl.appendChild(pill);
    });
  }

  getFilteredQuestions() {
    const searchVal = document.getElementById('global-search').value.toLowerCase().trim();
    const catVal = document.getElementById('filter-category').value;
    const diffVal = document.getElementById('filter-difficulty').value;
    const statusVal = document.getElementById('filter-status').value;
    const sortVal = document.getElementById('sort-order').value;

    return this.questions.filter(q => {
      // 検索フィルタ
      if (searchVal) {
        const titleMatch = (q.title || '').toLowerCase().includes(searchVal);
        const probMatch = (q.problem || '').toLowerCase().includes(searchVal);
        const solMatch = (q.solution || '').toLowerCase().includes(searchVal);
        const tagMatch = (q.tags || []).some(t => t.toLowerCase().includes(searchVal));
        if (!titleMatch && !probMatch && !solMatch && !tagMatch) return false;
      }

      // カテゴリ
      if (catVal !== 'all' && q.category !== catVal) return false;

      // 難易度
      if (diffVal !== 'all' && String(q.difficulty) !== diffVal) return false;

      // タグ
      if (this.activeTag && !(q.tags || []).includes(this.activeTag)) return false;

      // ステータス
      const currentStatus = this.statusMap[q.id] || 'unlearned';
      if (statusVal === 'unlearned' && currentStatus !== 'unlearned') return false;
      if (statusVal === 'review' && currentStatus !== 'review') return false;
      if (statusVal === 'mastered' && currentStatus !== 'mastered') return false;

      return true;
    }).sort((a, b) => {
      if (sortVal === 'newest') return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      if (sortVal === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      if (sortVal === 'diff-desc') return (b.difficulty || 1) - (a.difficulty || 1);
      if (sortVal === 'diff-asc') return (a.difficulty || 1) - (b.difficulty || 1);
      return 0;
    });
  }

  renderQuestionList() {
    const container = document.getElementById('questions-list');
    const emptyState = document.getElementById('empty-state');
    const countEl = document.getElementById('result-count');
    const filtered = this.getFilteredQuestions();

    countEl.textContent = `${filtered.length} 問を表示中`;

    if (filtered.length === 0) {
      container.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = '';

    filtered.forEach(q => {
      const card = this.createIndexCard(q);
      container.appendChild(card);
    });

    this.refreshIcons();
  }

  // 一覧ページ用のコンパクトカード作成
  createIndexCard(q) {
    const card = document.createElement('div');
    card.className = 'index-card';

    const stars = '★'.repeat(q.difficulty || 1) + '☆'.repeat(5 - (q.difficulty || 1));
    const currentStatus = this.statusMap[q.id] || 'unlearned';
    const statusLabels = {
      mastered: '〇 マスター',
      review: '△ 要復習',
      unlearned: '未着手'
    };

    card.innerHTML = `
      <div>
        <div class="index-card-top">
          <div class="index-card-meta">
            <span class="category-badge">${this.escapeHtml(q.category || '一般')}</span>
            <span class="difficulty-stars" title="難易度: ${q.difficulty}">${stars}</span>
          </div>
          <span class="status-pill ${currentStatus}">${statusLabels[currentStatus]}</span>
        </div>
        <h3 class="index-card-title">${this.escapeHtml(q.title)}</h3>
      </div>

      <div class="index-card-preview math-render-target"></div>

      <div class="index-card-footer">
        <div class="index-card-tags">
          ${(q.tags || []).slice(0, 4).map(t => `<span class="index-tag">#${this.escapeHtml(t)}</span>`).join('')}
        </div>
        <span class="index-open-link">
          問題を解く <i data-lucide="arrow-right"></i>
        </span>
      </div>
    `;

    const previewEl = card.querySelector('.index-card-preview');
    this.renderMarkdownAndKaTeX(q.problem, previewEl);

    card.addEventListener('click', () => {
      this.navigateTo('detail', q.id);
    });

    return card;
  }

  // 単問閲覧ページを開く
  openQuestionDetail(id, updateHash = true) {
    const q = this.questions.find(item => item.id === id);
    if (!q) {
      this.showToast('指定された問題が見つかりませんでした');
      this.navigateTo('view');
      return;
    }

    this.currentQuestionId = id;
    if (updateHash) {
      this.navigateTo('detail', id);
      return;
    }

    this.setMode('detail', false);

    // 単問カードを描画
    const container = document.getElementById('detail-question-container');
    container.innerHTML = '';
    const detailCard = this.createQuestionCard(q, true);
    container.appendChild(detailCard);

    // 現在のフィルターリスト（または全問題リスト）内での前後関係を計算
    let list = this.getFilteredQuestions();
    let idx = list.findIndex(item => item.id === id);
    if (idx === -1) {
      list = this.questions;
      idx = list.findIndex(item => item.id === id);
    }

    // 位置インジケーター
    const posBadge = document.getElementById('detail-position-indicator');
    if (posBadge) {
      posBadge.textContent = `${idx + 1} / ${list.length} 問目`;
    }

    // 前後の問題ボタンの設定
    const prevBtn = document.getElementById('btn-prev-question');
    const nextBtn = document.getElementById('btn-next-question');
    const prevTitle = document.getElementById('prev-q-title');
    const nextTitle = document.getElementById('next-q-title');

    if (prevBtn && prevTitle) {
      if (idx > 0) {
        const prevQ = list[idx - 1];
        prevBtn.disabled = false;
        prevTitle.textContent = prevQ.title;
        prevBtn.onclick = () => this.navigateTo('detail', prevQ.id);
      } else {
        prevBtn.disabled = true;
        prevTitle.textContent = '（最初の問題です）';
        prevBtn.onclick = null;
      }
    }

    if (nextBtn && nextTitle) {
      if (idx >= 0 && idx < list.length - 1) {
        const nextQ = list[idx + 1];
        nextBtn.disabled = false;
        nextTitle.textContent = nextQ.title;
        nextBtn.onclick = () => this.navigateTo('detail', nextQ.id);
      } else {
        nextBtn.disabled = true;
        nextTitle.textContent = '（最後の問題です）';
        nextBtn.onclick = null;
      }
    }

    this.refreshIcons();
  }

  openRandomQuestionPage() {
    if (this.questions.length === 0) {
      this.showToast('問題が登録されていません');
      return;
    }
    let pool = this.questions;
    if (this.questions.length > 1 && this.currentQuestionId) {
      pool = this.questions.filter(q => q.id !== this.currentQuestionId);
    }
    const randomQ = pool[Math.floor(Math.random() * pool.length)];
    this.navigateTo('detail', randomQ.id);
  }

  createQuestionCard(q, isModal = false) {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `card-${q.id}`;

    const stars = '★'.repeat(q.difficulty || 1) + '☆'.repeat(5 - (q.difficulty || 1));
    const currentStatus = this.statusMap[q.id] || 'unlearned';

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-group">
          <div class="card-badges">
            <span class="category-badge">${this.escapeHtml(q.category || '一般')}</span>
            <span class="difficulty-stars" title="難易度: ${q.difficulty}">${stars}</span>
            ${(q.tags || []).map(t => `<span class="tag-pill">#${this.escapeHtml(t)}</span>`).join('')}
          </div>
          <h2 class="card-title">${this.escapeHtml(q.title)}</h2>
        </div>
        ${!isModal ? `
        <div class="card-meta-actions">
          <button class="btn btn-sm btn-subtle btn-card-edit" title="この問題を編集">
            <i data-lucide="edit-2"></i> 編集
          </button>
        </div>` : ''}
      </div>

      <div class="card-body">
        <div class="problem-box">
          <div class="problem-label"><i data-lucide="help-circle"></i> 問題</div>
          <div class="problem-content math-render-target"></div>
        </div>

        ${q.hint ? `
        <div class="hint-accordion">
          <div class="hint-header">
            <span><i data-lucide="lightbulb"></i> ヒント・着眼点を表示</span>
            <i data-lucide="chevron-down" class="hint-arrow"></i>
          </div>
          <div class="hint-content math-render-target"></div>
        </div>` : ''}
      </div>

      <div class="card-actions-bar">
        <button class="btn-toggle-solution">
          <i data-lucide="eye" class="sol-icon"></i>
          <span class="sol-btn-text">模範解答を見る</span>
        </button>
      </div>

      <div class="solution-container">
        <div class="solution-body">
          <div class="solution-main math-render-target"></div>
          ${q.alternative ? `
          <div class="alternative-box">
            <div class="alternative-content math-render-target"></div>
          </div>` : ''}
        </div>
      </div>

      <div class="card-footer">
        <div class="status-buttons">
          <span class="status-label">理解度:</span>
          <button class="btn-status ${currentStatus === 'mastered' ? 'active' : ''}" data-status="mastered">
            〇 マスター
          </button>
          <button class="btn-status ${currentStatus === 'review' ? 'active' : ''}" data-status="review">
            △ 要復習
          </button>
          <button class="btn-status ${currentStatus === 'unlearned' ? 'active' : ''}" data-status="unlearned">
            未着手
          </button>
        </div>
      </div>
    `;

    // 数式・Markdownを適用
    const probEl = card.querySelector('.problem-content');
    this.renderMarkdownAndKaTeX(q.problem, probEl);

    if (q.hint) {
      const hintEl = card.querySelector('.hint-content');
      this.renderMarkdownAndKaTeX(q.hint, hintEl);

      const hintHeader = card.querySelector('.hint-header');
      const hintAccordion = card.querySelector('.hint-accordion');
      hintHeader.addEventListener('click', () => {
        hintAccordion.classList.toggle('open');
      });
    }

    const solEl = card.querySelector('.solution-main');
    this.renderMarkdownAndKaTeX(q.solution, solEl);

    if (q.alternative) {
      const altEl = card.querySelector('.alternative-content');
      this.renderMarkdownAndKaTeX(q.alternative, altEl);
    }

    // 解答開閉トグル
    const solBtn = card.querySelector('.btn-toggle-solution');
    const solContainer = card.querySelector('.solution-container');
    const solText = card.querySelector('.sol-btn-text');
    solBtn.addEventListener('click', () => {
      const isOpen = solContainer.classList.toggle('open');
      solBtn.classList.toggle('open', isOpen);
      solText.textContent = isOpen ? '解答を隠す' : '模範解答を見る';
      const icon = solBtn.querySelector('.sol-icon');
      if (icon) icon.setAttribute('data-lucide', isOpen ? 'eye-off' : 'eye');
      this.refreshIcons();
    });

    // 理解度ボタントグル
    card.querySelectorAll('.btn-status').forEach(btn => {
      btn.addEventListener('click', () => {
        const status = btn.getAttribute('data-status');
        this.statusMap[q.id] = status;
        this.saveStatus();
        card.querySelectorAll('.btn-status').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.updateStats();
        this.showToast(`「${q.title}」のステータスを更新しました`);
      });
    });

    // 編集ボタン
    const editBtn = card.querySelector('.btn-card-edit');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        this.editQuestion(q.id);
      });
    }

    return card;
  }

  toggleAllSolutions(open) {
    document.querySelectorAll('.question-card').forEach(card => {
      const solContainer = card.querySelector('.solution-container');
      const solBtn = card.querySelector('.btn-toggle-solution');
      const solText = card.querySelector('.sol-btn-text');
      if (solContainer && solBtn) {
        solContainer.classList.toggle('open', open);
        solBtn.classList.toggle('open', open);
        if (solText) solText.textContent = open ? '解答を隠す' : '模範解答を見る';
        const icon = solBtn.querySelector('.sol-icon');
        if (icon) icon.setAttribute('data-lucide', open ? 'eye-off' : 'eye');
      }
    });
    this.refreshIcons();
  }

  updateStats() {
    const total = this.questions.length;
    let mastered = 0;
    let review = 0;
    let unlearned = 0;

    this.questions.forEach(q => {
      const st = this.statusMap[q.id] || 'unlearned';
      if (st === 'mastered') mastered++;
      else if (st === 'review') review++;
      else unlearned++;
    });

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-mastered').textContent = mastered;
    document.getElementById('stat-review').textContent = review;
    document.getElementById('stat-unlearned').textContent = unlearned;
  }

  // --------------------------------------------------------
  // ランダム出題モーダル
  // --------------------------------------------------------
  showRandomQuestion() {
    if (this.questions.length === 0) {
      this.showToast('問題が登録されていません');
      return;
    }

    const randomIndex = Math.floor(Math.random() * this.questions.length);
    const q = this.questions[randomIndex];

    const modalContent = document.getElementById('random-modal-content');
    modalContent.innerHTML = '';
    const card = this.createQuestionCard(q, true);
    modalContent.appendChild(card);

    document.getElementById('random-modal').classList.add('active');
    this.refreshIcons();
  }

  closeRandomModal() {
    document.getElementById('random-modal').classList.remove('active');
  }

  // --------------------------------------------------------
  // 管理モード: 問題作成 & 編集
  // --------------------------------------------------------
  editQuestion(id) {
    const q = this.questions.find(item => item.id === id);
    if (!q) return;

    this.editingId = id;
    this.activeImages = { ...(q.images || {}) };
    document.getElementById('form-id').value = q.id;
    document.getElementById('form-title').value = q.title || '';
    document.getElementById('form-category').value = q.category || '';
    document.getElementById('form-difficulty').value = q.difficulty || 3;
    document.getElementById('form-tags').value = (q.tags || []).join(', ');
    document.getElementById('form-problem').value = q.problem || '';
    document.getElementById('form-hint').value = q.hint || '';
    document.getElementById('form-solution').value = q.solution || '';
    document.getElementById('form-alternative').value = q.alternative || '';

    document.getElementById('form-tab-title').textContent = '問題を編集';
    document.getElementById('save-btn-text').textContent = '変更を保存';

    // プレビューを即座に更新
    ['problem', 'hint', 'solution', 'alternative'].forEach(field => {
      const textarea = document.getElementById(`form-${field}`);
      const preview = document.getElementById(`preview-${field}`);
      this.renderMarkdownAndKaTeX(textarea.value, preview);
    });

    this.setMode('admin');
    this.setAdminTab('editor');
  }

  resetForm() {
    this.editingId = null;
    this.activeImages = {};
    document.getElementById('question-form').reset();
    document.getElementById('form-id').value = '';
    document.getElementById('form-difficulty').value = 3;
    document.getElementById('form-tab-title').textContent = '新しい問題を作成';
    document.getElementById('save-btn-text').textContent = '保存して一覧に反映';

    ['problem', 'hint', 'solution', 'alternative'].forEach(field => {
      const preview = document.getElementById(`preview-${field}`);
      preview.innerHTML = '';
    });
  }

  handleFormSubmit() {
    const title = document.getElementById('form-title').value.trim();
    const category = document.getElementById('form-category').value.trim() || '一般';
    const difficulty = parseInt(document.getElementById('form-difficulty').value, 10) || 3;
    const tags = document.getElementById('form-tags').value
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);
    const problem = document.getElementById('form-problem').value;
    const hint = document.getElementById('form-hint').value;
    const solution = document.getElementById('form-solution').value;
    const alternative = document.getElementById('form-alternative').value;

    if (!title || !problem || !solution) {
      alert('タイトル、問題文、模範解答は必須項目です。');
      return;
    }

    // 問題文・ヒント・解答・別解内で参照されている img:img-xxx の画像データのみを抽出して保存
    const allText = `${problem}\n${hint}\n${solution}\n${alternative}`;
    const usedImages = {};
    const imgRefRegex = /img:(img-[a-zA-Z0-9_-]+)/g;
    let m;
    while ((m = imgRefRegex.exec(allText)) !== null) {
      const refId = m[1];
      const dataUrl = this.getImageDataUrl(refId);
      if (dataUrl) {
        usedImages[refId] = dataUrl;
      }
    }
    const hasImages = Object.keys(usedImages).length > 0;

    const now = new Date().toISOString();
    let targetId = this.editingId;

    if (this.editingId) {
      // 既存の更新
      const index = this.questions.findIndex(q => q.id === this.editingId);
      if (index !== -1) {
        this.questions[index] = {
          ...this.questions[index],
          title,
          category,
          difficulty,
          tags,
          problem,
          hint,
          solution,
          alternative,
          images: hasImages ? usedImages : undefined,
          updatedAt: now
        };
        this.showToast(`問題「${title}」を更新しました`);
      }
    } else {
      // 新規作成
      targetId = 'q-' + Date.now();
      const newQuestion = {
        id: targetId,
        title,
        category,
        difficulty,
        tags,
        problem,
        hint,
        solution,
        alternative,
        ...(hasImages ? { images: usedImages } : {}),
        createdAt: now,
        updatedAt: now
      };
      this.questions.unshift(newQuestion);
      this.showToast(`新しい問題「${title}」を登録しました`);
    }

    this.saveQuestions(true);
    this.resetForm();
    this.navigateTo('detail', targetId);
  }

  // --------------------------------------------------------
  // 管理モード: 問題一覧テーブル
  // --------------------------------------------------------
  renderAdminTable() {
    const tbody = document.getElementById('manage-table-body');
    tbody.innerHTML = '';

    this.questions.forEach((q, idx) => {
      const tr = document.createElement('tr');
      const stars = '★'.repeat(q.difficulty || 1);
      const dateStr = q.updatedAt ? new Date(q.updatedAt).toLocaleDateString('ja-JP') : '-';

      tr.innerHTML = `
        <td><strong>${this.escapeHtml(q.title)}</strong></td>
        <td><span class="category-badge">${this.escapeHtml(q.category || '-')}</span></td>
        <td style="color:#f59e0b">${stars}</td>
        <td style="color:var(--text-muted); font-size:0.8rem;">${dateStr}</td>
        <td>
          <div style="display:flex; gap:0.4rem;">
            <button class="btn btn-sm btn-primary btn-admin-view" data-id="${q.id}">閲覧</button>
            <button class="btn btn-sm btn-secondary btn-admin-edit" data-id="${q.id}">編集</button>
            <button class="btn btn-sm btn-subtle btn-admin-clone" data-id="${q.id}">複製</button>
            <button class="btn btn-sm btn-danger btn-admin-del" data-id="${q.id}">削除</button>
          </div>
        </td>
      `;

      tr.querySelector('.btn-admin-view').addEventListener('click', () => this.navigateTo('detail', q.id));
      tr.querySelector('.btn-admin-edit').addEventListener('click', () => this.editQuestion(q.id));
      tr.querySelector('.btn-admin-clone').addEventListener('click', () => this.cloneQuestion(q.id));
      tr.querySelector('.btn-admin-del').addEventListener('click', () => this.deleteQuestion(q.id));

      tbody.appendChild(tr);
    });
  }

  updateAdminCount() {
    document.getElementById('admin-list-count').textContent = this.questions.length;
  }

  cloneQuestion(id) {
    const target = this.questions.find(q => q.id === id);
    if (!target) return;

    const cloned = {
      ...target,
      id: 'q-' + Date.now(),
      title: `${target.title} (コピー)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.questions.unshift(cloned);
    this.saveQuestions(true);
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('問題を複製しました');
  }

  deleteQuestion(id) {
    const target = this.questions.find(q => q.id === id);
    if (!target) return;

    if (!confirm(`問題「${target.title}」を本当に削除しますか？`)) {
      return;
    }

    this._deletedIdsThisSession.add(id);
    this.questions = this.questions.filter(q => q.id !== id);
    delete this.statusMap[id];
    this.saveQuestions(true);
    this.saveStatus();
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('問題を削除しました');
  }

  // --------------------------------------------------------
  // GitHub API 直接連携 (自動クラウド同期)
  // --------------------------------------------------------
  loadGitHubConfig() {
    try {
      const raw = localStorage.getItem(GITHUB_CONFIG_KEY);
      this.githubConfig = raw ? JSON.parse(raw) : {
        repo: 'acky-volley/math-archive',
        branch: 'main',
        path: 'questions.json',
        token: '',
        autoSync: true
      };
    } catch (e) {
      this.githubConfig = {
        repo: 'acky-volley/math-archive',
        branch: 'main',
        path: 'questions.json',
        token: '',
        autoSync: true
      };
    }

    const repoEl = document.getElementById('gh-repo');
    const branchEl = document.getElementById('gh-branch');
    const pathEl = document.getElementById('gh-path');
    const tokenEl = document.getElementById('gh-token');
    const autoSyncEl = document.getElementById('gh-auto-sync');

    if (repoEl) repoEl.value = this.githubConfig.repo || '';
    if (branchEl) branchEl.value = this.githubConfig.branch || 'main';
    if (pathEl) pathEl.value = this.githubConfig.path || 'questions.json';
    if (tokenEl) tokenEl.value = this.githubConfig.token || '';
    if (autoSyncEl) autoSyncEl.checked = this.githubConfig.autoSync !== false;

    this.updateGitHubBadge();
  }

  saveGitHubConfig(showNotice = true) {
    const repo = document.getElementById('gh-repo')?.value.trim() || '';
    const branch = document.getElementById('gh-branch')?.value.trim() || 'main';
    const path = document.getElementById('gh-path')?.value.trim().replace(/^\/+/, '') || 'questions.json';
    const token = document.getElementById('gh-token')?.value.trim() || '';
    const autoSync = document.getElementById('gh-auto-sync')?.checked !== false;

    this.githubConfig = { repo, branch, path, token, autoSync };
    localStorage.setItem(GITHUB_CONFIG_KEY, JSON.stringify(this.githubConfig));
    this.updateGitHubBadge();
    if (showNotice) {
      this.showToast('GitHub連携設定を保存しました');
    }
  }

  updateGitHubBadge() {
    const badge = document.getElementById('github-sync-status');
    if (!badge) return;
    if (this.githubConfig?.repo && this.githubConfig?.token) {
      badge.textContent = `連携済み (${this.githubConfig.repo})`;
      badge.classList.add('connected');
    } else {
      badge.textContent = '未設定';
      badge.classList.remove('connected');
    }
  }

  encodeUtf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    const chunkSize = 0x8000;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  decodeBase64ToUtf8(base64Str) {
    const clean = String(base64Str || '').replace(/\s/g, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8').decode(bytes);
  }

  makeGitHubCacheBustToken() {
    return `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  async fetchGitHubShaViaGitTree(repo, branch, path, headers) {
    const refUrl = `https://api.github.com/repos/${repo}/git/ref/heads/${encodeURIComponent(branch)}?_t=${this.makeGitHubCacheBustToken()}`;
    const refRes = await fetch(refUrl, { headers, cache: 'no-store' });
    if (!refRes.ok) return undefined;
    const refData = await refRes.json();
    const commitSha = refData?.object?.sha;
    if (!commitSha) return undefined;

    const commitUrl = `https://api.github.com/repos/${repo}/git/commits/${commitSha}?_t=${this.makeGitHubCacheBustToken()}`;
    const commitRes = await fetch(commitUrl, { headers, cache: 'no-store' });
    if (!commitRes.ok) return undefined;
    const commitData = await commitRes.json();
    const treeSha = commitData?.tree?.sha;
    if (!treeSha) return undefined;

    const treeUrl = `https://api.github.com/repos/${repo}/git/trees/${treeSha}?recursive=1&_t=${this.makeGitHubCacheBustToken()}`;
    const treeRes = await fetch(treeUrl, { headers, cache: 'no-store' });
    if (!treeRes.ok) return undefined;
    const treeData = await treeRes.json();
    const match = (treeData?.tree || []).find(item => item.path === path && item.type === 'blob');
    return match ? match.sha : undefined;
  }

  async fetchLatestGitHubFileSha(repo, branch, path, headers, preferGitTree = false) {
    if (preferGitTree) {
      const treeSha = await this.fetchGitHubShaViaGitTree(repo, branch, path, headers);
      if (treeSha) return treeSha;
    }

    const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}`;
    const getUrl = `${apiUrl}?ref=${encodeURIComponent(branch)}&_t=${this.makeGitHubCacheBustToken()}`;
    const getRes = await fetch(getUrl, { headers, cache: 'no-store' });
    if (getRes.ok) {
      const fileData = await getRes.json();
      if (fileData && fileData.sha) return fileData.sha;
    } else if (getRes.status === 404) {
      return undefined;
    }

    // 1MB超 (403 too_large) や一時的な Contents API 遅延時は Git Tree API から確実に最新 SHA を取得
    return await this.fetchGitHubShaViaGitTree(repo, branch, path, headers);
  }

  async fetchRemoteQuestionsBySha(repo, sha, headers) {
    if (!sha) return null;
    try {
      const blobUrl = `https://api.github.com/repos/${repo}/git/blobs/${sha}?_t=${this.makeGitHubCacheBustToken()}`;
      const blobRes = await fetch(blobUrl, { headers, cache: 'no-store' });
      if (!blobRes.ok) return null;
      const blobData = await blobRes.json();
      if (!blobData || !blobData.content) return null;
      const decodedStr = this.decodeBase64ToUtf8(blobData.content);
      const parsed = JSON.parse(decodedStr);
      return Array.isArray(parsed) ? parsed : null;
    } catch (e) {
      console.warn('fetchRemoteQuestionsBySha failed:', e);
      return null;
    }
  }

  async pushToGitHub(silent = false) {
    this.saveGitHubConfig(false);
    const { repo, branch, path, token } = this.githubConfig;

    if (!repo || !token) {
      if (!silent) {
        alert('GitHubリポジトリ名（例: acky-volley/math-archive）と Personal Access Token を入力してください。');
      }
      return;
    }

    // すでに同期実行中の場合は並列PUTによる409競合を防ぐため直列キューに積む
    if (this._ghPushInFlight) {
      this._ghPushPending = {
        silent: this._ghPushPending ? (this._ghPushPending.silent && silent) : silent
      };
      if (!silent) {
        this.showToast('前の同期が完了次第、最新データを続けて同期します...');
      }
      return;
    }

    this._ghPushInFlight = true;

    const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}`;
    const headers = {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    const cacheKey = `${repo}@${branch}:${path}`;

    try {
      if (!silent) this.showToast('GitHubへ同期中...');

      const maxAttempts = 3;
      let lastError = null;
      let synced = false;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        // 1. キャッシュ完全無効で最新 SHA を取得 (2回目以降は Git Tree API で確実に最新 SHA を取得)
        const preferTree = attempt > 1;
        const sha = await this.fetchLatestGitHubFileSha(repo, branch, path, headers, preferTree);

        // 1.5 リモート側が未知の SHA に更新されている場合、他端末・外部登録の問題を消さないよう先に取得してマージ
        const lastKnownSha = this._ghLastShaMap.get(cacheKey);
        if (sha && sha !== lastKnownSha) {
          const remoteList = await this.fetchRemoteQuestionsBySha(repo, sha, headers);
          if (Array.isArray(remoteList) && remoteList.length > 0) {
            const filteredRemote = remoteList.filter(rq => rq && rq.id && !this._deletedIdsThisSession.has(rq.id));
            const prevCount = this.questions.length;
            const merged = this.mergeQuestionLists(filteredRemote, this.questions);
            if (Array.isArray(merged) && merged.length > 0) {
              this.questions = merged;
              this.saveQuestions(false);
              if (merged.length !== prevCount) {
                this.render();
                if (this.currentMode === 'admin') {
                  this.renderAdminTable();
                  this.updateAdminCount();
                }
              }
            }
          }
        }

        // 2. 最新の this.questions を UTF-8 -> Base64 変換して PUT
        const snapshotQuestions = this.questions.slice();
        const jsonStr = JSON.stringify(snapshotQuestions, null, 2);
        const base64Content = this.encodeUtf8ToBase64(jsonStr);

        const body = {
          message: `Update ${path} (${snapshotQuestions.length} questions) via MathArchive`,
          content: base64Content,
          branch
        };
        if (sha) body.sha = sha;

        const putRes = await fetch(apiUrl, {
          method: 'PUT',
          headers: { ...headers, 'Content-Type': 'application/json' },
          cache: 'no-store',
          body: JSON.stringify(body)
        });

        if (putRes.ok) {
          const putData = await putRes.json().catch(() => ({}));
          if (putData?.content?.sha) {
            this._ghLastShaMap.set(cacheKey, putData.content.sha);
          }
          if (this.remoteQuestionsMap) {
            this.remoteQuestionsMap.clear();
            snapshotQuestions.forEach(q => {
              if (q && q.id) this.remoteQuestionsMap.set(q.id, q.updatedAt || q.createdAt || '');
            });
          }
          this.updateUnsyncedBanner();
          this.showToast('☁️ GitHubリポジトリへ同期（保存）しました！');
          synced = true;
          break;
        }

        const errData = await putRes.json().catch(() => ({}));
        const errMsg = errData.message || `HTTP ${putRes.status}`;
        const isShaConflict = putRes.status === 409 || (putRes.status === 422 && /does not match|sha/i.test(errMsg));

        if (isShaConflict && attempt < maxAttempts) {
          console.warn(`GitHub Sync SHA conflict (attempt ${attempt}/${maxAttempts}), retrying with fresh SHA:`, errMsg);
          await new Promise(resolve => setTimeout(resolve, 350 * attempt));
          continue;
        }

        lastError = new Error(errMsg);
        lastError.isConflict = isShaConflict;
        throw lastError;
      }

      if (!synced && lastError) throw lastError;
    } catch (err) {
      console.error('GitHub Sync Error:', err);
      const hint = err.isConflict
        ? '別タブ・別端末での更新と競合しました。少し待ってから再度「今すぐGitHubへ同期 (Push)」を押してください。'
        : 'リポジトリ名・ブランチ名・トークンの権限(repo / contents:write)をご確認ください。';
      if (!silent) {
        alert(`GitHubへの同期に失敗しました:\n${err.message}\n\n${hint}`);
      } else {
        this.showToast(`⚠️ GitHub自動同期失敗: ${err.message}`);
      }
    } finally {
      this._ghPushInFlight = false;
      if (this._ghPushPending) {
        const nextJob = this._ghPushPending;
        this._ghPushPending = null;
        this.pushToGitHub(nextJob.silent);
      }
    }
  }

  async pullFromGitHub() {
    this.saveGitHubConfig(false);
    const { repo, branch, path, token } = this.githubConfig;

    if (!repo) {
      alert('GitHubリポジトリ名を入力してください。');
      return;
    }

    const headers = {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      this.showToast('GitHubから最新データを取得中...');
      const apiUrl = `https://api.github.com/repos/${repo}/contents/${path}?ref=${encodeURIComponent(branch)}&_t=${this.makeGitHubCacheBustToken()}`;
      const res = await fetch(apiUrl, { headers, cache: 'no-store' });

      let decodedStr = null;
      let resolvedSha = null;

      if (res.ok) {
        const data = await res.json();
        resolvedSha = data.sha || null;
        if (data.content && data.encoding === 'base64') {
          decodedStr = this.decodeBase64ToUtf8(data.content);
        }
      } else if (res.status !== 403) {
        throw new Error(`HTTP ${res.status} (ファイルが見つからないか権限がありません)`);
      }

      // 1MB超などで content が空 / 403 too_large の場合は Git Blob API から取得
      if (!decodedStr) {
        const blobSha = resolvedSha || await this.fetchGitHubShaViaGitTree(repo, branch, path, headers);
        if (!blobSha) {
          throw new Error(`HTTP ${res.status} (ファイルが見つからないか権限がありません)`);
        }
        const blobUrl = `https://api.github.com/repos/${repo}/git/blobs/${blobSha}?_t=${this.makeGitHubCacheBustToken()}`;
        const blobRes = await fetch(blobUrl, { headers, cache: 'no-store' });
        if (!blobRes.ok) {
          throw new Error(`HTTP ${blobRes.status} (Blobデータの取得に失敗しました)`);
        }
        const blobData = await blobRes.json();
        resolvedSha = blobSha;
        decodedStr = this.decodeBase64ToUtf8(blobData.content || '');
      }

      const remoteQuestions = JSON.parse(decodedStr);
      if (resolvedSha) {
        this._ghLastShaMap.set(`${repo}@${branch}:${path}`, resolvedSha);
      }

      if (Array.isArray(remoteQuestions)) {
        if (this.remoteQuestionsMap) {
          this.remoteQuestionsMap.clear();
          remoteQuestions.forEach(rq => {
            if (rq && rq.id) this.remoteQuestionsMap.set(rq.id, rq.updatedAt || rq.createdAt || '');
          });
        }
        this.questions = remoteQuestions;
        this.saveQuestions(false);
        this.render();
        this.renderAdminTable();
        this.updateAdminCount();
        this.showToast(`☁️ GitHubから ${remoteQuestions.length} 問を読み込みました！`);
      }
    } catch (err) {
      alert(`GitHubからの取得に失敗しました:\n${err.message}`);
    }
  }

  // --------------------------------------------------------
  // データ管理・エクスポート / インポート
  // --------------------------------------------------------
  exportGitHubJson() {
    // GitHub Pages 公開用に questions.json としてダウンロード
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.questions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "questions.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    this.showToast('questions.json をダウンロードしました！');
  }

  exportBackup() {
    const backupData = {
      version: 1,
      exportedAt: new Date().toISOString(),
      questions: this.questions,
      statusMap: this.statusMap
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `math-archive-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    this.showToast('バックアップファイルを保存しました');
  }

  importBackup(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        if (Array.isArray(json)) {
          // 単純な questions 配列形式
          this.questions = json;
        } else if (json.questions && Array.isArray(json.questions)) {
          // バックアップ形式
          this.questions = json.questions;
          if (json.statusMap) {
            this.statusMap = json.statusMap;
            this.saveStatus();
          }
        } else {
          alert('不正なJSON形式です。');
          return;
        }

        this.saveQuestions();
        this.renderAdminTable();
        this.updateAdminCount();
        this.showToast('バックアップから正常に復元しました！');
      } catch (err) {
        alert('ファイルの読み込みに失敗しました: ' + err.message);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  }

  reloadSamples() {
    if (!confirm('現在のデータを破棄し、初期のサンプル問題（3問）を再読み込みしますか？')) {
      return;
    }
    this.questions = [...FALLBACK_QUESTIONS];
    this.statusMap = {};
    this.saveQuestions();
    this.saveStatus();
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('初期サンプルを読み込みました');
  }

  resetAllData() {
    if (!confirm('本当にすべての問題データを削除しますか？この操作は元に戻せません。')) {
      return;
    }
    this.questions = [];
    this.statusMap = {};
    this.saveQuestions();
    this.saveStatus();
    this.renderAdminTable();
    this.updateAdminCount();
    this.showToast('すべてのデータを初期化しました');
  }

  // --------------------------------------------------------
  // ユーティリティ
  // --------------------------------------------------------
  escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }
}

// アプリケーション起動
document.addEventListener('DOMContentLoaded', () => {
  window.app = new MathArchiveApp();
});
