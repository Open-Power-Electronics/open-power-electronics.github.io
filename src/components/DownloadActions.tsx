import { Download } from "lucide-react"
import { OPENPE_REPO_URL } from "@/content/site.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import { GithubMark } from "./primitives.tsx"

export type DownloadProps = { version?: string; onDownload: () => void }

export function DownloadActions({ version, onDownload }: DownloadProps) {
  const { t } = useI18n()

  return (
    <div className="download-actions">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onDownload}
        className="download-button inline-flex min-h-12 min-w-0 items-center gap-[7px] rounded-full bg-green-hover px-4 text-[15px] font-semibold whitespace-nowrap text-on-green transition-shadow hover:shadow-sm motion-reduce:transition-none"
      >
        <Download className="size-[17px] shrink-0" aria-hidden="true" />
        {t.hero.download}
        {version && (
          <span
            className="download-version max-w-28 truncate border-s border-on-green/30 ps-2.5 font-mono text-[13px] font-medium tabular-nums"
            title={version}
          >
            <span className="sr-only">{t.hero.latestRelease} </span>
            {version}
          </span>
        )}
      </button>
      <a
        href={OPENPE_REPO_URL}
        className="download-source group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-ink-2 underline-offset-4 transition-colors hover:text-green-deep motion-reduce:transition-none"
      >
        <GithubMark className="size-4 shrink-0 text-green-hover" />
        <span className="group-hover:underline">{t.hero.openSource}</span>
      </a>
    </div>
  )
}
