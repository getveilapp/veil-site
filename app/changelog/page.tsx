import type { Metadata } from "next";
import { RELEASES, changelog } from "@/lib/data";
import { Container, PageHero, WithFlags } from "@/components/ui";

export const metadata: Metadata = { title: "Changelog", description: "Every Veil release, newest first." };

export default function Changelog() {
  return (
    <>
      <PageHero
        title="Shipping, in public."
        sub={
          <>
            Every release, newest first. Downloads and checksums are on{" "}
            <a href={RELEASES} className="underline underline-offset-4 hover:text-[#f3f1fb]">GitHub Releases</a>.
          </>
        }
      />
      <Container className="max-w-3xl py-24">
        <ol className="relative border-l border-line">
          {changelog.map((r) => (
            <li key={r.version} className="relative pb-16 pl-8 last:pb-0">
              <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent-bright ring-4 ring-bg" />
              <p className="font-mono text-xs text-muted">v{r.version}</p>
              <h2 className="mt-2 text-2xl font-medium tracking-tight">{r.title}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {r.items.map((i) => <li key={i}><WithFlags text={i} /></li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
