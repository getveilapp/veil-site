import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container, PageHero } from "@/components/ui";
import { ISSUES, LICENSE, REPO, SECURITY_POLICY } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy", description: "Veil's privacy policy and disclaimer: what the app reads, stores and shares." };

// The website's copy of PRIVACY.md in the veil repo. Keep the two in step.
const PRIVACY_MD = `${REPO}/blob/main/PRIVACY.md`;

const H = ({ children }: { children: ReactNode }) => <h2 className="mt-14 text-2xl font-medium tracking-tight text-fg">{children}</h2>;
const P = ({ children }: { children: ReactNode }) => <p className="mt-4">{children}</p>;
const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-fg underline decoration-line underline-offset-4 transition hover:decoration-fg">{children}</a>
);

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" sub="Veil runs entirely on your computer. It doesn't collect, upload or share your screenshots, their text or anything about you." />
      <Container className="py-24">
        <article className="max-w-2xl leading-relaxed text-muted [&_li]:mt-2 [&_strong]:font-medium [&_strong]:text-fg [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
          <p className="text-sm">Last updated December 30, 2026</p>

          <H>The short version</H>
          <P>Veil runs entirely on your computer. It does not collect, upload or share your screenshots, their text or anything about you. There is no account, no analytics and no tracking.</P>
          <P>Veil can miss things. It is a safety net, not a guarantee. <strong>Always check a screenshot yourself before you share it.</strong> You are responsible for what you share.</P>

          <H>What Veil reads</H>
          <P>When you take a screenshot with one of your chosen shortcuts, Veil reads the image from your clipboard, reads its text on your computer (Apple Vision on macOS, Tesseract on Windows) and checks it for personal details and secrets with rules and a small model bundled in the app.</P>
          <P>Veil listens for your screenshot shortcuts only. Other keys are ignored and never stored.</P>

          <H>What Veil stores</H>
          <ul>
            <li><strong>Settings</strong> on your computer: your shortcuts, what to hide, whether onboarding is finished, and counts such as how many screenshots were checked. No screenshot content is stored in settings.</li>
            <li><strong>Redacted copies</strong>, only if you turn on &ldquo;Keep a copy of redacted screenshots&rdquo; (saved to Pictures/Veil). Originals are never saved.</li>
            <li><strong>The clipboard:</strong> when you click Done, the redacted image replaces the original on your clipboard.</li>
          </ul>
          <P>Nothing is written anywhere else. Opening a link from the app (like &ldquo;View on GitHub&rdquo;) opens it in your browser.</P>

          <H>The update check</H>
          <P>Veil makes one kind of network connection: once a day it asks GitHub (api.github.com) for the list of Veil releases, to tell you when a new version is out. The request contains no screenshots, text, findings, settings or identifiers. Like any web request, it shows GitHub your IP address; GitHub&rsquo;s own privacy policy covers that. Veil never downloads or installs anything itself: &ldquo;Download now&rdquo; opens the release page in your browser. Turn it off in Settings → &ldquo;Check for updates&rdquo;.</P>

          <H>What Veil shares</H>
          <P>Nothing. Screenshots, their text and findings never leave your computer. The model is bundled in the app and is never downloaded while the app runs.</P>

          <H>This website</H>
          <P>This site has no analytics, ads or tracking cookies. It remembers your light or dark theme in your browser&rsquo;s local storage, and nothing else. It&rsquo;s hosted on Vercel, which handles requests like any web host.</P>

          <H>Accuracy and responsibility</H>
          <P>Veil detects sensitive information automatically, using text recognition, rules and a machine-learning model. Automated detection makes mistakes. Veil may:</P>
          <ul>
            <li>miss sensitive information, for example unusual formats, text it reads wrongly, small or low-contrast text, handwriting, or information in images;</li>
            <li>cover only part of a value;</li>
            <li>hide things that are not sensitive.</li>
          </ul>
          <P>Blur is not a secure way to hide information; use blackout for anything that matters.</P>
          <P><strong>Veil does not guarantee that a screenshot is safe to share.</strong> Check every screenshot before you send, post or upload it. By using Veil you accept that you are responsible for what you share, and that you use Veil at your own risk.</P>
          <P>Veil is free, open-source software provided under the <A href={LICENSE}>MIT license</A>, <strong>&ldquo;as is&rdquo;, without warranty of any kind</strong>. To the fullest extent the law allows, the authors and contributors are not liable for any claim, damages or other loss arising from using Veil, including information Veil did not detect or hide, or information you shared.</P>

          <H>Changes and contact</H>
          <P>Changes to this policy are published in <A href={PRIVACY_MD}>PRIVACY.md</A>, and its history is in the repository. Questions or concerns: <A href={ISSUES}>open an issue</A>, or for security problems follow the <A href={SECURITY_POLICY}>security policy</A>.</P>
        </article>
      </Container>
    </>
  );
}
