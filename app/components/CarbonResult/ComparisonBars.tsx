import clsx from "clsx";
import { ModeComparison, TransportMode } from "@/app/utils/types";
import { TRANSPORT_MODES, modeColor } from "@/app/utils/datas/transportModes";

type ComparisonProps = {
  comparison: ModeComparison[];
  selectedMode: TransportMode | null;
};

// Variant A: ranked horizontal bars, length proportional to the emission
export const ComparisonBars = ({ comparison, selectedMode }: ComparisonProps) => {
  const maxKg = Math.max(...comparison.map(({ emissionKg }) => emissionKg), 1);
  const lowestKg = comparison[0]?.emissionKg ?? 0;

  return (
    <ul className="flex flex-col gap-5">
      {comparison.map(({ mode, emissionKg, distanceKm }, index) => {
        const { name, Icon } = TRANSPORT_MODES[mode];
        const isSelected = mode === selectedMode;

        return (
          <li key={mode}>
            <div className="mb-2 flex items-end justify-between gap-3">
              <span className={clsx("flex items-center gap-2", isSelected && "font-semibold")}>
                <Icon size={20} strokeWidth={1.5} aria-hidden />
                {name}
                {isSelected && <span className="text-xs font-normal text-ink-muted">· ton choix</span>}
              </span>

              <span className="text-right tabular-nums">
                <span className="font-semibold">{emissionKg} kgCO₂</span>
                <span className="block text-xs text-ink-muted">
                  {index === 0
                    ? `🌱 le plus sobre · ${Math.round(distanceKm)} km`
                    : `×${lowestKg ? Math.round(emissionKg / lowestKg) : "–"} · ${Math.round(distanceKm)} km`}
                </span>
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
          </li>
        );
      })}
    </ul>
  );
};
