import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { GITHUB_ORG_URL, NAV_LINKS, POWER_PELICAN_MARK } from "@/content/site.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import { foundations, type Foundation } from "@/i18n/content.ts"
import { BrandLink, GithubMark, Wordmark } from "./primitives.tsx"

const researchGroupLinks = [
  { id: "talentLab", href: "https://ai4s.lab.westlake.edu.cn/" },
  { id: "tueEes", href: "https://www.tue.nl/en/research/research-groups/electrical-energy-systems/" },
] as const

function Foundations() {
  const { t } = useI18n()
  const [tooltip, setTooltip] = useState<Foundation | null>(null)

  return (
    <section aria-labelledby="foundations-title" className="mt-6 text-center text-line-strong lg:mt-7">
      <h2 id="foundations-title" className="flex items-center gap-5 text-xs font-medium tracking-[0.08em] text-faint">
        <span aria-hidden="true" className="h-px flex-1 bg-white/20" />
        {t.footer.foundations}
        <span aria-hidden="true" className="h-px flex-1 bg-white/20" />
      </h2>
      <div className="mx-auto mt-5 grid max-w-[35rem] grid-cols-7">
        {foundations.map(({ name, icon }) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setTooltip(name)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setTooltip(null)
            }}
            onFocus={() => setTooltip(name)}
            onBlur={() => setTooltip(null)}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true })
              setTooltip(name)
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setTooltip(null)
            }}
            className="foundation-button"
          >
            <span className="foundation-icon" style={{ maskImage: `url(${icon})` }} aria-hidden="true" />
            {tooltip === name && (
              <span aria-hidden="true" className="pointer-events-none absolute bottom-[calc(100%-0.25rem)] z-10 rounded-md bg-white px-2 py-0.5 text-xs whitespace-nowrap text-ink">
                {name}
              </span>
            )}
          </button>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-black text-white">
      <div className="container-page py-8">
        <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-2 lg:items-start">
            <Wordmark className="[&>span]:text-white" />
            <p className="text-[13px] text-faint">{t.footer.license}</p>
          </div>
          <div className="flex w-full flex-col items-center gap-3 sm:gap-1 lg:w-auto lg:items-end">
            <nav
              aria-label={t.nav.footerLabel}
              className="grid w-full max-w-sm grid-cols-3 text-sm font-medium text-line sm:flex sm:max-w-none sm:justify-center sm:gap-x-6 lg:justify-end"
            >
              {NAV_LINKS.map(({ id, href }) => id === "powerPelican" ? (
                <BrandLink key={id} href={href} label={t.nav[id]} icon={POWER_PELICAN_MARK} />
              ) : (
                <a key={id} href={href} className="flex min-h-10 items-center justify-center transition-colors hover:text-green sm:min-h-8">
                  {t.nav[id]}
                </a>
              ))}
              <a href={GITHUB_ORG_URL} className="col-span-3 flex min-h-10 items-center justify-center gap-1.5 transition-colors hover:text-green sm:min-h-8">
                <GithubMark className="size-3.5" />
                {t.nav.github}
              </a>
            </nav>
            <ul role="list" className="flex flex-col items-center gap-x-6 sm:flex-row">
              {researchGroupLinks.map(({ id, href }) => (
                <li key={id}>
                  <a href={href} className="flex min-h-9 items-center gap-1.5 text-[13px] font-medium text-green underline-offset-4 hover:underline sm:min-h-8">
                    {t.footer[id]}
                    <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Foundations />
      </div>
    </footer>
  )
}
