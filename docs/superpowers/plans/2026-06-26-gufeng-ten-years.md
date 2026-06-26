# 我与古风十年人间 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 用 mock 歌曲数据实现"我与古风十年人间"完整流程（首页→选歌×11→输入圈名→分享图展示页含 html2canvas 下载），真实 songs.json 后续替换。

**Architecture:** React + TypeScript + Vite 单页应用。一个纯函数 `gameReducer` 管理屏幕/年份/选中/圈名状态（核心可测单元）；4 个 screen 组件组合若干展示组件；`CoverImage` 封装封面加载（crossorigin + 占位）便于后续切换本地源；`exportElementImage` 封装 html2canvas 截图+下载+loading。

**Tech Stack:** React 18, TypeScript, Vite, Vitest + @testing-library/react + jsdom, html2canvas, qrcode, Google Fonts (Ma Shan Zheng / Noto Serif SC)。

**Spec:** `docs/superpowers/specs/2026-06-26-gufeng-ten-years-design.md`

---

## File Structure

```
gufeng-ten-years/
├── index.html                      # Vite 入口 + Google Fonts
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts                  # Vite + Vitest 配置
├── public/
│   └── (真实封面后续放入；mock 用远程 URL)
├── src/
│   ├── main.tsx                    # React 挂载
│   ├── App.tsx                     # 根：根据 screen 渲染对应屏幕，注入 useGame
│   ├── types.ts                    # Year / Song / SongMap / Selections
│   ├── data/
│   │   └── songs.json              # mock 歌曲数据（11 年，每年若干首）
│   ├── state/
│   │   ├── gameReducer.ts          # 纯状态机 + Action + initialState
│   │   ├── gameReducer.test.ts     # 状态机单测
│   │   └── useGame.ts              # useReducer 薄封装 hook
│   ├── lib/
│   │   ├── exportElementImage.ts   # html2canvas 截图 + 下载
│   │   └── exportElementImage.test.ts
│   ├── components/
│   │   ├── CoverImage.tsx          # <img crossorigin> + 失败占位
│   │   ├── CoverImage.test.tsx
│   │   ├── SealStamp.tsx           # 朱批「准」印章（选中态）
│   │   ├── SongCard.tsx            # 文字为主紧凑卡：点卡选中 + ▶播放
│   │   ├── SongCard.test.tsx
│   │   ├── YearAxis.tsx            # 顶部年份轴
│   │   ├── YearAxis.test.tsx
│   │   ├── SelectionBar.tsx        # 底部固定条 + 下一年/完成
│   │   ├── SelectionBar.test.tsx
│   │   └── QrCode.tsx              # 二维码生成
│   ├── screens/
│   │   ├── HomeScreen.tsx          # ① 首页
│   │   ├── SelectScreen.tsx        # ② 选歌页（组合 YearAxis/SongCard/SelectionBar）
│   │   ├── NameScreen.tsx          # ③ 输入圈名页
│   │   └── ResultScreen.tsx        # ④ 分享图展示页（十年长卷 + 保存为图片）
│   └── styles/
│       └── theme.css               # CSS 变量/字体/全局 + 组件类
└── tests setup via vitest config
```

**职责边界**：`gameReducer` 是唯一可测状态内核，组件只渲染+派发 action；`CoverImage` 隔离 CORS/占位逻辑，后续切本地源只改它；`exportElementImage` 隔离 html2canvas，便于 mock 测试。

---

## Task 1: 项目脚手架

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `index.html`, `src/main.tsx`, `src/styles/theme.css`, `src/App.tsx`, `src/vitest-setup.ts`, `.gitignore`

- [ ] **Step 1: 初始化 Vite React-TS 项目**

Run:
```bash
cd /Users/haoxingwei/Work/by-the-way/gufeng-ten-years
npm create vite@latest . -- --template react-ts
```
若提示目录非空，选 Ignore files and continue。生成 `package.json`、`vite.config.ts`、`tsconfig.json`、`tsconfig.node.json`、`index.html`、`src/main.tsx`、`src/App.tsx`。

- [ ] **Step 2: 安装依赖**

Run:
```bash
npm install
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitest/ui
npm install html2canvas qrcode @types/qrcode
```

- [ ] **Step 3: 写 .gitignore**

Create `.gitignore`:
```
node_modules
dist
.superpowers
*.local
```

- [ ] **Step 4: 配置 Vitest**

Replace `vite.config.ts`:
```ts
/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/vitest-setup.ts',
    globals: true,
    css: true,
  },
})
```

Create `src/vitest-setup.ts`:
```ts
import '@testing-library/jest-dom/vitest'
```

- [ ] **Step 5: 写 theme.css（CSS 变量 + 字体 + 全局 + 组件类）**

