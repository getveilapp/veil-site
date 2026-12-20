import type { Metadata } from "next";
import { CloudOff, FileX2, KeyRound, ShieldCheck, TriangleAlert, Eye } from "lucide-react";
import { Button, Container, PageHero } from "@/components/ui";
import { REPO, REPORT_VULN, SECURITY_POLICY } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Security", description: "How Veil protects your screenshots: on-device processing, memory-only originals, blackout by default." };

const guarantees = [
  { icon: CloudOff, t: "No network, no telemetry", d: "OCR, NER and the classifier are local models. Veil makes no API calls with your screenshot or its text, and there are no accounts or telemetry." },
  { icon: FileX2, t: "Originals live in memory only", d: "The unredacted screenshot is never written to disk. OCR is fed through stdin, so there are no temp files." },
  { icon: KeyRound, t: "Blackout is the default", d: "Every finding starts as a solid black box. Opaque fill is the only redaction that can't be reversed." },
  { icon: Eye, t: "You stay in control", d: "Nothing is silently changed. You see every box before anything reaches your clipboard, and Esc keeps the original." },
];

const threats = [
  ["Accidental paste of secrets into chat, tickets or docs", "Mitigated", "Every screenshot is checked before you paste"],
  ["Cloud redaction services seeing your data", "Eliminated", "Nothing leaves the device"],
  ["Deblurring and depixelation attacks", "Mitigated", "Blackout default; blur flagged as not secure"],
  ["Partial-token leaks at box edges", "Mitigated", "Boxes snap to measured word pixels; whole-token expansion"],
  ["Novel or internal secret formats", "Partial", "Entropy + ML classifier today; report missed formats as an issue"],
  ["Malware already on the device", "Out of scope", "Veil isn't an endpoint security product"],
];

export default function Security() {
  return (
    <>
      <PageHero title="Privacy isn't a feature. It's the architecture." sub="A redaction tool that uploads your screenshot to redact it has already leaked it. Veil is designed so that can't happen." />
      <Container className="py-24">
        <div className="grid gap-4 md:grid-cols-2">
          {guarantees.map((g, i) => (
            <Reveal key={g.t} delay={i * 0.05}>
              <div className="h-full rounded-xl border border-line bg-card p-7">
                <g.icon className="size-5 text-accent" />
                <h2 className="mt-6 text-xl font-medium">{g.t}</h2>
                <p className="mt-2 text-muted">{g.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <h2 className="mt-24 flex items-center gap-3 text-3xl font-semibold tracking-tight">
          <ShieldCheck className="size-6 text-accent" /> Threat model
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th className="py-3 font-normal">Threat</th>
                <th className="py-3 font-normal">Status</th>
                <th className="py-3 font-normal">How</th>
              </tr>
            </thead>
            <tbody>
              {threats.map(([t, s, h]) => (
                <tr key={t} className="border-b border-line">
                  <td className="py-4 pr-4">{t}</td>
                  <td className="py-4 pr-4">
                    <span className={`rounded-md px-2.5 py-0.5 text-xs ${s === "Out of scope" ? "bg-fg/5 text-muted" : s === "Partial" ? "bg-amber-400/15 text-amber-500" : "bg-accent-bright/15 text-accent"}`}>{s}</span>
                  </td>
                  <td className="py-4 text-muted">{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-16 flex gap-4 rounded-xl border border-amber-400/30 bg-amber-400/5 p-6">
          <TriangleAlert className="size-5 shrink-0 text-amber-500" />
          <p className="text-sm text-muted">
            <span className="font-medium text-fg">Why we warn about blur.</span> Blurred and pixelated text can sometimes be
            recovered by matching it against rendered candidates, especially short, fixed-format values like card numbers.
            Use blackout for anything that matters.
          </p>
        </div>

        <div className="mt-24 grid gap-8 rounded-xl border border-line bg-card p-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Found a security problem?</h2>
            <p className="mt-3 text-muted">
              Please don&apos;t open a public issue. Report it privately through GitHub. In scope: any way a screenshot,
              its text or a finding could leave the machine or reach disk unredacted, redactions that leave a secret
              recoverable, and code execution through a crafted image.
            </p>
            <p className="mt-3 text-sm text-muted">
              Every line is open for review in the <a href={REPO} className="text-accent hover:underline">repository</a>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button href={REPORT_VULN}>Report privately</Button>
            <Button href={SECURITY_POLICY} variant="ghost">Security policy</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
