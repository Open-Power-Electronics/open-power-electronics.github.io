import { GITHUB_ORG_URL, OPENPE_RELEASES_URL, OPENPE_REPO_URL, PLATFORMS, type Platform } from "../content/site.ts"

const repositoryApi = `https://api.github.com/repos${new URL(OPENPE_REPO_URL).pathname}`
const organizationReposApi = `https://api.github.com/orgs${new URL(GITHUB_ORG_URL).pathname}/repos`
// Solver artifacts share the Releases tab. Desktop releases use v-prefixed version tags.
const appVersionTag = /^v\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?(?:\+[a-zA-Z0-9.-]+)?$/

const appInstaller = /^openpe[-_].*\.(?:exe|dmg|appimage|deb)$/i

type Release = {
  draft?: unknown
  tag_name?: unknown
  published_at?: unknown
  assets?: unknown
}

export type AppReleaseStats = {
  version?: string
  downloads?: number
  installers?: Installer[]
}

export type Installer = {
  platform: Platform
  name: string
  url: string
}

function getInstallers(tag: string, assets: unknown): Installer[] {
  if (!Array.isArray(assets)) return []
  const version = tag.slice(1)
  const names = {
    Windows: [`OpenPE-${version}-x64.exe`],
    macOS: [`OpenPE-${version}-arm64.dmg`],
    Linux: [`OpenPE-${version}.AppImage`, `openpe_${version}_amd64.deb`],
  }
  const installers: Installer[] = []
  for (const platform of PLATFORMS) {
    for (const name of names[platform.name]) {
      if (!assets.some((item) => item?.name === name)) continue
      installers.push({
        platform,
        name,
        url: `${OPENPE_RELEASES_URL}/download/${encodeURIComponent(tag)}/${encodeURIComponent(name)}`,
      })
    }
  }
  return installers
}

function countInstallerDownloads(assets: unknown): number | undefined {
  if (!Array.isArray(assets)) return undefined
  let total = 0
  for (const asset of assets) {
    if (typeof asset?.name !== "string") return undefined
    if (!appInstaller.test(asset.name)) continue
    const count = asset.download_count
    if (!Number.isSafeInteger(count) || count < 0) return undefined
    total += count
  }
  return total
}

async function requestGitHub(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } })
  if (!response.ok) throw new Error(`GitHub request failed (${response.status})`)
  return response
}

export async function getOrganizationStars(signal: AbortSignal): Promise<number> {
  let total = 0
  for (let page = 1; ; page++) {
    const response = await requestGitHub(`${organizationReposApi}?type=public&per_page=100&page=${page}`, signal)
    const repositories: unknown = await response.json()
    if (!Array.isArray(repositories)) throw new Error("GitHub returned an invalid repository list")

    for (const repository of repositories as ({ stargazers_count?: unknown } | null)[]) {
      const count = repository?.stargazers_count
      if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 0)
        throw new Error("GitHub returned an invalid star count")
      total += count
    }
    if (!Number.isSafeInteger(total)) throw new Error("GitHub star total exceeds the supported range")
    if (!response.headers.get("link")?.includes('rel="next"')) return total
  }
}

export async function getAppReleaseStats(signal: AbortSignal): Promise<AppReleaseStats> {
  let newestTag: string | undefined
  let installers: Installer[] = []
  let newestPublishedAt = -Infinity
  let downloads: number | undefined = 0

  for (let page = 1; ; page++) {
    const response = await requestGitHub(`${repositoryApi}/releases?per_page=100&page=${page}`, signal)
    const releases: unknown = await response.json()
    if (!Array.isArray(releases)) throw new Error("GitHub returned an invalid release list")

    for (const release of releases as (Release | null)[]) {
      if (release?.draft !== false) continue
      const { tag_name: tag, published_at: publishedAt } = release
      if (typeof tag !== "string" || !appVersionTag.test(tag) || typeof publishedAt !== "string") continue

      const timestamp = Date.parse(publishedAt)
      if (!Number.isFinite(timestamp)) continue
      if (downloads !== undefined) {
        const count = countInstallerDownloads(release.assets)
        downloads = count === undefined ? undefined : downloads + count
      }
      if (timestamp > newestPublishedAt) {
        newestTag = tag
        installers = getInstallers(tag, release.assets)
        newestPublishedAt = timestamp
      }
    }

    if (!response.headers.get("link")?.includes('rel="next"')) {
      return { version: newestTag, installers, downloads: newestTag && Number.isSafeInteger(downloads) ? downloads : undefined }
    }
  }
}