Create `src/styles/theme.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@400;600&display=swap');

:root {
  --paper: #f5efe0;
  --ink: #1a1a1a;
  --cinnabar: #b22222;
  --gold: #b8860b;
  --dai: #2f4f4f;
  --muted: #9a8b73;
  --line: #cbb98f;
  --card: #ffffff;
  --font-title: 'Ma Shan Zheng', serif;
  --font-body: 'Noto Serif SC', serif;
}

* { box-sizing: border-box; }
html, body, #root { margin: 0; padding: 0; }
body {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  -webkit-tap-highlight-color: transparent;
}

/* 竖屏窄版容器 */
.app-frame {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100vh;
  position: relative;
}

/* 首页 */
.home { display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; text-align:center; gap:18px; padding:24px; }
.home h1 { font-family: var(--font-title); font-size: 42px; margin: 0; letter-spacing: 4px; }
.home .subtitle { color: var(--muted); font-size: 14px; }
.btn-cinnabar { background: var(--cinnabar); color:#fff; border:none; padding:12px 36px; font-size:16px; border-radius:6px; font-family: var(--font-body); cursor:pointer; }
.btn-cinnabar:disabled { opacity:.4; cursor:not-allowed; }

/* 年份轴 */
.year-axis { display:flex; gap:8px; overflow-x:auto; padding:12px 14px; border-bottom:1px dashed var(--line); white-space:nowrap; }
.year-axis .year { font-size:13px; color:var(--muted); cursor:pointer; padding:2px 4px; }
.year-axis .year.current { color:var(--cinnabar); font-weight:bold; font-size:16px; border-bottom:2px solid var(--cinnabar); }
.year-axis .year.done::after { content:' ✓'; color:var(--dai); }

/* 歌曲网格 */
.song-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:12px; padding-bottom:80px; }
.song-card { display:flex; gap:8px; align-items:center; background:var(--card); border-radius:6px; padding:8px; border:1px solid #e0d6c0; cursor:pointer; position:relative; }
.song-card.selected { border:1.5px solid var(--cinnabar); }
.song-card .thumb { width:42px; height:42px; border-radius:4px; flex-shrink:0; object-fit:cover; background:#e0d6c0; }
.song-card .meta { flex:1; min-width:0; }
.song-card .title { font-size:13px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.song-card .artist { font-size:11px; color:var(--muted); }
.song-card .play { color:var(--dai); font-size:13px; text-decoration:none; }
.song-card .seal { position:absolute; top:-6px; right:-6px; width:22px; height:22px; border:1.5px solid var(--cinnabar); border-radius:50%; background:var(--paper); color:var(--cinnabar); font-family:var(--font-title); font-size:12px; display:flex; align-items:center; justify-content:center; }

/* 底部固定条 */
.sel-bar { position:fixed; bottom:0; left:0; right:0; max-width:480px; margin:0 auto; display:flex; justify-content:space-between; align-items:center; background:#e8dcc8; padding:12px 14px; border-top:1px solid var(--line); }
.sel-bar .picked { font-size:13px; }
.sel-bar .picked.empty { color:var(--muted); }

/* 圈名页 */
.name-page { display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh; gap:20px; padding:24px; }
.name-input { width:100%; max-width:280px; padding:12px; border:1px solid #c8b890; border-radius:6px; font-size:16px; background:#fff; }

/* 长卷 */
.scroll { padding:32px 22px 24px; }
.scroll .head { text-align:center; }
.scroll .head .circlename { font-family:var(--font-title); font-size:30px; letter-spacing:3px; }
.scroll .head .de { font-size:12px; color:var(--muted); margin:2px 0; }
.scroll .head .sub { font-family:var(--font-title); font-size:22px; letter-spacing:4px; }
.scroll .divider { display:flex; align-items:center; gap:8px; margin:16px 0 12px; }
.scroll .divider .ln { flex:1; height:1px; background:var(--line); }
.scroll .divider .mark { color:var(--cinnabar); }
.scroll .blocks { display:flex; flex-direction:column; gap:10px; }
.scroll .block { display:flex; align-items:center; gap:10px; background:rgba(255,255,255,.5); border-radius:6px; padding:8px; }
.scroll .block .cover { width:56px; height:56px; border-radius:5px; object-fit:cover; background:#e0d6c0; flex-shrink:0; }
.scroll .block .yr { font-size:11px; color:var(--muted); }
.scroll .block .t { font-size:15px; }
.scroll .block .a { font-size:11px; color:var(--muted); }
.scroll .qr-row { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:18px; padding-top:14px; border-top:1px dashed var(--line); }
.scroll .qr-row .txt { font-size:13px; }
.scroll .qr-row canvas, .scroll .qr-row img { width:64px; height:64px; }
.scroll .save { display:block; margin:18px auto 0; }
.loading-overlay { position:fixed; inset:0; background:rgba(0,0,0,.4); display:flex; align-items:center; justify-content:center; color:#fff; font-size:16px; z-index:99; }
```

- [ ] **Step 6: 写 index.html**

Replace `index.html`:
```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    <title>我与古风十年人间</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: 写 main.tsx 与占位 App.tsx**

Replace `src/main.tsx`:
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/theme.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

Replace `src/App.tsx` (临时占位，Task 16 替换):
```tsx
export default function App() {
  return <div className="app-frame"><p style={{ padding: 24 }}>脚手架就绪</p></div>
}
```

- [ ] **Step 8: 验证 dev 与 test 可跑**

Run: `npm run dev`（应正常起服，浏览器见到"脚手架就绪"），Ctrl-C 停。
Run: `npx vitest run`（应无测试通过 / 0 tests，无报错）。
Expected: dev 起服成功；vitest 不报配置错误。

- [ ] **Step 9: git init 并首提交**

```bash
git init
git add -A
git commit -m "chore: scaffold vite react-ts + vitest"
```

---

## Task 2: 类型与 mock 数据

**Files:**
- Create: `src/types.ts`, `src/data/songs.json`

- [ ] **Step 1: 写类型**

Create `src/types.ts`:
```ts
export type Year = 2015 | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025;
export const YEARS: Year[] = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export interface Song {
  title: string;
  artist: string;
  cover: string;   // url 或本地路径；mock 用 picsum（CORS 友好）
  preview: string; // 音乐平台跳转 url
}

