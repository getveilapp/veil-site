// Fake .env, raw on the left and as Veil would hand it back on the right.
const lines: [key: string, value: string, secret: boolean][] = [
  ["STRIPE_SECRET", "sk_live_EXAMPLE9f2K", true],
  ["AWS_KEY_ID", "AKIAIOSFODNN7EXAMPLE", true],
  ["DB_PASSWORD", "hunter2!", true],
  ["ADMIN_EMAIL", "maria.g@acme.io", true],
  ["NODE_ENV", "production", false],
];

function Shot({ redacted, caption }: { redacted?: boolean; caption: string }) {
  return (
    <figure className="min-w-0">
      <div
        aria-hidden
        className="overflow-hidden rounded border border-white/10 bg-[#202129] text-[#e4e2f3]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-xs text-white/40">.env</span>
        </div>
        <div className="space-y-2 bg-black/20 p-4 font-mono text-xs leading-5 sm:p-5 sm:text-[13px]">
          {lines.map(([k, v, secret]) => (
            <p key={k} className="break-all">
              <span className="text-[#dabbe9]">{k}</span>=
              <span
                className={
                  secret && redacted
                    ? "select-none rounded-[3px] bg-black box-decoration-clone py-0.5 text-transparent ring-1 ring-white/15"
                    : ""
                }
              >
                {v}
              </span>
            </p>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function BeforeAfter() {
  return (
    <div className="grid gap-6 rounded-xl border border-line bg-card p-5 sm:p-7 md:grid-cols-2">
      <Shot caption="What you captured" />
      <Shot redacted caption="What you paste" />
    </div>
  );
}
