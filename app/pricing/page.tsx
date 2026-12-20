import type { Metadata } from "next";
import { Button, Container, GitHubIcon } from "@/components/ui";
import { REPO } from "@/lib/data";

// The old pricing URL. Veil is free and open source now, so this just points people onward.
export const metadata: Metadata = { title: "Veil is free", robots: { index: false } };

export default function Pricing() {
  return (
    <Container className="py-40 text-center">
      <p className="font-mono text-sm text-accent">MIT licensed</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">Veil is free and open source.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">There are no plans to pick. Download the app, or read and build the code yourself.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button href="/download">Download</Button>
        <Button href={REPO} variant="ghost">
          <GitHubIcon /> View on GitHub
        </Button>
      </div>
    </Container>
  );
}
