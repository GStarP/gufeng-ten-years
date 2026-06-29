import { describe, expect, it } from 'vitest'
import songs from './songs.json'
import { YEARS } from '../types'
import type { SongMap } from '../types'

const songMap = songs as SongMap

describe('songs data', () => {
  it('imports the researched 2008-2018 dataset with eight songs per year', () => {
    expect(YEARS).toEqual([2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018])
    expect(Object.keys(songMap).sort()).toEqual(YEARS.map(String))

    for (const year of YEARS) {
      expect(songMap[String(year)], `${year} song count`).toHaveLength(8)
    }
  })

  it('does not include manually excluded songs', () => {
    const excluded = new Set(['出山', '离人愁', '盗将行', '项羽虞姬'])
    const titles = Object.values(songMap).flat().map((song) => song.title)

    for (const title of excluded) {
      expect(titles).not.toContain(title)
    }
  })
})
