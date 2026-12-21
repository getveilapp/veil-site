import type { Metadata } from "next";
import { roadmap, type RoadmapItem } from "@/lib/data";
import { Container, PageHero, WithFlags } from "@/components/ui";
import { ISSUES } from "@/lib/data";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Roadmap", description: "What's shipped and what's next for Veil, the open-source screenshot redactor." };

const columns: RoadmapItem["status"][] = ["Shipped", "Planned", "Exploring"];
const dot: Record<RoadmapItem["status"], string> = {
  Shipped: "bg-accent-bright",
  Planned: "bg-sky-400",
  Exploring: "bg-muted",
};

export default function Roadmap() {
  return (
    <>
      <PageHero
        title="Where Veil is going."
        sub={
          <>
            Built in the open. Have an idea or a format we should catch?{" "}
            <a href={ISSUES} className="underline underline-offset-4 hover:text-[#f3f1fb]">Open an issue on GitHub</a>.
          </>
        }
      />
      <Container className="grid gap-8 py-24 md:grid-cols-3">
        {columns.map((c, ci) => (
          <div key={c}>
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <span className={`size-2 rounded-full ${dot[c]}`} /> {c}
              <span className="text-muted">{roadmap.filter((r) => r.status === c).length}</span>
            </h2>
            <div className="mt-5 space-y-3">
              {roadmap.filter((r) => r.status === c).map((r, i) => (
                <Reveal key={r.title} delay={ci * 0.05 + i * 0.04}>
                  <div className="rounded-xl border border-line bg-card p-5">
                    <h3 className="font-medium"><WithFlags text={r.title} /></h3>
                    <p className="mt-1.5 text-sm text-muted">{r.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </Container>
    </>
  );
}
