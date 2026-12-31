import type { Metadata } from "next";
import { Apple, Monitor, ShieldCheck, Terminal } from "lucide-react";
import { Button, Container, GitHubIcon, PageHero } from "@/components/ui";
import { LatestDownload } from "@/components/latest-download";
import { CONTRIBUTING, MAC_DMG, REPO, VERSION, WIN_EXE } from "@/lib/data";

export const metadata: Metadata = { title: "Download", description: "Get Veil for macOS and Windows. Free and open source, no account required." };

const platforms = [
  { icon: Apple, name: "macOS", req: "macOS 15 Sequoia or later · Apple silicon", file: ".dmg", url: MAC_DMG, id: "mac", shortcut: "⌘⌃⇧4 copies a screenshot" },
  { icon: Monitor, name: "Windows", req: "Windows 10 & 11 · x64", file: "-setup.exe", url: WIN_EXE, id: "windows", shortcut: "Win⇧S or Print Screen" },
];

const steps = [
  ["Install the OCR engine", "brew install tesseract", "Windows: the UB-Mannheim Tesseract installer. (The downloads above bundle it.)"],
  ["Get the code", "git clone https://github.com/getveilapp/veil.git", "Then cd veil/app, make a Python 3.12 venv and run pip install -r requirements.txt."],
  ["Add the language models", "python -m spacy download en_core_web_sm", "Run it again with en_core_web_md. Both run fully offline."],
  ["Start it", "python app.py", "The Veil icon appears in your menu bar or tray. On macOS, allow Input Monitoring when asked."],
  ["Take a screenshot", "⌘⌃⇧4", "On Windows, Win⇧S. Clean? A toast says so. Sensitive? The editor opens with everything blacked out."],
];

export default function Download() {
  return (
    <>
      <PageHero title="Get Veil. It's free." sub={`Version ${VERSION}. Free and open source under MIT. Download the app, or build it yourself from the code on GitHub.`} />
      <Container className="py-24">
        <div className="grid gap-4 md:grid-cols-2">
          {platforms.map((p) => (
            <div key={p.name} className="rounded-xl border border-line bg-card p-8">
              <p.icon className="size-7" />
              <h2 className="mt-6 text-2xl font-medium">{p.name}</h2>
              <p className="mt-1 text-sm text-muted">v{VERSION} · {p.req}</p>
              <p className="mt-4 font-mono text-xs text-muted">Screenshot to clipboard: <span className="text-fg">{p.shortcut}</span></p>
              <div className="mt-8 flex flex-wrap gap-3">
                <LatestDownload platform={p.id as "mac" | "windows"}><Button href={p.url}>Download {p.file}</Button></LatestDownload>
                <Button href={`${REPO}/releases`} variant="ghost"><GitHubIcon className="size-4" /> All releases</Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-line bg-card p-7">
          <h2 className="flex items-center gap-3 text-lg font-medium">
            <ShieldCheck className="size-5 text-muted" /> First launch: the builds aren&apos;t code-signed yet
          </h2>
          <div className="mt-5 grid gap-6 text-sm text-muted md:grid-cols-2">
            <p>
              <span className="font-medium text-fg">macOS.</span> If Veil is blocked, open System Settings → Privacy
              &amp; Security and click <span className="text-fg">Open Anyway</span>.
            </p>
            <p>
              <span className="font-medium text-fg">Windows.</span> If SmartScreen appears, click{" "}
              <span className="text-fg">More info → Run anyway</span>.
            </p>
          </div>
          <p className="mt-5 text-sm text-muted">
            Every release lists SHA-256 checksums in <span className="font-mono text-fg">SHA256SUMS.txt</span>. Code
            signing is on the <a href="/roadmap" className="text-accent hover:underline">roadmap</a>.
          </p>
        </div>

        <h2 id="source" className="mt-24 flex scroll-mt-24 items-center gap-3 text-3xl font-medium tracking-tight">
          <Terminal className="size-6 text-muted" /> Build from source
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Prefer to see what you run? Veil runs from source with Python 3.12 and Tesseract. To build the installers
          yourself, follow <a href={CONTRIBUTING} className="text-accent hover:underline">CONTRIBUTING.md</a>.
        </p>
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {steps.map(([t, cmd, note], i) => (
            <li key={t} className="rounded-xl border border-line bg-card p-6">
              <p className="font-mono text-xs text-accent">Step {i + 1}</p>
              <h3 className="mt-2 text-lg font-medium">{t}</h3>
              <pre className="mt-4 overflow-x-auto rounded bg-black px-4 py-3 font-mono text-sm text-[#e4e2f3]"><code>{cmd}</code></pre>
              <p className="mt-3 text-sm text-muted">{note}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <Button href={REPO} variant="ghost">
            <GitHubIcon /> View the code on GitHub
          </Button>
        </div>
      </Container>
    </>
  );
}
