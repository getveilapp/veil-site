import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { GlassGlow } from "./glass-glow";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-lg font-medium tracking-tight ${className}`}
    >
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <rect width="32" height="32" rx="7" className="fill-fg" />
        <rect
          x="6"
          y="9"
          width="20"
          height="3"
          rx="1"
          className="fill-bg"
          opacity=".45"
        />
        <rect x="6" y="14.5" width="20" height="5" rx="1" fill="#5359bb" />
        <rect
          x="6"
          y="22"
          width="12"
          height="3"
          rx="1"
          className="fill-bg"
          opacity=".45"
        />
      </svg>
      Veil
    </span>
  );
}

export function Container({ className = "", ...p }: ComponentProps<"div">) {
  return (
    <div
      className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}
      {...p}
    />
  );
}

export function SectionHeading({
  title,
  sub,
  center,
}: {
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="text-balance text-3xl font-medium tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-5 text-pretty text-lg text-muted">{sub}</p>}
    </div>
  );
}

const btn = {
  primary:
    "bg-accent-bright text-accent-fg text-sm shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_0_rgb(0_0_0/0.18),0_1px_2px_rgb(0_0_0/0.3)] hover:brightness-110 active:translate-y-px",
  ghost: "border border-line text-sm hover:bg-fg/5",
};

export function Button({
  href,
  variant = "primary",
  className = "",
  children,
  tabIndex,
}: {
  href: string;
  tabIndex?: number;
  variant?: keyof typeof btn;
  className?: string;
  children: ReactNode;
}) {
  const cls = `inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${btn[variant]} ${className}`;
  return href.startsWith("/") ? (
    <Link href={href} className={cls} tabIndex={tabIndex}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls} tabIndex={tabIndex}>
      {children}
    </a>
  );
}

/** A black redaction bar, the brand motif. */
export function Bar({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      style={style}
      className={`inline-block h-[0.8em] translate-y-[0.08em] rounded-[3px] bg-redact ring-1 ring-fg/15 ${className}`}
    />
  );
}

/** Text with CLI flags set as code, so Geist doesn't join "--" into a dash. */
export function WithFlags({ text }: { text: string }) {
  return text.split(/(--\w+)/).map((part, i) =>
    i % 2 ? (
      <code key={i} className="rounded bg-fg/5 px-1 font-mono text-[0.9em] text-fg [font-variant-ligatures:none]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

/** Full-bleed fluted-glass glow (see glass-glow.tsx). Fills its positioned parent. */
export function Sky() {
  return (
    <>
      <GlassGlow className="-z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#202129]/70 via-[#202129]/10 to-transparent max-md:bg-[#202129]/45"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-20 bg-gradient-to-b from-transparent to-bg"
      />
    </>
  );
}

export function PageHero({ title, sub }: { title: ReactNode; sub: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden text-[#f3f1fb]">
      <Sky />
      <Container className="relative py-28 sm:py-36">
        <h1 className="max-w-3xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-7xl">
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-pretty text-lg text-[#f3f1fb]/80">
          {sub}
        </p>
      </Container>
    </section>
  );
}

/** GitHub mark (lucide dropped brand icons). */
export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}
