import { useState, type CSSProperties } from "react"
import { CircuitBoard, createLucideIcon } from "lucide-react"
import { WORKFLOW_CLIP_SIZE } from "@/content/site.ts"
import { useI18n } from "@/i18n/I18nContext.tsx"
import { Clip } from "./Clip.tsx"
import { ChapterSection, Phrases, SectionHeader } from "./primitives.tsx"

// Match the OpenPE editor and the film chapter rail.
const SchematicIcon = createLucideIcon("Schematic", [
  ["path", { d: "M5 3h8v6H5z", key: "resistor" }],
  ["path", { d: "M2 6h3m8 0h9m-4 0v6m-4 0h8m-8 4h8m-4 0v4", key: "circuit" }],
  ["path", { d: "M14 20h8l-4 3Z", key: "ground" }],
])

const AssemblyIcon = createLucideIcon("Assembly", [
  ["path", { d: "m5 5.5 7-3.5 7 3.5L12 9Z", key: "top" }],
  ["path", { d: "M5 5.5v5l7 3.5 7-3.5v-5M12 9v5", key: "body" }],
  ["path", { d: "m6 14-4 2 10 5 10-5-4-2", key: "board" }],
])

const workflowSteps = [
  { clip: "spice", icon: SchematicIcon },
  { clip: "layout", icon: CircuitBoard },
  { clip: "case", icon: AssemblyIcon },
] as const

export function Workflow() {
  const { t } = useI18n()
  const w = t.workflow
  const [active, setActive] = useState(0)

  return (
    <ChapterSection chapter="workflow" className="bg-white">
      <div className="container-page">
        <SectionHeader chapter="workflow" title={w.title} lede={w.lede} />
        <div
          className="chapter-content workflow-media"
          style={{ "--workflow-aspect": WORKFLOW_CLIP_SIZE.width / WORKFLOW_CLIP_SIZE.height } as CSSProperties}
        >
          <div className="workflow-panel">
            {workflowSteps.map(({ clip }, index) => (
              <div key={clip} className="workflow-shot" data-active={active === index || undefined} aria-hidden={active !== index}>
                <Clip name={clip} label={w.steps[index].chapter} active={active === index} />
              </div>
            ))}
          </div>
          <p className="workflow-caption text-pretty" aria-live="polite"><Phrases>{w.steps[active].caption}</Phrases></p>
          <ol className="workflow-controls" aria-label={w.title}>
            {workflowSteps.map(({ clip, icon: Icon }, index) => (
              <li key={clip}>
                <button
                  type="button"
                  aria-current={active === index ? "step" : undefined}
                  onClick={() => setActive(index)}
                >
                  <Icon aria-hidden="true" size={20} strokeWidth={1.65} className="shrink-0" />
                  <span>{w.steps[index].chapter}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </ChapterSection>
  )
}
