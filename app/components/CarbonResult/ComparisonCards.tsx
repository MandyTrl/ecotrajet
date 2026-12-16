import clsx from "clsx";
import { ModeComparison, TransportMode } from "@/app/utils/types";
import { TRANSPORT_MODES, modeColor } from "@/app/utils/datas/transportModes";

type ComparisonProps = {
  comparison: ModeComparison[];
  selectedMode: TransportMode | null;
};

// Variant B: one card per mode, ranked; the most sober one is outlined
export const ComparisonCards = ({ comparison, selectedMode }: ComparisonProps) => {
  const lowestKg = comparison[0]?.emissionKg ?? 0;

  return (
    <ul className="grid grid-cols-2 gap-3">
      {comparison.map(({ mode, emissionKg, distanceKm }, index) => {
        const { name, Icon } = TRANSPORT_MODES[mode];
        const isLowest = index === 0;

        return (
          <li
            key={mode}
            className={clsx(
              "relative flex flex-col gap-2 overflow-hidden rounded-card border p-4 pt-5",
              isLowest ? "border-brand ring-1 ring-brand" : "border-line",
            )}
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: modeColor(mode) }} />

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-medium">
                <Icon size={20} strokeWidth={1.5} aria-hidden />
                {name}
              </span>
              {mode === selectedMode && <span className="text-xs text-ink-muted">ton choix</span>}
            </div>

            <p className="tabular-nums">
              <span className="text-2xl font-semibold">{emissionKg}</span>
              <span className="text-sm"> kgCO₂</span>
            </p>

            <p className="text-xs text-ink-muted tabular-nums">
              {isLowest
                ? "🌱 le plus sobre"
                : `×${lowestKg ? Math.round(emissionKg / lowestKg) : "–"} vs le plus sobre`}
              {` · ${Math.round(distanceKm)} km`}
            </p>
          </li>
        );
      })}
    </ul>
  );
};
