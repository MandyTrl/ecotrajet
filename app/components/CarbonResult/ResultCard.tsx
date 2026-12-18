"use client";
import { useContext } from "react";
import { CoordinatesContext, SummaryContext } from "@/app/utils/Context";
import { TRANSPORT_MODES } from "@/app/utils/datas/transportModes";
import { TripHeader } from "./TripHeader";
import { BudgetBar } from "./BudgetBar";
import { Verdict } from "./Verdict";
import { ComparisonBars } from "./ComparisonBars";
import { EquivalenceTiles } from "./EquivalenceTiles";

// Follows the user's questions: how much? is it a lot? could I do better? what does it mean?
export const ResultCard = () => {
  const { summary } = useContext(SummaryContext);
  const { from, to } = useContext(CoordinatesContext).coordinates;
  const selectedMode = summary.transport?.type ?? null;

  return (
    <section className="flex flex-col gap-5">
      <TripHeader
        from={from?.name ?? ""}
        to={to?.name ?? ""}
        transport={selectedMode ? TRANSPORT_MODES[selectedMode] : null}
        distanceKm={summary.distance}
        durationMin={
          summary.comparison.find(({ mode }) => mode === selectedMode)
            ?.durationMin
        }
        passengers={summary.passengers}
      />

      <article className="flex flex-col gap-8 rounded-card border border-line p-5 md:p-8">
        <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <div>
            <p className="text-sm text-ink-muted">Émissions estimées</p>
            <p className="tabular-nums">
              <span className="text-5xl font-semibold md:text-6xl">
                {summary.carbonEmission}
              </span>
              <span className="ml-2 text-xl">kgCO₂</span>
            </p>
          </div>
          <BudgetBar emissionKg={summary.carbonEmission} />
        </div>

        {summary.comparison.length > 1 && (
          <Verdict
            comparison={summary.comparison}
            selectedMode={selectedMode}
          />
        )}

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {summary.comparison.length > 1 && (
            <section className="flex flex-col gap-5">
              <h3 className="text-sm text-ink-muted">
                Et avec les autres moyens de transport ?
              </h3>
              <ComparisonBars
                comparison={summary.comparison}
                selectedMode={selectedMode}
              />
            </section>
          )}

          <EquivalenceTiles emissionKg={summary.carbonEmission} />
        </div>
      </article>
    </section>
  );
};
