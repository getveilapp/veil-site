// Facts below mirror the Veil repo (app/regex_detector.py, ner.py, classifier.py, README.md, CHANGELOG.md).

export const VERSION = "0.3.0"; // keep in sync with app/version.py
export const REPO = "https://github.com/getveilapp/veil";
export const RELEASES = `${REPO}/releases/latest`;
export const MAC_DMG = `${REPO}/releases/download/v${VERSION}/Veil-${VERSION}-macos-arm64.dmg`;
export const WIN_EXE = `${REPO}/releases/download/v${VERSION}-windows/Veil-${VERSION}-windows-x64-setup.exe`;
export const ISSUES = `${REPO}/issues`;
export const CONTRIBUTING = `${REPO}/blob/main/CONTRIBUTING.md`;
export const SECURITY_POLICY = `${REPO}/blob/main/SECURITY.md`;
export const REPORT_VULN = `${REPO}/security/advisories/new`;
export const LICENSE = `${REPO}/blob/main/LICENSE`;

export type Detector = { name: string; group: Group; example: string };
export type Group = "Secrets" | "Financial" | "Identity" | "Contact" | "Network";

export const groups: Group[] = ["Secrets", "Financial", "Identity", "Contact", "Network"];

export const detectors: Detector[] = [
  { name: "AWS access keys", group: "Secrets", example: "AKIA••••••••••••" },
  { name: "GitHub tokens", group: "Secrets", example: "ghp_••••••••" },
  { name: "Slack tokens", group: "Secrets", example: "xoxb-••••" },
  { name: "Stripe keys", group: "Secrets", example: "sk_live_••••" },
  { name: "Google API keys", group: "Secrets", example: "AIza••••" },
  { name: "OpenAI keys", group: "Secrets", example: "sk-proj-••••" },
  { name: "JWTs", group: "Secrets", example: "eyJhbGci••••" },
  { name: "Private keys", group: "Secrets", example: "-----BEGIN PRIVATE KEY-----" },
  { name: "Connection strings", group: "Secrets", example: "postgres://user:••••@" },
  { name: "KEY=value credentials", group: "Secrets", example: "DB_PASSWORD=••••" },
  { name: "Spoken passwords", group: "Secrets", example: "password is ••••" },
  { name: "Recovery phrases", group: "Secrets", example: "abandon ability ••••" },
  { name: "High-entropy tokens", group: "Secrets", example: "9fQ2x!Lr••••" },
  { name: "Credit cards (Luhn)", group: "Financial", example: "4242 •••• •••• 4242" },
  { name: "Card expiry & CVV", group: "Financial", example: "09/29 · •••" },
  { name: "PINs & access codes", group: "Financial", example: "PIN: ••••" },
  { name: "Bank & routing numbers", group: "Financial", example: "021000•••" },
  { name: "IBANs", group: "Financial", example: "DE89 3704 ••••" },
  { name: "Salary figures", group: "Financial", example: "$•••,••• / yr" },
  { name: "Social Security numbers", group: "Identity", example: "•••-••-6789" },
  { name: "IDs & licenses", group: "Identity", example: "DL: D12••••" },
  { name: "Dates of birth", group: "Identity", example: "DOB 04/••/19••" },
  { name: "People's names", group: "Identity", example: "Maria G••••" },
  { name: "Organizations", group: "Identity", example: "Company: ••••" },
  { name: "Email addresses", group: "Contact", example: "a••••@example.com" },
  { name: "Phone numbers", group: "Contact", example: "+1 (555) •••-••••" },
  { name: "Street addresses", group: "Contact", example: "1•• Market St" },
  { name: "City + ZIP", group: "Contact", example: "Austin, TX 78•••" },
  { name: "Chat senders", group: "Contact", example: "•••••• 10:42 AM" },
  { name: "IPv4 addresses", group: "Network", example: "10.0.•.•" },
  { name: "IPv6 addresses", group: "Network", example: "2001:db8::••" },
];

