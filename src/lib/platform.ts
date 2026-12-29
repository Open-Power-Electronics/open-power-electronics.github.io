import type { Platform } from "../content/site.ts"

type Device = Pick<Navigator, "userAgent" | "platform" | "maxTouchPoints"> & {
  userAgentData?: {
    mobile: boolean
    platform: string
    getHighEntropyValues?: (keys: string[]) => Promise<{ architecture?: string; bitness?: string; wow64?: boolean }>
  }
}

export async function detectPlatform(device: Device): Promise<Platform["name"] | null> {
  const { userAgent: ua, userAgentData: hints } = device
  const platform = hints?.platform || device.platform || ua
  if (hints?.mobile || /Android|iPhone|iPad|iPod|Mobile|CrOS|Windows Phone/i.test(ua)) return null
  const windows = /^(?:Win32|Win64|Windows)|\bWindows NT\b/i.test(platform)
  const linux = /\bLinux\b/i.test(platform)
  const mac = /^Mac|Macintosh/i.test(platform)
  if (mac && device.maxTouchPoints > 1) return null
  const cpu = await hints?.getHighEntropyValues?.(["architecture", "bitness", "wow64"]).catch(() => undefined)
  if (cpu?.architecture) {
    if (mac && cpu.architecture === "arm" && cpu.bitness === "64") return "macOS"
    if (cpu.architecture !== "x86" || (cpu.bitness !== "64" && !cpu.wow64)) return null
    return windows ? "Windows" : linux ? "Linux" : null
  }

  // Both Intel and Apple silicon browsers can report MacIntel.
  const identity = `${device.platform} ${ua}`
  if (/arm64|aarch64/i.test(identity)) return mac ? "macOS" : null
  if (!/\b(?:x64|x86_64|amd64|Win64|WOW64)\b/i.test(identity)) return null
  return windows ? "Windows" : linux ? "Linux" : null
}
