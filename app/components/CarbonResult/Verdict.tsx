import { ModeComparison, TransportMode } from "@/app/utils/types";
import { TRANSPORT_MODES } from "@/app/utils/datas/transportModes";

type VerdictProps = {
  comparison: ModeComparison[];
  selectedMode: TransportMode | null;
};

// One-line takeaway: what the user would have saved with the most sober mode
export const Verdict = ({ comparison, selectedMode }: VerdictProps) => {
  const lowest = comparison[0];
  const selected = comparison.find(({ mode }) => mode === selectedMode);
  if (!lowest || !selected) return null;

  const savedKg = selected.emissionKg - lowest.emissionKg;

  return (
    <p className="rounded-xl bg-field px-4 py-3">
      {savedKg <= 0 ? (
        <>🌱 Tu as choisi l&apos;option la plus sobre, bravo !</>
      ) : (
        <>
          💡 En {TRANSPORT_MODES[lowest.mode].name.toLowerCase()}, tu aurais
          émis <b className="tabular-nums">{savedKg} kgCO₂ de moins</b>.
        </>
      )}
    </p>
  );
};
