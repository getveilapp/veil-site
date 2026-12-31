"use client";
import type { MouseEvent, ReactNode } from "react";

const API = "https://api.github.com/repos/getveilapp/veil/releases?per_page=30";

type Release = { tag_name: string; draft: boolean; prerelease: boolean; assets: { name: string; browser_download_url: string }[] };

/** Newest file for a platform. macOS: the newest full release with a .dmg.
 *  Windows: also its "-windows" pre-releases, which the release workflow makes. */
export function pick(releases: Release[], platform: "mac" | "windows") {
  const ext = platform === "mac" ? /macos.*\.dmg$/ : /windows.*setup\.exe$/;
  for (const r of releases) {
    if (r.draft || (r.prerelease && !(platform === "windows" && r.tag_name.endsWith("-windows")))) continue;
    const a = r.assets.find((a) => ext.test(a.name));
    if (a) return a.browser_download_url;
  }
}

/** Wraps a download link. On click it asks GitHub for the newest file, so the site never goes stale;
 *  the link's own href (the version this site was built with) is the fallback. GitHub is only
 *  contacted on click, when the visitor is about to download from it anyway. */
export function LatestDownload({ platform, children }: { platform: "mac" | "windows"; children: ReactNode }) {
  async function go(e: MouseEvent<HTMLSpanElement>) {
    const link = (e.target as HTMLElement).closest("a");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    let url = link.href;
    try {
      const res = await fetch(API, { signal: AbortSignal.timeout(3000) });
      url = (res.ok && pick(await res.json(), platform)) || url;
    } catch {}
    location.href = url;
  }
  return <span onClickCapture={go} className="contents">{children}</span>;
}
