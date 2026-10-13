import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aura CRM Case Study",
};

export default function AuraCaseStudy() {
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
            Case Study 02 · CRM & Automation
          </p>

          <h1 className="text-5xl font-medium tracking-tight md:text-7xl">
            Aura CRM
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-8 text-black/65">
            Building and evolving CRM infrastructure, customer segmentation,
            lifecycle workflows, and operational systems over a long-term
            engagement.
          </p>
        </header>

        <section className="grid gap-8 border-y border-black/15 py-10 md:grid-cols-3">
          <div>
            <p className="text-sm text-black/45">Role</p>
            <p className="mt-2 font-medium">
              CRM Strategy & Technical Project Delivery
            </p>
          </div>

          <div>
            <p className="text-sm text-black/45">Focus</p>
            <p className="mt-2 font-medium">
              CRM Architecture · Segmentation · Automation
            </p>
          </div>

          <div>
            <p className="text-sm text-black/45">Engagement</p>
            <p className="mt-2 font-medium">Long-term · 2014–2024</p>
          </div>
        </section>

        <section className="grid gap-12 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">The Challenge</h2>

          <p className="text-lg leading-8 text-black/65">
            As the business grew, customer data, communication workflows, and
            lifecycle management needed to become more structured and usable.
            The challenge was to create CRM processes that supported business
            decisions rather than simply storing contact information.
          </p>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">My Role & Constraints</h2>

          <p className="text-lg leading-8 text-black/65">
            I worked across CRM infrastructure, segmentation, lifecycle
            strategy, process design, and implementation. The work evolved
            alongside the business over several years, which meant improving
            systems incrementally while maintaining continuity with existing
            operations.
          </p>
        </section>

        <section className="border-t border-black/15 py-16">
          <h2 className="mb-10 text-2xl font-medium">What I Implemented</h2>

          <div className="space-y-10">
            <div className="grid gap-4 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                01 / CRM Infrastructure
              </h3>

              <p className="leading-7 text-black/65">
                Structured customer and operational data so it could support
                repeatable workflows, reporting, and more reliable decision
                making across the business.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                02 / Customer Segmentation
              </h3>

              <p className="leading-7 text-black/65">
                Built segmentation frameworks using customer behavior,
                purchasing patterns, and engagement signals to support more
                targeted communication and lifecycle strategy.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                03 / Lifecycle Automation
              </h3>

              <p className="leading-7 text-black/65">
                Designed workflows around customer communication, follow-up,
                retention, and repeat engagement, reducing reliance on purely
                manual processes.
              </p>
            </div>

            <div className="grid gap-4 border-t border-black/10 pt-10 md:grid-cols-[1fr_2fr]">
              <h3 className="text-lg font-semibold">
                04 / Business Alignment
              </h3>

              <p className="leading-7 text-black/65">
                Worked directly with leadership to connect CRM structure and
                customer data with pricing, retention, and broader commercial
                decisions.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-12 border-t border-black/15 py-16 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-medium">Outcome</h2>

          <div>
            <p className="text-lg leading-8 text-black/65">
              Established a more structured CRM and lifecycle framework that
              supported segmentation, customer management, and long-term
              operational decision making.
            </p>

            <ul className="mt-6 space-y-3 text-lg leading-8 text-black/65">
              <li>
                Automated online member onboarding so new customers anywhere
                in Canada could order the same day they signed up, compared
                with the week or more competitors took to process
                applications manually.
              </li>
              <li>
                Scaled onboarding to handle 20 to 400 new member applications
                a day.
              </li>
              <li>
                Ran a Salesforce environment holding 10,000+ customer records,
                used daily by 15 staff across HR, client acquisition, mail
                order and customer service.
              </li>
            </ul>
          </div>
        </section>

        <footer className="border-t border-black/15 py-8 text-sm text-black/50">
          © 2026 Genna Barbara Zimmel
        </footer>
      </div>
    </main>
  );
}