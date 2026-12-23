import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sibyl AI Case Study",
};

export default function SibylCaseStudy() {
  return (
    <main className="min-h-screen bg-[#f5f2ec] text-[#111111]">
      <div className="mx-auto max-w-5xl px-6 py-8 md:px-10">
        <nav className="flex justify-between border-b border-black/15 pb-5 text-sm">
          <Link href="/" className="font-semibold tracking-[0.18em]">
            GENNA BARBARA ZIMMEL
          </Link>
          <Link href="/#work" className="hover:opacity-60">
            ← All work
          </Link>
        </nav>

        <header className="py-20">
          <p className="mb-6 text-sm uppercase tracking-[0.18em] text-black/50">
            Case Study 01 · AI Implementation
          </p>
          <h1 className="text-5xl font-medium tracking-tight md:text-7xl">
            Sibyl AI
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-black/65">
            Building a conversational AI system with structured memory,
            personality architecture, and safety controls.
          </p>
        </header>

        <section className="grid gap-8 border-y border-black/15 py-10 md:grid-cols-3">
          <div>
            <p className="text-sm text-black/45">Role</p>
            <p className="mt-2 font-medium">Technical Implementer & Product Lead</p>
          </div>
          <div>
            <p className="text-sm text-black/45">Focus</p>
            <p className="mt-2 font-medium">
              AI Architecture · Memory · Governance
            </p>
          </div>
          <div>
            <p className="text-sm text-black/45">Status</p>
            <p className="mt-2 font-medium">Live product · Ongoing development</p>
          </div>
        </section>

        <section className="grid gap-12 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">The Challenge</h2>
          <p className="text-lg leading-8 text-black/65">
            Conversational AI needs more than a model and a chat interface to
            deliver a consistent experience. The system must preserve relevant
            context, maintain a coherent personality, handle sensitive
            conversations appropriately, and support evolving product
            requirements without becoming difficult to maintain.
          </p>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">My Role & Constraints</h2>
          <p className="text-lg leading-8 text-black/65">
            I led the product and technical implementation, working across
            architecture, prompt design, memory, safety logic, integrations,
            testing, and deployment. The project was developed without a
            dedicated engineering team, requiring pragmatic technical
            decisions and an iterative delivery approach.
          </p>
        </section>

        <section className="border-t border-black/15 py-16">
          <h2 className="mb-10 text-2xl font-medium">What I Implemented</h2>

          <div className="space-y-10">
            <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">01 / Conversational Architecture</h3>
              <p className="leading-7 text-black/65">
                Designed a modular conversational system separating personality,
                context, memory, and response generation. This supports
                consistent behavior while allowing individual components to
                evolve independently.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">02 / Memory & Context</h3>
              <p className="leading-7 text-black/65">
                Implemented structured memory extraction for relevant user
                context, emotional themes, and unresolved conversational
                threads, with different retention behavior for free and
                premium access.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">03 / Safety & Dependency Controls</h3>
              <p className="leading-7 text-black/65">
                Developed a tiered safety approach separating acute crisis
                handling from general isolation and loneliness support.
                Introduced resource routing and conversational guardrails
                designed to support user autonomy rather than dependency.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">04 / Product & Deployment</h3>
              <p className="leading-7 text-black/65">
                Integrated the conversational engine, running on the OpenAI
                and Grok (xAI) APIs, into a Next.js web application deployed
                through Vercel, with subscription billing through Gumroad and
                a Supabase backend for access grants, usage metering and shop
                analytics. Member conversations and what Sibyl learns are kept
                in the member&apos;s own browser, and members can unlock access
                with a digital key.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">Outcome</h2>
          <div>
            <p className="text-lg leading-8 text-black/65">
              Delivered a live conversational AI product with integrated
              memory, safety, and subscription architecture. The system
              continues to evolve through testing and user feedback.
            </p>
          </div>
        </section>

        <section className="border-t border-black/15 py-16">
          <h2 className="mb-6 text-2xl font-medium">Explore the Product</h2>
          <a
            href="https://sibyl.torussolutions.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black px-7 py-4 text-sm font-semibold text-white"
          >
            Visit Sibyl AI ↗
          </a>
        </section>

        <footer className="border-t border-black/15 py-8 text-sm text-black/50">
          © 2026 Genna Barbara Zimmel
        </footer>
      </div>
    </main>
  );
}