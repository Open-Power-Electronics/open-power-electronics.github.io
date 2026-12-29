import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { Check, ChevronDown, Monitor } from "lucide-react"
import { useI18n } from "@/i18n/I18nContext.tsx"
import type { Installer } from "@/lib/github.ts"
import { cn } from "@/lib/utils.ts"

function InstallerLabel({ installer }: { installer: Installer }) {
  const { t } = useI18n()
  const system = installer.name.endsWith(".deb") ? t.downloadDialog.debian : installer.platform.name
  return (
    <>
      <span className="font-medium">{system}</span>
      <span className="font-mono text-xs text-body">{installer.platform.arch}</span>
    </>
  )
}

type Props = {
  installers: Installer[]
  selected?: Installer
  onSelect: (name: string) => void
}

export function InstallerPicker({ installers, selected, onSelect }: Props) {
  const { t: { downloadDialog: copy } } = useI18n()
  const id = useId()
  const picker = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const open = active !== null
  const initial = selected ? installers.indexOf(selected) : 0

  useEffect(() => {
    if (!open) return
    // Collapsing on blur would move the download link between pointer down and click.
    function dismiss(event: MouseEvent) {
      if (event.target instanceof Node && !picker.current?.contains(event.target)) setActive(null)
    }
    document.addEventListener("click", dismiss)
    return () => document.removeEventListener("click", dismiss)
  }, [open])

  useEffect(() => {
    if (active !== null) list.current?.children[active]?.scrollIntoView({ block: "nearest", behavior: "instant" })
  }, [active])

  function choose(index: number) {
    onSelect(installers[index].name)
    setActive(null)
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    const last = installers.length - 1
    switch (event.key) {
      case "Tab":
        setActive(null)
        return
      case "Enter":
      case " ":
        if (!open) return
        choose(active)
        break
      case "Escape":
        if (!open) return
        setActive(null)
        break
      case "ArrowDown":
        setActive(open ? Math.min(active + 1, last) : initial)
        break
      case "ArrowUp":
        setActive(open ? Math.max(active - 1, 0) : selected ? initial : last)
        break
      case "Home":
        setActive(0)
        break
      case "End":
        setActive(last)
        break
      default:
        return
    }
    event.preventDefault()
  }

  return (
    <div ref={picker} className={cn(
      "group rounded-xl border bg-white text-sm text-ink transition-colors motion-reduce:transition-none",
      open ? "border-green-hover/60 shadow-sm" : "border-line-strong hover:border-green-hover",
    )}>
      <button
        type="button"
        role="combobox"
        aria-label={copy.choose}
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onKeyDown={navigate}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true })
          setActive(open ? null : initial)
        }}
        className="flex min-h-11 w-full items-center gap-2 rounded-[11px] px-3 text-start focus-visible:outline-1 focus-visible:outline-offset-1"
      >
        <Monitor className="me-0.5 size-4 text-green-deep" aria-hidden="true" />
        {selected ? <InstallerLabel installer={selected} /> : copy.choose}
        <ChevronDown aria-hidden="true" className={cn("ms-auto size-3.5 text-body", open && "rotate-180")} />
      </button>
      <ul
        id={id}
        ref={list}
        hidden={!open}
        role="listbox"
        aria-label={copy.choose}
        onMouseDown={(event) => event.preventDefault()}
        className="border-t border-line p-1"
      >
        {installers.map((item, index) => (
          <li
            key={item.name}
            id={`${id}-${index}`}
            role="option"
            aria-selected={item === selected}
            onClick={() => choose(index)}
            className={cn(
              "flex min-h-9.5 cursor-pointer items-center gap-2 rounded-lg px-2 pointer-coarse:min-h-11",
              item === selected ? "bg-mint text-green-deep" : "hover:bg-ink/5",
              index === active && "group-has-[:focus-visible]:ring-1 group-has-[:focus-visible]:ring-green-hover",
            )}
          >
            <span className="me-0.5 size-4">{item === selected && <Check aria-hidden="true" className="size-4" />}</span>
            <InstallerLabel installer={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}