export type SongMap = Record<string, Song[]>; // 以年份字符串为键
export type Selections = Partial<Record<Year, number>>; // 年 → 该年数组下标
```

- [ ] **Step 2: 写 mock songs.json**

Create `src/data/songs.json`（11 年，每年 3 首；cover 用 picsum 种子 URL 验证远程图+html2canvas；preview 用 # 占位）:
```json
{
  "2015": [
    { "title": "牵丝戏", "artist": "银临", "cover": "https://picsum.photos/seed/2015-0/200", "preview": "#" },
    { "title": "锦鲤抄", "artist": "银临", "cover": "https://picsum.photos/seed/2015-1/200", "preview": "#" },
    { "title": "风起天阑", "artist": "河图", "cover": "https://picsum.photos/seed/2015-2/200", "preview": "#" }
  ],
  "2016": [
    { "title": "半壶纱", "artist": "刘珂矣", "cover": "https://picsum.photos/seed/2016-0/200", "preview": "#" },
    { "title": "倾尽天下", "artist": "河图", "cover": "https://picsum.photos/seed/2016-1/200", "preview": "#" },
    { "title": "寒江雪", "artist": "少司命", "cover": "https://picsum.photos/seed/2016-2/200", "preview": "#" }
  ],
  "2017": [
    { "title": "牡丹亭", "artist": "慕寒", "cover": "https://picsum.photos/seed/2017-0/200", "preview": "#" },
    { "title": "烟花易冷", "artist": "伦桑", "cover": "https://picsum.photos/seed/2017-1/200", "preview": "#" },
    { "title": "礼仪之邦", "artist": "安九", "cover": "https://picsum.photos/seed/2017-2/200", "preview": "#" }
  ],
  "2018": [
    { "title": "赤伶", "artist": "HITA", "cover": "https://picsum.photos/seed/2018-0/200", "preview": "#" },
    { "title": "出山", "artist": "花粥", "cover": "https://picsum.photos/seed/2018-1/200", "preview": "#" },
    { "title": "盗将行", "artist": "花粥", "cover": "https://picsum.photos/seed/2018-2/200", "preview": "#" }
  ],
  "2019": [
    { "title": "芒种", "artist": "音阙诗听", "cover": "https://picsum.photos/seed/2019-0/200", "preview": "#" },
    { "title": "红昭愿", "artist": "音阙诗听", "cover": "https://picsum.photos/seed/2019-1/200", "preview": "#" },
    { "title": "吹梦到西洲", "artist": "恋恋故人", "cover": "https://picsum.photos/seed/2019-2/200", "preview": "#" }
  ],
  "2020": [
    { "title": "画皮", "artist": "徐秉龙", "cover": "https://picsum.photos/seed/2020-0/200", "preview": "#" },
    { "title": "辞九门回忆", "artist": "等什么君", "cover": "https://picsum.photos/seed/2020-1/200", "preview": "#" },
    { "title": "关山酒", "artist": "等什么君", "cover": "https://picsum.photos/seed/2020-2/200", "preview": "#" }
  ],
  "2021": [
    { "title": "踏山河", "artist": "是七叔", "cover": "https://picsum.photos/seed/2021-0/200", "preview": "#" },
    { "title": "孤勇者", "artist": "陈奕迅", "cover": "https://picsum.photos/seed/2021-1/200", "preview": "#" },
    { "title": "星辰大海", "artist": "黄霄雲", "cover": "https://picsum.photos/seed/2021-2/200", "preview": "#" }
  ],
  "2022": [
    { "title": "声声慢", "artist": "银临", "cover": "https://picsum.photos/seed/2022-0/200", "preview": "#" },
    { "title": "如愿", "artist": "王菲", "cover": "https://picsum.photos/seed/2022-1/200", "preview": "#" },
    { "title": "浮光", "artist": "周深", "cover": "https://picsum.photos/seed/2022-2/200", "preview": "#" }
  ],
  "2023": [
    { "title": "踏歌寻花", "artist": "慕寒", "cover": "https://picsum.photos/seed/2023-0/200", "preview": "#" },
    { "title": "大鱼", "artist": "周深", "cover": "https://picsum.photos/seed/2023-1/200", "preview": "#" },
    { "title": "兰亭序", "artist": "周杰伦", "cover": "https://picsum.photos/seed/2023-2/200", "preview": "#" }
  ],
  "2024": [
    { "title": "一介书生", "artist": "河图", "cover": "https://picsum.photos/seed/2024-0/200", "preview": "#" },
    { "title": "青花瓷", "artist": "周杰伦", "cover": "https://picsum.photos/seed/2024-1/200", "preview": "#" },
    { "title": "琵琶行", "artist": "奇然", "cover": "https://picsum.photos/seed/2024-2/200", "preview": "#" }
  ],
  "2025": [
    { "title": "长歌怀", "artist": "银临", "cover": "https://picsum.photos/seed/2025-0/200", "preview": "#" },
    { "title": "山河令", "artist": "HITA", "cover": "https://picsum.photos/seed/2025-1/200", "preview": "#" },
    { "title": "归园田居", "artist": "不才", "cover": "https://picsum.photos/seed/2025-2/200", "preview": "#" }
  ]
}
```

- [ ] **Step 3: 提交**

```bash
git add src/types.ts src/data/songs.json
git commit -m "feat: add types and mock song data"
```

---

## Task 3: gameReducer 状态机（TDD）

**Files:**
- Create: `src/state/gameReducer.ts`, `src/state/gameReducer.test.ts`

- [ ] **Step 1: 写失败测试**

Create `src/state/gameReducer.test.ts`:
```ts
import { describe, it, expect } from 'vitest'
import { gameReducer, initialState } from './gameReducer'
import { YEARS } from '../types'

const allSelected = (override: Record<number, number> = {}) => {
  const s: Record<number, number> = {}
  YEARS.forEach((y, i) => (s[y] = override[y] ?? i))
  return s
}

