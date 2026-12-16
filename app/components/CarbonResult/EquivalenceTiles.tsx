import { getCO2Equivalences } from "@/app/utils/getCO2Equivalences";

export const EquivalenceTiles = ({ emissionKg }: { emissionKg: number }) => {
  const equivalences = getCO2Equivalences(emissionKg);
  if (!equivalences.length) return null;

  return (
    <section className="flex flex-col">
      <h3 className="mb-3 text-sm text-ink-muted">Ce qui équivaut à</h3>
      <ul className="grid flex-1 auto-rows-fr grid-cols-2 gap-3">
        {equivalences.map(({ emoji, label, value }) => (
          <li
            key={emoji}
            className="group relative flex min-h-32 flex-col justify-end overflow-hidden rounded-xl bg-field p-4"
          >
            {/* Oversized emoji, clipped by the tile and faded toward the background */}
            <span
              aria-hidden
              className="pointer-events-none absolute -top-3 -right-4 rotate-12 select-none text-8xl opacity-50 mask-[linear-gradient(to_bottom_left,black,transparent_80%)] transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none"
            >
              {emoji}
            </span>
            <span className="relative text-3xl font-semibold tabular-nums">
              {value}
            </span>
            <span className="relative text-sm leading-snug">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