export const faqs = [
  {
    q: "Does Veil upload my screenshots anywhere?",
    a: "No. OCR, detection and redaction all run on your machine. The original screenshot is held only in memory and nothing is written to disk until you choose to save the redacted copy.",
  },
  {
    q: "How fast is it?",
    a: "Small captures are checked in about 0.2 seconds. A full Retina window takes 2–3 seconds, almost all of it OCR. A small toast shows progress so you're never guessing.",
  },
  {
    q: "Will it interrupt me on every screenshot?",
    a: "Only when it finds something. Clean screenshots get a quiet \"No sensitive information found\" toast that disappears on its own. The editor opens only when there's something to hide.",
  },
  {
    q: "Why is blackout the default instead of blur?",
    a: "Blurred and pixelated text can sometimes be reconstructed. Veil offers blur for low-stakes items, but every secret starts blacked out, and blur is clearly marked as not secure.",
  },
  {
    q: "Which platforms are supported?",
    a: "macOS and Windows today, living in the menu bar or system tray. Linux and a browser extension are on the roadmap.",
  },
  {
    q: "What if it misses something?",
    a: "Drag on empty space in the editor to add your own box. Then open an issue with fake example text so a detector can be added for everyone.",
  },
  {
    q: "Is Veil really free?",
    a: "Yes. Veil is open source under the MIT license. There are no accounts and no telemetry, and you can read every line of the code on GitHub.",
  },
  {
    q: "Why does my computer warn me when I open it?",
    a: "The builds aren't code-signed yet. On macOS, open System Settings → Privacy & Security and click Open Anyway. On Windows, click More info → Run anyway in SmartScreen. Every release lists SHA-256 checksums.",
  },
];

export type RoadmapItem = { title: string; body: string; status: "Shipped" | "Planned" | "Exploring" };

export const roadmap: RoadmapItem[] = [
  { title: "Menu bar & tray app", body: "Watches the screenshot shortcut and checks every capture automatically.", status: "Shipped" },
  { title: "Three-layer detection", body: "Regex, two-model NER consensus and an ML line classifier, merged into one result.", status: "Shipped" },
  { title: "Box editor", body: "Click to cycle visible → blur → blackout, drag to move, draw your own.", status: "Shipped" },
  { title: "Downloadable apps", body: "A .dmg for Apple silicon Macs and an installer for Windows, with OCR and models bundled.", status: "Shipped" },
  { title: "--scan for scripts and CI", body: "Scan an image from the command line. JSON output, exit 0 when clean and 1 when something is found.", status: "Shipped" },
  { title: "Real-screenshot benchmark", body: "A larger set of real app screenshots filled with fake data, with a locked test split.", status: "Planned" },
  { title: "More secret formats", body: "A gitleaks-style rule set for many more provider keys, plus international phone numbers and webhook URLs.", status: "Planned" },
  { title: "OCR improvements", body: "Better text reading on small, dense and low-contrast screenshots.", status: "Planned" },
  { title: "Code signing", body: "Notarized macOS builds and signed Windows installers, so there is no first-launch warning.", status: "Planned" },
  { title: "Intel Mac builds", body: "A download for Macs without Apple silicon.", status: "Planned" },
  { title: "Custom rules and word lists", body: "Teach Veil your own ID formats, codenames and customer names.", status: "Exploring" },
  { title: "Linux support", body: "A tray app for Linux desktops.", status: "Exploring" },
  { title: "Browser extension", body: "Check screenshots pasted into web apps, still entirely on-device.", status: "Exploring" },
];

export const changelog = [
  {
    version: "0.3.0",
    title: "Open source, downloadable apps",
    items: [
      "Open-sourced as Veil (formerly ScreenGuard), MIT license",
      "Downloadable apps: macOS .dmg (Apple silicon) and Windows installer, OCR and models bundled",
      "New Veil look: site colors, Geist font, logo tray icon",
      "--scan for scripts and CI: JSON output, exit 0 clean / 1 found / 2 error",
      "IP addresses are caught when OCR reads a 0 as O or @",
      "Step-by-step setup guide for macOS and Windows",
      "First-run onboarding: permissions, pick or record your screenshot shortcut, a live practice screenshot, and a tour of what Veil catches",
      "Menu bar popover on left-click (status, stats, quick actions); right-click for the menu; new Settings window",
      "Veil listens only for the shortcuts you choose (e.g. ⇧⌘S from a screenshot app)",
      "Emails are caught when OCR adds a space before the domain ending",
    ],
  },
  {
    version: "0.2.0",
    title: "The desktop app",
    items: [
      "Menu bar and tray app that watches the screenshot shortcut",
      "Redaction editor: cycle visible / blur / blackout, drag, draw",
      "Boxes snap to measured word positions so no edge of a secret stays readable",
      "Whole-token redaction for partially matched emails, URLs and keys",
    ],
  },
  {
    version: "0.1.0",
    title: "Detection engine",
    items: [
      "On-device OCR with dark-theme inversion and smart upscaling",
      "Regex detectors for 30+ secret and PII types, Luhn-checked cards",
      "Two-model NER consensus for names, orgs and places",
      "ML line classifier plus Shannon-entropy check for random tokens",
    ],
  },
];