describe('gameReducer', () => {
  it('START 进入 2015 选歌页', () => {
    const s = gameReducer(initialState, { type: 'START' })
    expect(s.screen).toBe('select')
    expect(s.currentYear).toBe(2015)
  })

  it('SELECT 设置该年选中下标', () => {
    const s = gameReducer(initialState, { type: 'SELECT', year: 2015, index: 1 })
    expect(s.selections[2015]).toBe(1)
  })

  it('SELECT 同年再选覆盖原下标（回看改选）', () => {
    let s = gameReducer(initialState, { type: 'SELECT', year: 2017, index: 0 })
    s = gameReducer(s, { type: 'SELECT', year: 2017, index: 2 })
    expect(s.selections[2017]).toBe(2)
  })

  it('NEXT_YEAR 当年已选时前进一年', () => {
    let s = gameReducer(initialState, { type: 'START' })
    s = gameReducer(s, { type: 'SELECT', year: 2015, index: 0 })
    s = gameReducer(s, { type: 'NEXT_YEAR' })
    expect(s.currentYear).toBe(2016)
    expect(s.screen).toBe('select')
  })

  it('NEXT_YEAR 当年未选时不动', () => {
    const s = gameReducer({ ...initialState, screen: 'select' }, { type: 'NEXT_YEAR' })
    expect(s.currentYear).toBe(2015)
  })

  it('FINISH 在 2025 且 11 年全选时进入圈名页', () => {
    let s = { ...initialState, screen: 'select', currentYear: 2025 as const, selections: allSelected() }
    s = gameReducer(s, { type: 'FINISH' })
    expect(s.screen).toBe('name')
  })

  it('FINISH 未全选时不动', () => {
    let s = { ...initialState, screen: 'select', currentYear: 2025 as const, selections: { 2025: 0 } }
    s = gameReducer(s, { type: 'FINISH' })
    expect(s.screen).toBe('select')
  })

  it('JUMP_TO 跳到任意年并留在选歌页', () => {
    let s = gameReducer(initialState, { type: 'START' })
    s = gameReducer(s, { type: 'JUMP_TO', year: 2019 })
    expect(s.currentYear).toBe(2019)
    expect(s.screen).toBe('select')
  })

  it('SET_CIRCLE 设置圈名', () => {
    const s = gameReducer(initialState, { type: 'SET_CIRCLE', value: '青崖' })
    expect(s.circleName).toBe('青崖')
  })

  it('GENERATE 圈名非空且全选时进入展示页', () => {
    let s = { ...initialState, screen: 'name', circleName: '青崖', selections: allSelected() }
    s = gameReducer(s, { type: 'GENERATE' })
    expect(s.screen).toBe('result')
  })

  it('GENERATE 圈名空时不进入展示页', () => {
    let s = { ...initialState, screen: 'name', circleName: '  ', selections: allSelected() }
    s = gameReducer(s, { type: 'GENERATE' })
    expect(s.screen).toBe('name')
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npx vitest run src/state/gameReducer.test.ts`
Expected: FAIL（`gameReducer is not defined` / 模块不存在）

- [ ] **Step 3: 写实现**

Create `src/state/gameReducer.ts`:
```ts
import { Year, YEARS, Selections } from '../types'

export type Screen = 'home' | 'select' | 'name' | 'result';

export interface GameState {
  screen: Screen;
  currentYear: Year;
  selections: Selections;
  circleName: string;
}

export type Action =
  | { type: 'START' }
  | { type: 'SELECT'; year: Year; index: number }
  | { type: 'NEXT_YEAR' }
  | { type: 'FINISH' }
  | { type: 'JUMP_TO'; year: Year }
  | { type: 'SET_CIRCLE'; value: string }
  | { type: 'GENERATE' };

export const initialState: GameState = {
  screen: 'home',
  currentYear: 2015,
  selections: {},
  circleName: '',
};

const allSelected = (s: Selections): boolean => YEARS.every((y) => s[y] !== undefined);

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'START':
      return { ...state, screen: 'select', currentYear: 2015 };
    case 'SELECT':
      return { ...state, selections: { ...state.selections, [action.year]: action.index } };
    case 'NEXT_YEAR': {
      if (state.selections[state.currentYear] === undefined) return state;
      if (state.currentYear >= 2025) return state;
      return { ...state, currentYear: (state.currentYear + 1) as Year };
    }
    case 'FINISH':
      if (state.currentYear === 2025 && allSelected(state.selections)) return { ...state, screen: 'name' };
      return state;
    case 'JUMP_TO':
      return { ...state, screen: 'select', currentYear: action.year };
    case 'SET_CIRCLE':
      return { ...state, circleName: action.value };
    case 'GENERATE':
      if (state.circleName.trim() !== '' && allSelected(state.selections)) return { ...state, screen: 'result' };
      return state;
    default:
      return state;
  }
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npx vitest run src/state/gameReducer.test.ts`
Expected: PASS（11 tests passed）

- [ ] **Step 5: 提交**

```bash
git add src/state/gameReducer.ts src/state/gameReducer.test.ts
git commit -m "feat: add gameReducer state machine with tests"
```

---

## Task 4: useGame hook

**Files:**
- Create: `src/state/useGame.ts`

- [ ] **Step 1: 写 hook**

Create `src/state/useGame.ts`:
```ts
import { useReducer, useCallback } from 'react'
import { gameReducer, initialState, Action, GameState } from './gameReducer'
import songsData from '../data/songs.json'
import { SongMap } from '../types'

export const songs = songsData as SongMap

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const start = useCallback(() => dispatch({ type: 'START' }), [])
  const select = useCallback((year: number, index: number) => dispatch({ type: 'SELECT', year: year as any, index }), [])
  const nextYear = useCallback(() => dispatch({ type: 'NEXT_YEAR' }), [])
  const finish = useCallback(() => dispatch({ type: 'FINISH' }), [])
  const jumpTo = useCallback((year: number) => dispatch({ type: 'JUMP_TO', year: year as any }), [])
  const setCircle = useCallback((value: string) => dispatch({ type: 'SET_CIRCLE', value }), [])
  const generate = useCallback(() => dispatch({ type: 'GENERATE' }), [])
  return { state, start, select, nextYear, finish, jumpTo, setCircle, generate, songs }
}

export type Game = ReturnType<typeof useGame>
```

- [ ] **Step 2: 提交**

```bash
git add src/state/useGame.ts
git commit -m "feat: add useGame hook"
```

---

## Task 5: CoverImage 组件（TDD）

**Files:**
- Create: `src/components/CoverImage.tsx`, `src/components/CoverImage.test.tsx`

- [ ] **Step 1: 写失败测试**

Create `src/components/CoverImage.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import CoverImage from './CoverImage'

describe('CoverImage', () => {
  it('有 src 时渲染 img 并带 crossorigin', () => {
    render(<CoverImage src="https://x/y.jpg" alt="c" />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', 'https://x/y.jpg')
    expect(img).toHaveAttribute('crossorigin', 'anonymous')
  })

  it('src 为空时渲染占位', () => {
    render(<CoverImage src="" alt="c" />)
    expect(screen.queryByRole('img')).toBeNull()
    expect(screen.getByTestId('cover-placeholder')).toBeInTheDocument()
  })

  it('img 加载失败时切换为占位', () => {
    render(<CoverImage src="https://x/y.jpg" alt="c" />)
    const img = screen.getByRole('img')
    fireEvent(img, new Event('error'))
    expect(screen.getByTestId('cover-placeholder')).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npx vitest run src/components/CoverImage.test.tsx`
Expected: FAIL（模块不存在）

- [ ] **Step 3: 写实现**

Create `src/components/CoverImage.tsx`:
```tsx
import { useState } from 'react'

interface Props {
  src: string
  alt: string
  className?: string
}

export default function CoverImage({ src, alt, className }: Props) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div data-testid="cover-placeholder" className={className} aria-label={alt} />
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      crossOrigin="anonymous"
      onError={() => setFailed(true)}
    />
  )
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npx vitest run src/components/CoverImage.test.tsx`
Expected: PASS（3 tests）

- [ ] **Step 5: 提交**

```bash
git add src/components/CoverImage.tsx src/components/CoverImage.test.tsx
git commit -m "feat: add CoverImage with crossorigin and placeholder fallback"
```

---

## Task 6: SealStamp 组件

**Files:**
- Create: `src/components/SealStamp.tsx`

- [ ] **Step 1: 写实现（纯展示）**

Create `src/components/SealStamp.tsx`:
```tsx
interface Props {
  text?: string
}
export default function SealStamp({ text = '准' }: Props) {
  return <span className="seal" aria-label="已选">{text}</span>
}
```

- [ ] **Step 2: 提交**

```bash
git add src/components/SealStamp.tsx
git commit -m "feat: add SealStamp component"
```

---

## Task 7: SongCard 组件（TDD）

**Files:**
- Create: `src/components/SongCard.tsx`, `src/components/SongCard.test.tsx`

- [ ] **Step 1: 写失败测试**

Create `src/components/SongCard.test.tsx`:
```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SongCard from './SongCard'

const song = { title: '牵丝戏', artist: '银临', cover: 'https://x/c.jpg', preview: 'https://music/x' }

describe('SongCard', () => {
  it('渲染歌名与歌手', () => {
    render(<SongCard song={song} selected={false} onSelect={() => {}} />)
    expect(screen.getByText('牵丝戏')).toBeInTheDocument()
    expect(screen.getByText('银临')).toBeInTheDocument()
  })

  it('点卡片触发 onSelect', async () => {
    const onSelect = vi.fn()
    render(<SongCard song={song} selected={false} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('牵丝戏'))
    expect(onSelect).toHaveBeenCalled()
  })

  it('▶播放 是新标签链接，点击不触发 onSelect', async () => {
    const onSelect = vi.fn()
    render(<SongCard song={song} selected={false} onSelect={onSelect} />)
    const play = screen.getByLabelText('播放')
    expect(play).toHaveAttribute('href', 'https://music/x')
    expect(play).toHaveAttribute('target', '_blank')
    await userEvent.click(play)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('selected 时出现印章', () => {
    render(<SongCard song={song} selected={true} onSelect={() => {}} />)
    expect(screen.getByLabelText('已选')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npx vitest run src/components/SongCard.test.tsx`
Expected: FAIL

- [ ] **Step 3: 写实现**

Create `src/components/SongCard.tsx`:
```tsx
import { Song } from '../types'
import CoverImage from './CoverImage'
import SealStamp from './SealStamp'

interface Props {
  song: Song
  selected: boolean
  onSelect: () => void
}

export default function SongCard({ song, selected, onSelect }: Props) {
  return (
    <div
      className={`song-card${selected ? ' selected' : ''}`}
      onClick={onSelect}
      role="button"
      aria-pressed={selected}
    >
      <CoverImage src={song.cover} alt={`${song.title} 封面`} className="thumb" />
      <div className="meta">
        <div className="title">{song.title}</div>
        <div className="artist">{song.artist}</div>
      </div>
      <a
        className="play"
        href={song.preview}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="播放"
        onClick={(e) => e.stopPropagation()}
      >
        ▶
      </a>
      {selected && <SealStamp />}
    </div>
  )
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npx vitest run src/components/SongCard.test.tsx`
Expected: PASS（4 tests）

- [ ] **Step 5: 提交**

```bash
git add src/components/SongCard.tsx src/components/SongCard.test.tsx
git commit -m "feat: add SongCard (click select + play link)"
```

---

## Task 8: YearAxis 组件（TDD）

**Files:**
- Create: `src/components/YearAxis.tsx`, `src/components/YearAxis.test.tsx`

- [ ] **Step 1: 写失败测试**

Create `src/components/YearAxis.test.tsx`:
```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import YearAxis from './YearAxis'
import { YEARS } from '../types'

describe('YearAxis', () => {
  it('渲染全部年份', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)
    expect(screen.getByText('2015')).toBeInTheDocument()
    expect(screen.getByText('2025')).toBeInTheDocument()
  })

  it('当前年有 current 样式', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={() => {}} />)
    expect(screen.getByText('2017')).toHaveClass('current')
  })

  it('已选年带 done 样式', () => {
    render(<YearAxis years={YEARS} current={2017} selectedYears={{ 2015: 0 }} onJump={() => {}} />)
    expect(screen.getByText('2015')).toHaveClass('done')
  })

  it('点击某年触发 onJump', async () => {
    const onJump = vi.fn()
    render(<YearAxis years={YEARS} current={2017} selectedYears={{}} onJump={onJump} />)
    await userEvent.click(screen.getByText('2019'))
    expect(onJump).toHaveBeenCalledWith(2019)
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npx vitest run src/components/YearAxis.test.tsx`
Expected: FAIL

- [ ] **Step 3: 写实现**

Create `src/components/YearAxis.tsx`:
```tsx
import { Year, Selections } from '../types'

interface Props {
  years: Year[]
  current: Year
  selectedYears: Selections
  onJump: (year: Year) => void
}

export default function YearAxis({ years, current, selectedYears, onJump }: Props) {
  return (
    <div className="year-axis" role="tablist" aria-label="年份">
      {years.map((y) => (
        <span
          key={y}
          role="tab"
          aria-selected={y === current}
          className={`year${y === current ? ' current' : ''}${selectedYears[y] !== undefined ? ' done' : ''}`}
          onClick={() => onJump(y)}
        >
          {y}
        </span>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npx vitest run src/components/YearAxis.test.tsx`
Expected: PASS（4 tests）

- [ ] **Step 5: 提交**

```bash
git add src/components/YearAxis.tsx src/components/YearAxis.test.tsx
git commit -m "feat: add YearAxis component"
```

---

## Task 9: SelectionBar 组件（TDD）

**Files:**
- Create: `src/components/SelectionBar.tsx`, `src/components/SelectionBar.test.tsx`

- [ ] **Step 1: 写失败测试**

Create `src/components/SelectionBar.test.tsx`:
```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SelectionBar from './SelectionBar'

const picked = { title: '牵丝戏', artist: '银临' }

describe('SelectionBar', () => {
  it('未选时显示提示且按钮禁用', () => {
    render(<SelectionBar picked={null} isLast={false} canAdvance={false} onNext={() => {}} onFinish={() => {}} />)
    expect(screen.getByText('请选择你最爱的一首')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '下一年' })).toBeDisabled()
  })

  it('已选时显示 歌名—歌手', () => {
    render(<SelectionBar picked={picked} isLast={false} canAdvance={true} onNext={() => {}} onFinish={() => {}} />)
    expect(screen.getByText('牵丝戏 — 银临')).toBeInTheDocument()
  })

  it('非末年按钮为 下一年，点击触发 onNext', async () => {
    const onNext = vi.fn()
    render(<SelectionBar picked={picked} isLast={false} canAdvance={true} onNext={onNext} onFinish={() => {}} />)
    const btn = screen.getByRole('button', { name: '下一年' })
    await userEvent.click(btn)
    expect(onNext).toHaveBeenCalled()
  })

  it('末年按钮为 完成，canAdvance=false 时禁用', () => {
    render(<SelectionBar picked={picked} isLast={true} canAdvance={false} onNext={() => {}} onFinish={() => {}} />)
    expect(screen.getByRole('button', { name: '完成' })).toBeDisabled()
  })

  it('末年且 canAdvance=true 点击触发 onFinish', async () => {
    const onFinish = vi.fn()
    render(<SelectionBar picked={picked} isLast={true} canAdvance={true} onNext={() => {}} onFinish={onFinish} />)
    await userEvent.click(screen.getByRole('button', { name: '完成' }))
    expect(onFinish).toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npx vitest run src/components/SelectionBar.test.tsx`
Expected: FAIL

- [ ] **Step 3: 写实现**

Create `src/components/SelectionBar.tsx`:
```tsx
interface Picked { title: string; artist: string }
interface Props {
  picked: Picked | null
  isLast: boolean
  canAdvance: boolean
  onNext: () => void
  onFinish: () => void
}
export default function SelectionBar({ picked, isLast, canAdvance, onNext, onFinish }: Props) {
  return (
    <div className="sel-bar">
      <span className={`picked${picked ? '' : ' empty'}`}>
        {picked ? `${picked.title} — ${picked.artist}` : '请选择你最爱的一首'}
      </span>
      <button
        className="btn-cinnabar"
        disabled={!canAdvance}
        onClick={isLast ? onFinish : onNext}
      >
        {isLast ? '完成' : '下一年'}
      </button>
    </div>
  )
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npx vitest run src/components/SelectionBar.test.tsx`
Expected: PASS（5 tests）

- [ ] **Step 5: 提交**

```bash
git add src/components/SelectionBar.tsx src/components/SelectionBar.test.tsx
git commit -m "feat: add SelectionBar component"
```

---

## Task 10: QrCode 组件

**Files:**
- Create: `src/components/QrCode.tsx`

- [ ] **Step 1: 写实现**

Create `src/components/QrCode.tsx`:
```tsx
import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

interface Props {
  text: string
  size?: number
}
export default function QrCode({ text, size = 64 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (ref.current) QRCode.toCanvas(ref.current, text, { width: size, margin: 1 }).catch(() => {})
  }, [text, size])
  return <canvas ref={ref} aria-label="二维码" />
}
```

- [ ] **Step 2: 提交**

```bash
git add src/components/QrCode.tsx
git commit -m "feat: add QrCode component"
```

---

## Task 11: HomeScreen

**Files:**
- Create: `src/screens/HomeScreen.tsx`

- [ ] **Step 1: 写实现**

Create `src/screens/HomeScreen.tsx`:
```tsx
interface Props {
  onStart: () => void
}
export default function HomeScreen({ onStart }: Props) {
  return (
    <div className="home">
      <h1>我与古风<br />十年人间</h1>
      <p className="subtitle">选出那年最爱的那首</p>
      <button className="btn-cinnabar" onClick={onStart}>开始</button>
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/screens/HomeScreen.tsx
git commit -m "feat: add HomeScreen"
```

---

## Task 12: SelectScreen

**Files:**
- Create: `src/screens/SelectScreen.tsx`

- [ ] **Step 1: 写实现（组合 YearAxis + SongCard 网格 + SelectionBar，接 useGame）**

Create `src/screens/SelectScreen.tsx`:
```tsx
import { Game } from '../state/useGame'
import { YEARS, Year } from '../types'
import YearAxis from '../components/YearAxis'
import SongCard from '../components/SongCard'
import SelectionBar from '../components/SelectionBar'

interface Props {
  game: Game
}
export default function SelectScreen({ game }: Props) {
  const { state, select, nextYear, finish, jumpTo, songs } = game
  const year = state.currentYear
  const list = songs[String(year)] ?? []
  const selectedIndex = state.selections[year]
  const pickedSong = selectedIndex !== undefined ? list[selectedIndex] : null
  const isLast = year === 2025
  const allDone = YEARS.every((y) => state.selections[y] !== undefined)
  const canAdvance = isLast ? allDone : selectedIndex !== undefined

  return (
    <div className="app-frame">
      <YearAxis years={YEARS} current={year} selectedYears={state.selections} onJump={(y: Year) => jumpTo(y)} />
      <div className="song-grid">
        {list.map((song, i) => (
          <SongCard
            key={i}
            song={song}
            selected={i === selectedIndex}
            onSelect={() => select(year, i)}
          />
        ))}
      </div>
      <SelectionBar
        picked={pickedSong ? { title: pickedSong.title, artist: pickedSong.artist } : null}
        isLast={isLast}
        canAdvance={canAdvance}
        onNext={nextYear}
        onFinish={finish}
      />
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/screens/SelectScreen.tsx
git commit -m "feat: add SelectScreen"
```

---

## Task 13: NameScreen

**Files:**
- Create: `src/screens/NameScreen.tsx`

- [ ] **Step 1: 写实现**

Create `src/screens/NameScreen.tsx`:
```tsx
import { Game } from '../state/useGame'
interface Props {
  game: Game
}
export default function NameScreen({ game }: Props) {
  const { state, setCircle, generate } = game
  const valid = state.circleName.trim() !== ''
  return (
    <div className="name-page">
      <p className="subtitle">取你的古风圈名</p>
      <input
        className="name-input"
        value={state.circleName}
        onChange={(e) => setCircle(e.target.value)}
        placeholder="请输入古风圈名"
        maxLength={12}
      />
      <button className="btn-cinnabar" disabled={!valid} onClick={generate}>
        生成分享图
      </button>
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/screens/NameScreen.tsx
git commit -m "feat: add NameScreen"
```

---

## Task 14: exportElementImage 库（TDD）

**Files:**
- Create: `src/lib/exportElementImage.ts`, `src/lib/exportElementImage.test.ts`

- [ ] **Step 1: 写失败测试（mock html2canvas）**

Create `src/lib/exportElementImage.test.ts`:
```ts
import { describe, it, expect, vi } from 'vitest'
import { exportElementImage } from './exportElementImage'

vi.mock('html2canvas', () => ({
  default: vi.fn(() => Promise.resolve({ toDataURL: () => 'data:image/png;base64,xxx' })),
}))

describe('exportElementImage', () => {
  it('调用 onLoading 与 onDone，并触发下载', async () => {
    const onLoading = vi.fn()
    const onDone = vi.fn()
    const el = document.createElement('div')
    const createObjectURL = vi.fn(() => 'blob:url')
    const revokeObjectURL = vi.fn()
    Object.defineProperty(globalThis, 'URL', { value: { createObjectURL, revokeObjectURL }, writable: true })
    const clickSpy = vi.fn()
    vi.spyOn(document, 'createElement').mockImplementation(((tag: string) => {
      const node = { tag, click: clickSpy, href: '', download: '', } as any
      return tag === 'a' ? node : el
    }) as any)

    await exportElementImage(el, 'gufeng.png', { onLoading, onDone })

    expect(onLoading).toHaveBeenCalled()
    expect(clickSpy).toHaveBeenCalled()
    expect(onDone).toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: 运行确认失败**

Run: `npx vitest run src/lib/exportElementImage.test.ts`
Expected: FAIL

- [ ] **Step 3: 写实现**

Create `src/lib/exportElementImage.ts`:
```ts
import html2canvas from 'html2canvas'

interface Callbacks {
  onLoading?: () => void
  onDone?: () => void
}

export async function exportElementImage(
  element: HTMLElement,
  filename: string,
  cbs: Callbacks = {},
): Promise<void> {
  cbs.onLoading?.()
  try {
    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: '#f5efe0',
      scale: 2,
    })
    const dataUrl = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = filename
    link.click()
  } finally {
    cbs.onDone?.()
  }
}
```

- [ ] **Step 4: 运行确认通过**

Run: `npx vitest run src/lib/exportElementImage.test.ts`
Expected: PASS

- [ ] **Step 5: 提交**

```bash
git add src/lib/exportElementImage.ts src/lib/exportElementImage.test.ts
git commit -m "feat: add exportElementImage (html2canvas + download)"
```

---

## Task 15: ResultScreen

**Files:**
- Create: `src/screens/ResultScreen.tsx`

- [ ] **Step 1: 写实现（十年长卷 + 保存为图片 + loading）**

Create `src/screens/ResultScreen.tsx`:
```tsx
import { useRef, useState } from 'react'
import { Game } from '../state/useGame'
import { YEARS } from '../types'
import CoverImage from '../components/CoverImage'
import QrCode from '../components/QrCode'
import { exportElementImage } from '../lib/exportElementImage'

interface Props {
  game: Game
}
export default function ResultScreen({ game }: Props) {
  const { state, songs } = game
  const scrollRef = useRef<HTMLDivElement>(null)
  const [saving, setSaving] = useState(false)

  const onSave = () => {
    if (!scrollRef.current) return
    exportElementImage(scrollRef.current, 'gufeng-ten-years.png', {
      onLoading: () => setSaving(true),
      onDone: () => setSaving(false),
    })
  }

  return (
    <div className="app-frame">
      <div className="scroll" ref={scrollRef}>
        <div className="head">
          <div className="circlename">{state.circleName}</div>
          <div className="de">的</div>
          <div className="sub">古风十年</div>
        </div>
        <div className="divider"><span className="ln" /><span className="mark">❖</span><span className="ln" /></div>
        <div className="blocks">
          {YEARS.map((y) => {
            const idx = state.selections[y]
            const song = idx !== undefined ? songs[String(y)]?.[idx] : undefined
            if (!song) return null
            return (
              <div className="block" key={y}>
                <CoverImage src={song.cover} alt={`${song.title} 封面`} className="cover" />
                <div>
                  <div className="yr">{y}</div>
                  <div className="t">{song.title}</div>
                  <div className="a">{song.artist}</div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="qr-row">
          <span className="txt">分享我的古风十年</span>
          <QrCode text={window.location.href} />
        </div>
      </div>
      <button className="btn-cinnabar save" onClick={onSave} disabled={saving}>保存为图片</button>
      {saving && <div className="loading-overlay">生成中…</div>}
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/screens/ResultScreen.tsx
git commit -m "feat: add ResultScreen (long scroll + save image + loading)"
```

---

## Task 16: App 接线

**Files:**
- Modify: `src/App.tsx`

- [ ] **Step 1: 写 App 根据 screen 渲染**

Replace `src/App.tsx`:
```tsx
import { useGame } from './state/useGame'
import HomeScreen from './screens/HomeScreen'
import SelectScreen from './screens/SelectScreen'
import NameScreen from './screens/NameScreen'
import ResultScreen from './screens/ResultScreen'

export default function App() {
  const game = useGame()
  return (
    <div className="app-frame">
      {game.state.screen === 'home' && <HomeScreen onStart={game.start} />}
      {game.state.screen === 'select' && <SelectScreen game={game} />}
      {game.state.screen === 'name' && <NameScreen game={game} />}
      {game.state.screen === 'result' && <ResultScreen game={game} />}
    </div>
  )
}
```

- [ ] **Step 2: 跑全部测试**

Run: `npx vitest run`
Expected: PASS（所有测试）

- [ ] **Step 3: 提交**

```bash
git add src/App.tsx
git commit -m "feat: wire App screens via useGame"
```

---

## Task 17: 全流程手测 + html2canvas CORS 验证

**Files:** 无（验证任务）

- [ ] **Step 1: 起服**

Run: `npm run dev`

- [ ] **Step 2: 浏览器手测完整流程**

打开本地 URL，依次：
1. 首页点「开始」→ 2015 选歌页
2. 点一张歌曲卡 → 出现「准」印章、底部条显示歌名—歌手
3. 点「▶播放」→ 新标签打开（mock 为 # 不跳转，确认不触发选中即可）
4. 点「下一年」→ 翻到 2016；重复选歌直至 2025
5. 在年份轴点回 2017 → 原选中保留 → 改选 → 覆盖
6. 2025 选歌后点「完成」→ 输入圈名页
7. 空圈名时按钮禁用；输入「青崖」→ 点「生成分享图」→ 展示页
8. 检查长卷：三行标题（青崖 / 的 / 古风十年）、11 个矩形块（图左+年份+歌名+歌手）、底部「分享我的古风十年」+二维码
9. 点「保存为图片」→ loading 蒙层 → 下载 PNG

- [ ] **Step 3: 验证 html2canvas 封面是否空白（关键风险）**

打开下载的 PNG，检查 11 张封面是否正常显示（mock 用 picsum，CORS 友好，应正常）。
- 若封面空白 → 触发回退方案：把 mock `cover` 改为本地 SVG 占位图（放 `public/covers/`，`cover` 用 `/covers/x.svg`），重测。

- [ ] **Step 4: 移动端竖屏与 PC 窄版布局检查**

用浏览器设备模拟（375 宽）确认：年份轴可横滑、卡片两列、底部条固定；PC 下 `.app-frame` 居中窄版。

- [ ] **Step 5: 最终提交**

```bash
git add -A
git commit -m "chore: verify full flow and html2canvas capture"
```

---

## 自检（writing-plans self-review）

- **Spec 覆盖**：首页(4.1→T11)、选歌页(4.2→T8/7/9/12)、输入圈名页(4.3→T13)、展示页(4.4→T15)、数据模型(3→T2)、状态(3.2→T3)、视觉(5→theme.css T1)、CORS(6.1→CoverImage T5 + 手测 T17)、loading(6.2→T14/15)、校验(6.3→T3/9/13)、二维码(6.4→T10)、测试(7→各 TDD + T17)。✅ 无遗漏。
- **占位符扫描**：无 TBD/TODO；每步含可执行代码或命令。✅
- **类型一致性**：`Selections = Partial<Record<Year,number>>` 贯穿 T2/T3/T8/T12；`Game` 类型 T4 定义后被 T12/13/15 引用；`Song` 字段 title/artist/cover/preview 在 T2/T7/T15 一致。✅
