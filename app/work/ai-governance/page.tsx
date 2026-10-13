import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Governance & Orchestration Case Study",
};

export default function GovernanceCaseStudy() {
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
            Case Study 03 · AI Systems & Governance
          </p>
          <h1 className="text-5xl font-medium tracking-tight md:text-7xl">
            AI Governance & Orchestration
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-black/65">
            Translating agent architecture, governance requirements, and
            emerging AI protocols into practical implementation thinking.
          </p>
        </header>

        <section className="grid gap-8 border-y border-black/15 py-10 md:grid-cols-3">
          <div>
            <p className="text-sm text-black/45">Role</p>
            <p className="mt-2 font-medium">
              Independent Research & Systems Architecture
            </p>
          </div>
          <div>
            <p className="text-sm text-black/45">Focus</p>
            <p className="mt-2 font-medium">
              Agent Orchestration · Governance · AI Integration
            </p>
          </div>
          <div>
            <p className="text-sm text-black/45">Output</p>
            <p className="mt-2 font-medium">
              Published Research · Architecture Framework
            </p>
          </div>
        </section>

        <section className="grid gap-12 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">The Challenge</h2>
          <p className="text-lg leading-8 text-black/65">
            As AI systems move from answering questions to executing workflows,
            organizations need to consider how agents access information,
            interact with tools, coordinate tasks, and operate within defined
            permissions. Governance must become part of the technical
            architecture rather than remaining only a policy document.
          </p>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">My Role & Constraints</h2>
          <p className="text-lg leading-8 text-black/65">
            I conducted independent research into emerging agent protocols,
            orchestration patterns, and governance requirements, translating
            technical and regulatory developments into a practical framework
            for AI implementation. The work was a research and architecture
            exercise, not a production enterprise deployment.
          </p>
        </section>

        <section className="border-t border-black/15 py-16">
          <h2 className="mb-10 text-2xl font-medium">What I Developed</h2>

          <div className="space-y-10">
            <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                01 / Agent Architecture
              </h3>
              <p className="leading-7 text-black/65">
                Mapped the roles of specialized agents, including knowledge
                retrieval, workflow execution, data analysis, and content
                generation, and how they can coordinate within a larger
                system.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                02 / Protocol & Integration Research
              </h3>
              <p className="leading-7 text-black/65">
                Examined emerging interoperability approaches such as MCP and
                A2A, with attention to tool access, communication between
                agents, and the implications for enterprise integration.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                03 / Governance Architecture
              </h3>
              <p className="leading-7 text-black/65">
                Developed a framework connecting context, memory, retrieval,
                agent execution, permissions, evaluation, and production
                monitoring, with governance controls embedded across the
                system rather than applied only at the policy level.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                04 / Technical Communication
              </h3>
              <p className="leading-7 text-black/65">
                Translated the research into published thought leadership and
                architecture concepts designed to make complex AI
                implementation decisions understandable to business and
                technical stakeholders.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">Outcome</h2>
          <div>
            <p className="text-lg leading-8 text-black/65">
              Produced a reusable architecture framework and published
              research demonstrating how AI governance can move from abstract
              principles into practical technical controls.
            </p>
            <p className="mt-5 text-sm text-black/45">
              This case study documents research and implementation thinking;
              it does not claim a production deployment or measured enterprise
              performance improvements.
            </p>
          </div>
        </section>

        <footer className="border-t border-black/15 py-8 text-sm text-black/50">
          © 2026 Genna Barbara Zimmel
        </footer>
      </div>
    </main>
  );
}