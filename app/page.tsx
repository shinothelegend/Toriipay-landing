const DEMO_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://app.toriipay.xyz";

const badges = [
  { label: "Built on HashKey Chain", detail: "chainId 133 / 177" },
  { label: "Settled via HSP", detail: "zero-custody mandates" },
  { label: "Powered by Chainlink CCIP", detail: "cross-chain collection" },
];

const steps = [
  {
    mark: "門",
    title: "Merchant opens the gate",
    body: "Register once, then create an invoice in USDT or USDC -- the official HashKey Chain token contracts, nothing wrapped or synthetic.",
  },
  {
    mark: "払",
    title: "Payer settles through HSP",
    body: "The payer's own wallet signs an HSP mandate and moves the funds directly. No custody, no intermediary balance sheet.",
  },
  {
    mark: "証",
    title: "A relayer verifies, not trusts",
    body: "An independent HSPVerifier check confirms the receipt off-chain before the invoice is marked settled on-chain.",
  },
  {
    mark: "信",
    title: "Reputation compounds",
    body: "Every verified settlement nudges the merchant's on-chain TrustScore -- a transparent, auditable credit history.",
  },
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-24 px-6 py-20">
      <section className="flex flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-vermillion">HashKey Chain On-Chain Horizon Hackathon · Japan</p>
        <h1 className="font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          鳥居 ToriiPay
          <span className="block text-2xl font-body font-normal text-ink/70 sm:text-3xl">
            the gate compliant payments settle through
          </span>
        </h1>
        <p className="max-w-xl text-lg text-ink/70">
          A merchant settlement rail on HashKey Chain: invoices paid directly from the buyer&apos;s wallet, verified
          through HSP, collected cross-chain via Chainlink CCIP, and backed by an on-chain reputation score merchants
          actually earn.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={DEMO_URL}
            className="focus-gate rounded-gate bg-ink px-6 py-3 text-sm text-stone hover:opacity-90"
          >
            Try the demo →
          </a>
          <a
            href="https://github.com/toriipay/docs"
            className="focus-gate rounded-gate border border-ink/20 px-6 py-3 text-sm hover:bg-ink/5"
          >
            Read the docs
          </a>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {badges.map((b) => (
          <div key={b.label} className="rounded-gate border border-ink/10 bg-white/50 p-5">
            <p className="font-display text-lg">{b.label}</p>
            <p className="mt-1 font-mono text-xs text-ink/50">{b.detail}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-10 sm:grid-cols-2">
        {steps.map((s, i) => (
          <div key={s.title} className="flex gap-5">
            <span className="font-display text-4xl text-vermillion/80">{s.mark}</span>
            <div>
              <p className="text-xs font-mono uppercase tracking-wide text-ink/40">Step {i + 1}</p>
              <h3 className="font-display text-xl">{s.title}</h3>
              <p className="mt-1 text-sm text-ink/70">{s.body}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-gate border border-ink/10 bg-ink p-10 text-stone">
        <h2 className="font-display text-2xl">Why a rail, not a bridge</h2>
        <p className="mt-3 max-w-2xl text-stone/80">
          ToriiPay doesn&apos;t custody funds and doesn&apos;t wrap tokens. Settlement is a direct wallet-to-wallet
          transfer of the official USDT/USDC deployments on HashKey Chain, attached to an HSP mandate; cross-chain
          buyers reach the same invoice through Chainlink CCIP token transfers, verified on arrival by a trusted-sender
          allowlist before a single unit is credited.
        </p>
      </section>

      <footer className="border-t border-ink/10 pt-8 text-xs text-ink/50">
        Built for the HashKey Chain On-Chain Horizon Hackathon · Japan (DoraHacks). Not affiliated with HashKey Chain,
        Chainlink, or HSP beyond use of their public developer tooling.
      </footer>
    </main>
  );
}
