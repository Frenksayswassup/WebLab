import type { Locale } from '../i18n/locale'
import type { CreateGame } from '../games/weblab-run/weblab-run'
import weblabRunCover from '../games/weblab-run/cover.webp'
import weblabFlappyCover from '../games/weblab-flappy/cover.webp'

export interface Game {
  slug: string
  title: string
  cover: string
  text: Record<Locale, string>
  seoTitle: Record<Locale, string>
  /** Downloads the game's code. Called only when its page is opened. */
  load: () => Promise<{ createGame: CreateGame }>
}

/** The WebLab Arcade. To add a game, put its files in src/games/<slug>/ and add one entry here. */
export const games: Game[] = [
  {
    slug: 'weblab-run',
    title: 'WebLab Run',
    cover: weblabRunCover,
    text: {
      sq: 'Vrapo me maskotën e WebLab, kërce mbi pengesat dhe thyej rekordin tënd.',
      en: 'Run with the WebLab mascot, jump the obstacles and beat your own record.',
    },
    seoTitle: { sq: 'WebLab Run: lojë falas online | WebLab', en: 'WebLab Run: Free Online Game | WebLab' },
    load: () => import('../games/weblab-run/weblab-run.js'),
  },
  {
    slug: 'weblab-flappy',
    title: 'WebLab Flappy',
    cover: weblabFlappyCover,
    text: {
      sq: 'Fluturo me maskotën e WebLab mes pengesave dhe thyej rekordin tënd.',
      en: 'Fly the WebLab mascot through the gaps and beat your own record.',
    },
    seoTitle: { sq: 'WebLab Flappy: lojë falas online | WebLab', en: 'WebLab Flappy: Free Online Game | WebLab' },
    load: () => import('../games/weblab-flappy/weblab-flappy.js'),
  },
]
export const getGame = (slug?: string) => games.find((g) => g.slug === slug)
