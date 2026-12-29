import assert from "node:assert/strict"
import test from "node:test"
import { getAppReleaseStats } from "../src/lib/github.ts"
import { detectPlatform } from "../src/lib/platform.ts"

test("architecture hints take precedence over a reduced user agent", async () => {
  const detect = (platform, architecture, bitness) => detectPlatform({
    userAgent: "Windows NT 10.0; Win64; x64",
    userAgentData: {
      platform,
      getHighEntropyValues: async () => ({ architecture, bitness }),
    },
  })
  assert.equal(await detect("Windows", "x86", "64"), "Windows")
  assert.equal(await detect("Windows", "arm", "64"), null)
  assert.equal(await detect("macOS", "arm", "64"), "macOS")
  assert.equal(await detect("macOS", "x86", "64"), null)
  assert.equal(await detect("Linux", "x86", "64"), "Linux")
  assert.equal(await detect("Linux", "x86", "32"), null)
})

test("legacy signals only select a known desktop architecture", async () => {
  assert.equal(await detectPlatform({ platform: "Win32", userAgent: "Windows NT 10.0; Win64; x64" }), "Windows")
  assert.equal(await detectPlatform({ platform: "Linux x86_64", userAgent: "X11; Linux x86_64" }), "Linux")
  assert.equal(await detectPlatform({ platform: "Linux x86_64", userAgent: "Linux; Android" }), null)
  assert.equal(await detectPlatform({ platform: "Linux aarch64", userAgent: "X11; Linux aarch64" }), null)
  assert.equal(await detectPlatform({ platform: "MacIntel", userAgent: "Macintosh; Intel Mac OS X" }), null)
  assert.equal(await detectPlatform({ platform: "MacIntel", userAgent: "Macintosh; arm64", maxTouchPoints: 5 }), null)
})

test("offer only published packages from the newest desktop release and keep cumulative counts", async (t) => {
  const release = (tag_name, published_at, ...names) => ({
    tag_name, published_at, draft: false,
    assets: names.map((name) => ({ name, download_count: 2 })),
  })
  const pages = [
    [release("solver-v3", "2026-03-01", "OpenPE-3.0.0-x64.exe"),
      release("v1.0.0", "2026-01-01", "OpenPE-1.0.0-x64.exe")],
    [release("v2.0.0", "2026-02-01", "openpe_2.0.0_amd64.deb", "OpenPE-2.0.0.AppImage",
      "OpenPE-2.0.0-arm64.dmg", "OpenPE-2.0.0-x64.exe.sha256"),
      { ...release("v4.0.0", "2026-04-01"), draft: true }],
  ]
  t.mock.method(globalThis, "fetch", async () => Response.json(pages.shift(), {
    headers: pages.length ? { link: '<next>; rel="next"' } : {},
  }))
  const stats = await getAppReleaseStats(new AbortController().signal)
  assert.equal(stats.version, "v2.0.0")
  assert.equal(stats.downloads, 8)
  assert.deepEqual(stats.installers.map((item) => item.platform.name), ["macOS", "Linux", "Linux"])
  assert.deepEqual(stats.installers.map((item) => item.name), [
    "OpenPE-2.0.0-arm64.dmg", "OpenPE-2.0.0.AppImage", "openpe_2.0.0_amd64.deb",
  ])
  assert.equal(stats.installers[0].url, "https://github.com/Open-Power-Electronics/OpenPE/releases/download/v2.0.0/OpenPE-2.0.0-arm64.dmg")
})
