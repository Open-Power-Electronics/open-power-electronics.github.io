import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Download, X } from "lucide-react"
import { OPENPE_RELEASES_URL, type Platform } from "@/content/site.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import type { AppReleaseStats } from "@/lib/github.ts"
import { detectPlatform } from "@/lib/platform.ts"
import { InstallerPicker } from "./InstallerPicker.tsx"
import { GithubMark } from "./primitives.tsx"

export function DownloadDialog({ release, onClose }: { release?: AppReleaseStats; onClose: () => void }) {
  const { t: { downloadDialog: copy } } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  const [platform, setPlatform] = useState<Platform["name"] | null>()
  const [choice, setChoice] = useState<string>()
  const installers = release?.installers ?? []
  const matched = installers.find((item) => item.platform.name === platform)
  const selected = choice ? installers.find((item) => item.name === choice) : matched
  const loading = release === undefined || platform === undefined

  useEffect(() => {
    dialog.current?.showModal()
    void detectPlatform(navigator).then(setPlatform)
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="download-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto w-[min(22.25rem,100%-2rem)] max-w-none rounded-[18px] bg-white text-ink shadow-2xl backdrop:bg-ink/35 backdrop:backdrop-blur-[5px]"
    >
      <div className="px-5 pt-4.5 pb-3">
        <div className="mb-4 flex items-center gap-2">
          <img src="/brand/openpe-mark.svg" width={24} height={24} alt="" />
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <h2 id="download-title" className="heading text-lg font-semibold">{copy.title}</h2>
            {release?.version && (
              <span className="truncate font-mono text-xs text-body" title={release.version}>{release.version}</span>
            )}
          </div>
          <button
            type="button"
            aria-label={copy.close}
            onClick={() => dialog.current?.close()}
            className="-me-2 ms-auto grid size-8 shrink-0 place-items-center rounded-full text-body hover:bg-ink/5 hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div role="status" className="text-sm leading-relaxed text-body">
          {loading ? copy.loading : !installers.length ? copy.unavailable : null}
        </div>
        {!loading && installers.length > 0 && (
          <>
            <InstallerPicker installers={installers} selected={selected} onSelect={setChoice} />
            {selected?.platform.name === "Linux" && <p className="mt-2 text-xs text-body">{copy.linuxRequirement}</p>}
            <a
              href={selected?.url}
              aria-disabled={!selected}
              download={selected?.name}
              className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-hover text-[15px] font-semibold text-on-green hover:shadow-sm aria-disabled:cursor-not-allowed aria-disabled:bg-line aria-disabled:text-body"
            >
              <Download aria-hidden="true" className="size-[17px]" />
              {copy.confirm}
            </a>
          </>
        )}
        <a
          href={OPENPE_RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-1.5 flex min-h-9.5 w-fit items-center justify-center gap-1.5 text-[13px] font-medium text-body hover:text-green-deep pointer-coarse:min-h-11"
        >
          <GithubMark className="size-3.5" />
          {copy.releases}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
    </dialog>
  )
}
