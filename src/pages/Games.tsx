import { Link } from '../components/ui/LocaleLink'
import { PageIntro, Section } from '../components/ui/Section'
import { games } from '../data/games'
import { useI18n } from '../i18n'
import { routes } from '../routes'

export default function Games() {
  const { t, locale } = useI18n()
  const g = t.gamesPage
  return (
    <>
      <PageIntro label={g.label} title={g.title} text={g.text} />
      <Section tone="white">
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <li key={game.slug}>
              <Link to={routes.game(game.slug)} className="group block">
                <img src={game.cover} alt="" width="1200" height="675" loading="lazy" className="block w-full border border-line" />
                <h2 className="text-h3 mt-5 group-hover:text-accent">{game.title}</h2>
                <p className="mt-2 text-[0.98rem] text-muted">{game.text[locale]}</p>
                <span className="mt-4 inline-block font-semibold underline decoration-ink/30 underline-offset-[5px] group-hover:decoration-accent">{g.play}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
