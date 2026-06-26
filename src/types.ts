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
