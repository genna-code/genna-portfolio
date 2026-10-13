export default function Home() {
  return (
    <main
      id="top"
      className="min-h-screen bg-[#f5f2ec] text-[#111111]"
    >
      <section className="mx-auto max-w-6xl px-6 py-8 md:px-10">
        <nav className="flex items-center justify-between border-b border-black/15 pb-5">
          <a
            href="#top"
            className="text-sm font-semibold tracking-[0.18em] hover:opacity-60"
          >
            GENNA BARBARA ZIMMEL
          </a>

          <div className="hidden gap-6 text-sm md:flex">
            <a href="#work" className="hover:opacity-60">
              Work
            </a>

            <a href="#about" className="hover:opacity-60">
              About
            </a>

            <a href="#writing" className="hover:opacity-60">
              Writing
            </a>

            <a href="#contact" className="hover:opacity-60">
              Contact
            </a>
          </div>
        </nav>

        <section className="flex min-h-[75vh] flex-col justify-center py-20">
          <p className="mb-5 text-sm uppercase tracking-[0.18em] text-black/55">
            Technical Project Manager · AI Implementation · CRM Automation
          </p>

          <h1 className="max-w-5xl text-5xl font-medium leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Technical implementation.
            <br />
            Real systems.
            <br />
            Measurable outcomes.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-black/65 md:text-xl">
            I implement AI systems, automation, and CRM architecture with the
            governance and change-management thinking most technical rollouts
            skip.
          </p>
        </section>

        <section id="work" className="border-t border-black/15 py-20">
          <p className="mb-10 text-sm uppercase tracking-[0.18em] text-black/50">
            Selected Work
          </p>

          <div className="divide-y divide-black/15 border-y border-black/15">
            <a
              href="/work/sibyl-ai"
              className="group grid gap-3 py-8 md:grid-cols-[1fr_2fr_auto] md:items-center"
            >
              <span className="text-sm text-black/50">01</span>

              <div>
                <h2 className="text-3xl font-medium">Sibyl AI</h2>

                <p className="mt-2 text-black/55">
                  AI architecture, memory systems, safety logic and product
                  implementation.
                </p>
              </div>

              <span className="text-2xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="/work/aura-crm"
              className="group grid gap-3 py-8 md:grid-cols-[1fr_2fr_auto] md:items-center"
            >
              <span className="text-sm text-black/50">02</span>

              <div>
                <h2 className="text-3xl font-medium">Aura CRM</h2>

                <p className="mt-2 text-black/55">
                  CRM infrastructure, lifecycle strategy and automation.
                </p>
              </div>

              <span className="text-2xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="/work/ai-governance"
              className="group grid gap-3 py-8 md:grid-cols-[1fr_2fr_auto] md:items-center"
            >
              <span className="text-sm text-black/50">03</span>

              <div>
                <h2 className="text-3xl font-medium">
                  AI Governance & Orchestration
                </h2>

                <p className="mt-2 text-black/55">
                  Agent architecture, governance controls and implementation
                  research.
                </p>
              </div>

              <span className="text-2xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="/work/agentic-ai"
              className="group grid gap-3 py-8 md:grid-cols-[1fr_2fr_auto] md:items-center"
            >
              <span className="text-sm text-black/50">04</span>

              <div>
                <h2 className="text-3xl font-medium">
                  Agentic AI / Production Systems
                </h2>

                <p className="mt-2 text-black/55">
                  Agent orchestration, automated evaluation, performance
                  feedback and human-controlled iteration.
                </p>
              </div>

              <span className="text-2xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </section>

        <section
          id="about"
          className="grid gap-12 border-t border-black/15 py-20 md:grid-cols-2"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-black/50">
              What I Work On
            </p>
          </div>

          <div className="space-y-8 text-lg">
            <div>
              <h3 className="font-semibold">AI Implementation</h3>

              <p className="mt-2 text-black/60">
                Conversational systems, context and memory architecture, agent
                workflows, evaluation and governance.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">CRM & Automation</h3>

              <p className="mt-2 text-black/60">
                Salesforce, Airtable, workflow automation, segmentation and
                operational architecture.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Technical Project Delivery</h3>

              <p className="mt-2 text-black/60">
                Cross-functional delivery, technical audits, project recovery,
                stakeholder management and implementation.
              </p>
            </div>
          </div>
        </section>

        <section id="writing" className="border-t border-black/15 py-20">
          <p className="mb-10 text-sm uppercase tracking-[0.18em] text-black/50">
            Writing & Insights
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            <a
              href="https://www.brainzmagazine.com/executive-contributor/genna-barbara-zimmel"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black/15 p-6 transition hover:bg-black hover:text-white"
            >
              <p className="text-sm uppercase tracking-[0.15em] opacity-55">
                Brainz Magazine
              </p>

              <h3 className="mt-12 text-2xl font-medium">
                AI, systems and executive thought leadership
              </h3>
            </a>

            <a
              href="https://substack.com/@gennabarbarazimmel"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black/15 p-6 transition hover:bg-black hover:text-white"
            >
              <p className="text-sm uppercase tracking-[0.15em] opacity-55">
                Substack
              </p>

              <h3 className="mt-12 text-2xl font-medium">
                Local code updates, app development and product releases
              </h3>
            </a>

            <a
              href="https://www.linkedin.com/in/genna-zimmel-a300b1137/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black/15 p-6 transition hover:bg-black hover:text-white"
            >
              <p className="text-sm uppercase tracking-[0.15em] opacity-55">
                LinkedIn
              </p>

              <h3 className="mt-12 text-2xl font-medium">
                Projects, technical thinking and industry commentary
              </h3>
            </a>
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-black/15 py-24 text-center"
        >
          <p className="text-sm uppercase tracking-[0.18em] text-black/50">
            Let's Work Together
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-medium tracking-tight md:text-6xl">
            Need someone who can take a technical project from messy to working?
          </h2>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="mailto:genna@torussolutions.io"
              className="bg-black px-7 py-4 text-sm font-semibold text-white transition hover:opacity-80"
            >
              Email Me
            </a>

            <a
              href="https://torussolutions.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black px-7 py-4 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              Torus Solutions ↗
            </a>

            <a
              href="https://t.me/SibylTorus_bot?start=torus"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black px-7 py-4 text-sm font-semibold transition hover:bg-black hover:text-white"
            >
              Chat About Your Project HERE ↗
            </a>
          </div>
        </section>

        <footer className="flex flex-col gap-3 border-t border-black/15 py-8 text-sm text-black/50 md:flex-row md:justify-between">
          <span>© 2026 Genna Barbara Zimmel</span>

          <span>
            Technical Project Management · AI · CRM · Automation
          </span>
        </footer>
      </section>
    </main>
  );
}