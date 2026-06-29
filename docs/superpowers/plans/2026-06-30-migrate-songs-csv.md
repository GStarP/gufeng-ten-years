# 歌曲数据迁移实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 `data/songs.csv` 转换为应用可用的 `src/data/songs.json`，并把年份范围扩展为 2008-2019。

**架构：** 编写一次性 Node 脚本解析 CSV 并按年份分组输出 JSON，随后更新类型定义并清理旧测试。

**Tech Stack:** TypeScript, Node.js, Vitest

---

## 文件变更清单

- **创建：** `scripts/convert-songs.ts` — 读取 CSV、解析、输出 JSON
- **修改：** `src/types.ts` — `Year` 和 `YEARS` 扩展至 2019
- **修改：** `src/data/songs.json` — 替换为 CSV 转换结果
- **删除：** `src/data/songs.test.ts` — 旧数据测试已失效

---

### Task 1: 编写 CSV 转换脚本

**Files:**
- Create: `scripts/convert-songs.ts`

- [ ] **Step 1: 创建转换脚本**

```typescript
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

interface Song {
  title: string
  artist: string
  cover: string
  preview: string
}

type SongMap = Record<string, Song[]>

const csvPath = resolve(process.cwd(), 'data/songs.csv')
const outPath = resolve(process.cwd(), 'src/data/songs.json')

const raw = readFileSync(csvPath, 'utf-8')
const lines = raw.split(/\r?\n/).filter((line) => line.trim() !== '')

const header = lines.shift()
if (!header) {
  throw new Error('CSV is empty')
}

const map: SongMap = {}

for (const line of lines) {
  const parts = line.split(',').map((s) => s.trim())
  if (parts.length < 5) continue

  const [title, artist, year, cover, preview] = parts
  if (!title || !artist || !year || !cover || !preview) continue

  if (!map[year]) {
    map[year] = []
  }

  map[year].push({ title, artist, cover, preview })
}

writeFileSync(outPath, JSON.stringify(map, null, 2) + '\n', 'utf-8')
console.log(`Wrote ${Object.keys(map).length} years to ${outPath}`)
```

- [ ] **Step 2: 注册脚本到 package.json**

修改 `package.json` 的 `scripts` 部分：

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "oxlint",
  "preview": "vite preview",
  "test": "vitest",
  "test:ui": "vitest --ui",
  "convert:songs": "tsx scripts/convert-songs.ts"
}
```

- [ ] **Step 3: 安装 tsx（如未安装）**

Run: `npm install -D tsx`
Expected: `package.json` devDependencies 中出现 `tsx`

- [ ] **Step 4: 运行脚本并检查输出**

Run: `npm run convert:songs`
Expected: 终端输出 `Wrote 12 years to .../src/data/songs.json`

- [ ] **Step 5: 检查生成的 JSON 文件**

Run: `cat src/data/songs.json | head -n 20`
Expected: 第一年为 2008，包含 `故人叹` 等真实数据

- [ ] **Step 6: 提交**

```bash
git add scripts/convert-songs.ts package.json package-lock.json src/data/songs.json
git commit -m "feat: convert data/songs.csv to src/data/songs.json"
```

---

### Task 2: 更新年份类型与常量

**Files:**
- Modify: `src/types.ts`

- [ ] **Step 1: 更新类型定义**

将

```typescript
export type Year = 2008 | 2009 | 2010 | 2011 | 2012 | 2013 | 2014 | 2015 | 2016 | 2017 | 2018;
export const YEARS: Year[] = [2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018];
```

改为

```typescript
export type Year = 2008 | 2009 | 2010 | 2011 | 2012 | 2013 | 2014 | 2015 | 2016 | 2017 | 2018 | 2019;
export const YEARS: Year[] = [2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019];
```

- [ ] **Step 2: 运行类型检查**

Run: `npx tsc -b`
Expected: 无错误

- [ ] **Step 3: 提交**

```bash
git add src/types.ts
git commit -m "feat: extend Year type and YEARS constant to 2019"
```

---

### Task 3: 删除失效测试

**Files:**
- Delete: `src/data/songs.test.ts`

- [ ] **Step 1: 删除文件**

```bash
rm src/data/songs.test.ts
```

- [ ] **Step 2: 运行测试套件确认无残留失败**

Run: `npm run test -- --run`
Expected: 无与 `songs.test.ts` 相关的失败；其余现有测试通过

- [ ] **Step 3: 提交**

```bash
git rm src/data/songs.test.ts
git commit -m "chore: remove obsolete songs.test.ts"
```

---

### Task 4: 运行 lint 与最终验证

- [ ] **Step 1: 运行 lint**

Run: `npm run lint`
Expected: 无错误

- [ ] **Step 2: 运行测试**

Run: `npm run test -- --run`
Expected: 全部通过

- [ ] **Step 3: 运行构建**

Run: `npm run build`
Expected: 构建成功

---

## Self-Review

- [x] Spec coverage: 数据转换、年份扩展、删除测试均已覆盖。
- [x] Placeholder scan: 无 TBD/TODO/泛化描述。
- [x] Type consistency: `Year` 与 `YEARS` 同步扩展，JSON 结构与 `SongMap` 一致。
