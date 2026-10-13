import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agentic AI / Production Systems Case Study",
};

export default function AgenticAICaseStudy() {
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
            Case Study 04 · Agentic AI
          </p>

          <h1 className="text-5xl font-medium tracking-tight md:text-7xl">
            Agentic AI / Production Systems
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-8 text-black/65">
            Building a structured content intelligence system that connects
            production workflows, performance signals, evaluation, and
            human-in-the-loop decision making.
          </p>
        </header>

        <section className="grid gap-8 border-y border-black/15 py-10 md:grid-cols-3">
          <div>
            <p className="text-sm text-black/45">Role</p>
            <p className="mt-2 font-medium">
              Technical Implementer & Product Lead
            </p>
          </div>

          <div>
            <p className="text-sm text-black/45">Focus</p>
            <p className="mt-2 font-medium">
              Agentic Workflows · Evaluation · Automation
            </p>
          </div>

          <div>
            <p className="text-sm text-black/45">Status</p>
            <p className="mt-2 font-medium">
              Active system · Ongoing development
            </p>
          </div>
        </section>

        <section className="grid gap-12 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">The Challenge</h2>

          <p className="text-lg leading-8 text-black/65">
            AI can generate content quickly, but generation alone does not
            create an intelligent production system. Content operations need
            structured state, measurable feedback, evaluation criteria, and
            clear decision boundaries before autonomous actions can be
            introduced responsibly.
          </p>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">My Role & Constraints</h2>

          <p className="text-lg leading-8 text-black/65">
            I designed and implemented the production architecture for Sibyl
            AI, translating an existing content workflow into a structured
            operational system. The approach prioritizes observable data,
            explicit workflow states, measurable evaluation, and human
            approval before expanding autonomous execution.
          </p>
        </section>

        <section className="border-t border-black/15 py-16">
          <h2 className="mb-10 text-2xl font-medium">What I Implemented</h2>

          <div className="space-y-10">
            <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                01 / Operational Data Architecture
              </h3>

              <p className="leading-7 text-black/65">
                Built an Airtable-based operational layer that turns content
                production into structured records rather than disconnected
                creative assets. The data model provides a foundation for
                tracking content, workflow state, publishing activity, and
                downstream performance.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                02 / Production Workflow & State
              </h3>

              <p className="leading-7 text-black/65">
                Structured the production lifecycle around explicit workflow
                states so content can move through the system consistently.
                This creates traceability across production and establishes
                clear points where automation, evaluation, or human review can
                operate.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                03 / Performance Feedback Architecture
              </h3>

              <p className="leading-7 text-black/65">
                Designed the system so publishing and performance signals can
                be connected back to individual content records, creating the
                feedback layer required to evaluate patterns across creative
                decisions and future production cycles.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                04 / Evaluation & Recommendation Logic
              </h3>

              <p className="leading-7 text-black/65">
                Defined an evaluation layer that can use structured performance
                signals to inform recommendations for subsequent content. The
                architecture separates observation, evaluation, and
                recommendation so decisions remain inspectable rather than
                hidden inside a single automated process.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                05 / Human-in-the-Loop Controls
              </h3>

              <p className="leading-7 text-black/65">
                Designed approval boundaries into the workflow so the system
                can progressively support more autonomous recommendations
                without automatically turning every AI-generated decision into
                an external action. Human review remains an explicit control
                point for consequential production decisions.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">System Architecture</h2>

          <div>
            <p className="text-lg leading-8 text-black/65">
              The architecture creates a continuous operational loop:
            </p>

            <p className="mt-6 font-medium leading-8">
              Content → Structured Queue → Publishing → Performance Signals →
              Evaluation → Recommendation → Human Approval → Next Action
            </p>

            <p className="mt-6 leading-7 text-black/65">
              This separates content generation from decision making and
              provides the structured data, evaluation layer, and approval
              controls needed for progressively more agentic operation.
            </p>
          </div>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">Outcome</h2>

          <div>
            <p className="text-lg leading-8 text-black/65">
              Transformed a manual content-production process into a structured
              production system with a persistent operational data layer,
              defined workflow states, feedback architecture, and explicit
              human-control boundaries.
            </p>

            <p className="mt-5 text-sm text-black/45">
              The architecture is being expanded progressively as performance
              data and evaluation logic mature, allowing automation to be
              introduced where it is measurable, observable, and appropriate.
            </p>
          </div>
        </section>

        <section className="border-t border-black/15 py-16">
          <h2 className="mb-6 text-2xl font-medium">
            Production System
          </h2>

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
