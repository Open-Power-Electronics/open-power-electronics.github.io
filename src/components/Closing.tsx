import { Download } from "lucide-react"
import { PLATFORMS } from "@/content/site.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import { closingCopy } from "@/i18n/content.ts"
import { DownloadActions, type DownloadProps } from "./DownloadActions.tsx"

export function Closing({ downloads, ...downloadProps }: DownloadProps & { downloads?: number }) {
  const { t, lang } = useI18n()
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
          <DownloadActions {...downloadProps} />
        </div>
        <div data-reveal className="release-details mt-6 flex max-w-full items-center overflow-x-auto whitespace-nowrap text-body">
          <ul role="list" aria-label={t.closing.platformsLabel} className="flex items-baseline">
            {PLATFORMS.map(({ name, arch }) => (
              <li key={name} className="flex items-baseline gap-0.5 min-[22rem]:gap-1 min-[32rem]:gap-1.5">
                <span className="font-medium text-ink-2">{name}</span>
                <span className="font-mono text-[0.88em]">{arch}</span>
              </li>
            ))}
          </ul>
          {downloads !== undefined && (
            <p className="flex items-center gap-1 border-s border-line-strong min-[32rem]:gap-2 min-[32rem]:text-xs">
              <Download aria-hidden="true" className="size-3.5 min-[32rem]:hidden" />
              <span className="max-[32rem]:sr-only">{t.closing.downloads}</span>
              <span className="font-mono text-ink-2 tabular-nums">{new Intl.NumberFormat(lang).format(downloads)}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
