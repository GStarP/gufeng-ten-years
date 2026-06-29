# 歌曲数据迁移设计

## 背景

`data/songs.csv` 已整理好一批真实古风歌曲数据，需要替换当前应用中的 mock 数据（`src/data/songs.json`），并扩展年份范围到 2019。

## 目标

1. 将 `data/songs.csv` 转换为应用可消费的 `SongMap` 格式。
2. 用转换结果覆盖 `src/data/songs.json`。
3. 将年份类型 `Year` 与常量 `YEARS` 从 2008-2018 扩展为 2008-2019。
4. 删除已失效的 `src/data/songs.test.ts`。

## 数据结构

### CSV 表头

```
歌名, 歌手, 年份, 封面, 链接
```

### 输出格式

保持与现有 `src/data/songs.json` 一致的 `SongMap`：

```json
{
  "2008": [
    {
      "title": "故人叹",
      "artist": "吴琼",
      "cover": "https://p2.music.126.net/...",
      "preview": "https://music.163.com/#/song?id=302891"
    }
  ]
}
```

字段映射：

| CSV 字段 | JSON 字段 |
|----------|-----------|
| 歌名     | title     |
| 歌手     | artist    |
| 年份     | 分组键     |
| 封面     | cover     |
| 链接     | preview   |

## 实施步骤

1. 解析 `data/songs.csv`：按行读取、trim 字段、按年份分组。
2. 生成 `src/data/songs.json`，JSON 缩进 2 空格。
3. 更新 `src/types.ts`：
   - `Year` 加入 `2019`
   - `YEARS` 追加 `2019`
4. 删除 `src/data/songs.test.ts`。

## 数据验证

- 转换后每个年份均至少有一首歌曲。
- 标题、歌手、封面、链接均非空。
- CSV 中歌手字段的 `/` 连接保留原样。

## 范围外

- 不引入运行时 CSV 解析。
- 不改动画、样式或交互流程。
- 不新增测试（按用户要求删除旧测试）。
