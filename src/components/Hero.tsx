import { useI18n } from "@/i18n/I18nContext.tsx"
import { Film } from "./Film.tsx"
import { DownloadActions, type DownloadProps } from "./DownloadActions.tsx"
import { Wordmark } from "./primitives.tsx"

export function Hero(downloadProps: DownloadProps) {
  const { lang, t } = useI18n()
  const workbench = <span className="hero-title-main">{t.hero.titleMain}</span>
  const audience = (
    <span>
      {t.hero.titleFor && `${t.hero.titleFor} `}
      <span className="hero-title-accent">{t.hero.titleDomain}</span>
      {lang === "en" && " "}{t.hero.titleRole}
    </span>
  )

  return (
    <section id="top" className="circuit-field hero-section relative pt-16">
      <div className="container-page hero-layout">
        <div className="hero-copy flex min-w-0 flex-col items-center text-center">
          <Wordmark className="hero-brand rise" />
          <h1 className="display hero-title rise" style={{ animationDelay: "0.12s" }}>
            {lang === "zh" ? <>{audience} {workbench}</> : <>{workbench} {audience}</>}
          </h1>
          <DownloadActions {...downloadProps} />
        </div>
        <div className="hero-film-stage">
          <Film />
        </div>
      </div>
    </section>
  )
}
