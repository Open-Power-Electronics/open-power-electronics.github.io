import { useI18n } from "@/i18n/I18nContext.tsx"
import { AgentArchitecture } from "./AgentArchitecture.tsx"
import { ChapterSection, SectionHeader, revealDelay } from "./primitives.tsx"

const providers = [
  { name: "Codex", icon: "/agents/codex.svg" },
  { name: "Claude Code", icon: "/agents/claude-code.svg" },
  { name: "DeepSeek Harness", icon: "/agents/deepseek-harness.svg" },
  { name: "Pi", icon: "/agents/pi.svg" },
  { name: "Antigravity", icon: "/agents/antigravity-color.svg" },
] as const

const tile = "flex min-w-0 items-center justify-center gap-2 rounded-xl border px-2 py-3 text-center text-[14px] font-semibold tracking-[-0.012em] sm:gap-2.5 max-[420px]:flex-col max-[380px]:px-1.5 max-[380px]:text-[13px]"

export function Agents() {
  const { t } = useI18n()
  const { title, lede } = t.agents

  return (
    <ChapterSection chapter="agents" className="bg-white">
      <div id="privacy" className="container-page">
        <SectionHeader chapter="agents" title={title} lede={lede} />
        <AgentArchitecture />
        <ul role="list" className="chapter-content flex flex-wrap justify-center gap-2.5">
          {providers.map((provider, index) => (
            <li
              key={provider.name}
              className={`${tile} basis-[calc((100%-0.625rem)/2)] border-line bg-white text-ink sm:basis-[calc((100%-1.25rem)/3)] lg:flex-1`}
              data-reveal
              style={revealDelay(index * 0.065)}
            >
              <img src={provider.icon} width={22} height={22} alt="" loading="lazy" className="size-[22px] shrink-0 object-contain" />
              <span>{provider.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </ChapterSection>
  )
}
