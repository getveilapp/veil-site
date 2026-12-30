import Link from "next/link";
import { Container, Logo } from "./ui";
import { KineticText } from "./magicui/kinetic-text";
import { CONTRIBUTING, ISSUES, LICENSE, REPO, REPORT_VULN } from "@/lib/data";

const cols = [
  { title: "Product", links: [["Features", "/#features"], ["Detectors", "/#detectors"], ["Download", "/download"], ["Changelog", "/changelog"]] },
  { title: "Open source", links: [["GitHub", REPO], ["Contributing", CONTRIBUTING], ["Issues", ISSUES], ["Roadmap", "/roadmap"]] },
  { title: "Trust", links: [["Security", "/security"], ["Privacy", "/privacy"], ["Report a vulnerability", REPORT_VULN], ["How it works", "/#how"], ["FAQ", "/#faq"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">
            On-device screenshot redaction. Your pixels never leave your machine.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-medium">{c.title}</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {c.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="transition hover:text-fg">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="overflow-hidden">
        <KineticText as="p" text="veil" className="-mb-[0.12em] justify-center text-[clamp(6rem,30vw,22rem)] leading-none tracking-[-0.06em] text-fg" />
      </Container>
      <Container className="flex flex-col justify-between gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row">
        <p>
          © 2026 Veil contributors · <a href={LICENSE} className="transition hover:text-fg">MIT License</a> ·{" "}
          <a href={REPO} className="transition hover:text-fg">Source on GitHub</a>
        </p>
        <p className="font-mono">0 bytes of your screenshots sent · ever</p>
      </Container>
    </footer>
  );
}
