import clsx from "clsx";
import { ModeComparison, TransportMode } from "@/app/utils/types";
import { TRANSPORT_MODES, modeColor } from "@/app/utils/datas/transportModes";
import { formatDuration } from "@/app/utils/travelDuration";
import { SelectedBadge } from "./SelectedBadge";

type ComparisonProps = {
  comparison: ModeComparison[];
  selectedMode: TransportMode | null;
};

// Ratio when it can be computed, difference when the most sober mode rounds to 0 kg
const gapLabel = (index: number, emissionKg: number, lowestKg: number) => {
  if (index === 0) return "🌱 le plus sobre";
  if (emissionKg === lowestKg) return "🌱 aussi sobre";
  return lowestKg
    ? `×${Math.round(emissionKg / lowestKg)} vs le plus sobre`
    : `+${emissionKg} kgCO₂ vs le plus sobre`;
};

// Ranked horizontal bars, length proportional to the emission
export const ComparisonBars = ({
  comparison,
  selectedMode,
}: ComparisonProps) => {
  const maxKg = Math.max(...comparison.map(({ emissionKg }) => emissionKg), 1);
  const lowestKg = comparison[0]?.emissionKg ?? 0;

  return (
    <ul className="flex flex-1 flex-col justify-between gap-5">
      {comparison.map(
        ({ mode, emissionKg, distanceKm, durationMin }, index) => {
          const { name, Icon } = TRANSPORT_MODES[mode];
          const isSelected = mode === selectedMode;

          return (
            <li key={mode}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span
                  className={clsx(
                    "flex items-center gap-2",
                    isSelected && "font-semibold",
                  )}
                >
                  <Icon size={20} strokeWidth={1.5} aria-hidden />
                  {name}
                  {isSelected && <SelectedBadge />}
                </span>

                <span className="whitespace-nowrap font-semibold tabular-nums">
                  {emissionKg} kgCO₂
                </span>
              </div>

              <div className="h-3 rounded-full bg-line">
                <div
                  className="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
                  style={{
                    width: `${Math.max((emissionKg / maxKg) * 100, 2)}%`,
                    backgroundColor: modeColor(mode),
                  }}
                />
              </div>

              <p className="mt-1.5 text-xs text-ink-muted tabular-nums">
                {gapLabel(index, emissionKg, lowestKg)}
                {` · ${Math.round(distanceKm)} km`}
                {durationMin ? ` · ≈ ${formatDuration(durationMin)}` : null}
              </p>
            </li>
          );
        },
      )}
    </ul>
  );
};
