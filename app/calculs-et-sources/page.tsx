import { ReactNode } from "react";
import { SourceCard } from "../components/UI/SourceCard";
import { CarbonGoal } from "../components/CarbonGoal";
import { apiSources, otherSources } from "../utils/datas/sources";
import { calculationSteps } from "../utils/datas/calculations";

const sections = {
  api: "API",
  calcul: "Calcul",
  "autres-sources": "Autres sources",
};

type SectionId = keyof typeof sections;

const Section = ({ id, children }: { id: SectionId; children: ReactNode }) => (
  <section id={id} className="flex scroll-mt-28 flex-col gap-6">
    <h2 className="text-xl md:text-2xl font-medium">{sections[id]}</h2>
    {children}
  </section>
);

export default function CalculationAndSources() {
  return (
    <div className="flex flex-col gap-10 md:gap-14">
      <header className="max-w-2xl">
        <h1 className="text-2xl md:text-3xl font-medium">Calculs et sources</h1>
        <p className="mt-3 md:text-lg text-ink-muted">
          D&apos;où viennent les chiffres d&apos;ecotrajet et comment ils sont
          calculés.
        </p>
      </header>

      <div className="flex flex-col gap-12 lg:grid lg:grid-cols-[11rem_1fr] lg:gap-16">
        <nav aria-label="Sommaire" className="lg:sticky lg:top-8 lg:self-start">
          <p className="mb-3 hidden text-xs font-medium uppercase tracking-wider text-ink-muted lg:block">
            Sommaire
          </p>
          <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:pb-0">
            {Object.entries(sections).map(([id, title]) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="block rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-brand lg:rounded-none lg:border-0 lg:border-l-2 lg:px-3 lg:hover:text-brand-strong dark:lg:hover:text-mint"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col gap-16 md:gap-20">
          <Section id="api">
            <div className="grid gap-4 md:grid-cols-2">
              {apiSources.map((source) => (
                <SourceCard key={source.title} {...source} />
              ))}
            </div>
          </Section>

          <Section id="calcul">
            {calculationSteps.map(({ title, content }) => (
              <article
                key={title}
                className="flex flex-col gap-3 rounded-card border border-line p-5 md:p-8"
              >
                <h3 className="text-lg font-medium">{title}</h3>
                {content}
              </article>
            ))}

            <CarbonGoal />
          </Section>

          <Section id="autres-sources">
            <div className="grid gap-4 md:grid-cols-2">
              {otherSources.map((source) => (
                <SourceCard key={source.title} {...source} />
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
