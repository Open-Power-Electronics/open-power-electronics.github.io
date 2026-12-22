import type { Prose } from "@/i18n/content.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import { Clip } from "./Clip.tsx"
import { ChapterSection, Phrases, SectionHeader } from "./primitives.tsx"
import { PluginDemo } from "./PluginDemo.tsx"

// Artwork comes from OpenPE's PluginLogo in light mode, keyed by the plugin ID before @openpe.
function PluginInfo({ icon, name, body }: { icon: string; name: string; body: Prose }) {
  return (
    <>
      <img src={`/plugins/${icon}.svg`} alt="" width={28} height={28} loading="lazy" className="-mt-1 shrink-0" />
      <div>
        <h3 className="font-semibold leading-tight text-ink">{name}</h3>
        <p className="mt-1 text-sm leading-snug text-pretty text-body md:text-[0.9375rem]"><Phrases>{body}</Phrases></p>
      </div>
    </>
  )
}

export function Plugins() {
  const { t } = useI18n()
  const p = t.plugins
  const previews = [
    { ...p.thermal, icon: "pcb-thermal", clip: "thermal" },
    { ...p.parasitics, icon: "layout-parasitics", clip: "parasitics" },
  ] as const
  const entries = [
    { ...p.spice, icon: "spice-simulation" },
    { ...p.pulsim, icon: "power-simulation" },
    { ...p.powerIntegrity, icon: "power-integrity" },
    { ...p.emc, icon: "emc-analysis" },
    { ...p.skill, icon: "ai-pcb-layout" },
  ]

  return (
    <ChapterSection chapter="plugins" className="bg-white">
      <div className="container-page">
        <SectionHeader chapter="plugins" title={p.title} lede={p.lede} />
        <div className="chapter-content grid gap-4 sm:grid-cols-2" data-scroll-stage="">
          {previews.map(({ clip, ...plugin }) => (
            <figure key={clip} className="window plugin-preview">
              <Clip name={clip} label={plugin.name} />
              <figcaption className="flex items-start gap-2.5 border-t border-line px-4 py-3">
                <PluginInfo {...plugin} />
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 xl:gap-6">
          {entries.map((plugin) => (
            <li key={plugin.icon} className="flex items-start gap-2.5 border-t border-line pt-3">
              <PluginInfo {...plugin} />
            </li>
          ))}
        </ul>
        <PluginDemo />
      </div>
    </ChapterSection>
  )
}
