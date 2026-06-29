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
