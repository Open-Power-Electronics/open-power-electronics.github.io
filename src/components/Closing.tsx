import { PLATFORMS } from "@/content/site.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import { closingCopy } from "@/i18n/content.ts"
import { DownloadActions } from "./DownloadActions.tsx"

export function Closing({ version }: { version?: string }) {
  const { t } = useI18n()
  const c = t.closing
  const { line1, power, between, engineer } = closingCopy

  return (
    <section className="closing-banner border-t border-line">
      <div className="container-page closing-copy relative flex flex-col items-center text-center">
        <h2 lang="en" data-reveal className="display closing-title">
          <span className="mb-[0.26em] block text-[0.68em] font-semibold text-ink-2">{line1}</span>{" "}
          <span className="block">
            <strong className="font-extrabold text-green-hover">{power}</strong>
            <span className="text-[0.88em] font-bold text-ink-2">{between}</span>
            <strong className="font-extrabold text-green-hover">{engineer}</strong>
          </span>
        </h2>
        <div data-reveal className="mt-7 max-w-full">
          <DownloadActions version={version} />
        </div>
        <p data-reveal className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[12px] text-muted">
          <span className="tracking-[0.06em] uppercase">{c.platformsLabel}</span>
          {PLATFORMS.map((platform) => (
            <span key={platform} className="flex items-center gap-3 text-ink-2">
              <span aria-hidden="true" className="size-1 rounded-full bg-faint" />
              {platform}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
