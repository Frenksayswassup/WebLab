import { useParams } from 'react-router-dom'
import { GameFrame } from '../components/games/GameFrame'
import { TextLink } from '../components/ui/Button'
import { getGame } from '../data/games'
import { useI18n } from '../i18n'
import { routes } from '../routes'
import NotFound from './NotFound'

export default function GamePage() {
  const { slug } = useParams()
  const { t, locale } = useI18n()
  const game = getGame(slug)
  if (!game) return <NotFound />
  return (
    <section className="pb-16 pt-[72px]">
      <GameFrame key={game.slug} game={game} />
      <div className="wrap pt-10">
        <h1 className="text-h2">{game.title}</h1>
        <p className="mb-6 mt-3 max-w-2xl text-muted">{game.text[locale]}</p>
        <TextLink to={routes.games}>{t.gamesPage.all}</TextLink>
      </div>
    </section>
  )
}
