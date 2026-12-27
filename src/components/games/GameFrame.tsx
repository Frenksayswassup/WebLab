import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Game } from '../../data/games'
import { useI18n } from '../../i18n'
import { routes } from '../../routes'

/** Runs an arcade game inside the page: loads it on open, removes it completely on leave. */
export function GameFrame({ game }: { game: Game }) {
  const box = useRef<HTMLDivElement>(null)
  const { locale, path } = useI18n()
  const navigate = useNavigate()
  const exit = useRef(() => {})
  useEffect(() => {
    exit.current = () => void navigate(path(routes.games))
  })

  useEffect(() => {
    let handle: { destroy(): void } | null = null
    let left = false
    void game.load().then(({ createGame }) => {
      if (left || !box.current) return
      handle = createGame(box.current, { locale, autoFocus: true, onExit: () => exit.current() })
    })
    return () => {
      left = true
      handle?.destroy()
    }
  }, [game, locale])

  return <div ref={box} className="h-[min(78svh,680px)] w-full overflow-hidden bg-accent" />
}
