/** The contract every WebLab Arcade game follows, so the website can treat all games the same way. */
export type GameState = 'ready' | 'playing' | 'paused' | 'over'

export interface GameOptions {
  /** Interface language. Default: the page's <html lang>, Albanian unless it is English. */
  locale?: 'sq' | 'en'
  /** Where the "Games" button leads. Leave out (with onExit) to hide the button. */
  gamesUrl?: string
  /** Called instead of following gamesUrl, e.g. to use the site's router. */
  onExit?: () => void
  /** Give the game keyboard focus on load, so SPACE starts it. Only for a dedicated game page. */
  autoFocus?: boolean
  /** Show the SQ / EN switch on the start screen. */
  languageSwitch?: boolean
  /** Address used by the share button. Default: the current page. */
  shareUrl?: string
  onStateChange?: (state: GameState) => void
  onGameOver?: (result: { score: number; best: number; isRecord: boolean }) => void
}

export interface GameHandle {
  readonly state: GameState
  /** Starts a run (or a new one). */
  start(): void
  pause(): void
  resume(): void
  setMuted(muted: boolean): void
  /** Stops everything, removes every listener and empties the container. */
  destroy(): void
}

export type CreateGame = (container: HTMLElement, options?: GameOptions) => GameHandle

export declare const createGame: CreateGame
export default createGame
