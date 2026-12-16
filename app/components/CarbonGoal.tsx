import { ArrowRight } from "lucide-react";

export const CarbonGoal = () => (
  <aside className="grid gap-8 rounded-card bg-brand-deep p-6 text-white md:p-10 lg:grid-cols-[auto_1fr] lg:gap-12">
    <div className="self-center text-center">
      <div className="flex items-center justify-center gap-4 md:gap-6">
        <p className="text-4xl md:text-5xl font-semibold">9 t</p>
        <ArrowRight size={28} aria-hidden className="shrink-0 text-mint" />
        <p className="text-4xl md:text-5xl font-semibold text-mint">2 t</p>
      </div>
      <p className="mt-2 text-xs text-mint">de CO₂ par Français et par an</p>
    </div>

    <div className="flex flex-col gap-3">
      <h3 className="text-lg md:text-xl font-medium">
        🎯 2 tonnes: l&apos;objectif carbone à atteindre
      </h3>
      <p>
        Selon l&apos;ADEME, l&apos;empreinte carbone moyenne d&apos;un français
        est de 9 tonnes par an, soit <b>+125% qu&apos;en 2019</b> 🚨. Face à ce
        constat alarmant, <strong>L&apos;Accord de Paris</strong> est signé le
        12 décembre 2015 lors de la <strong>COP21</strong>.
      </p>
      <p className="font-medium">Quel est l&apos;objectif de cet accord ?</p>
      <p>
        Il est avant tout de ralentir le réchauffement climatique en limitant
        l&apos;augmentation des températures sous les 2 °C (idéalement 1,5 °C).
        Pour y parvenir, cet accord engage un changement systémique impliquant
        les gouvernements, les industries mais également les citoyens. En
        résumé, chaque individu devrait réduire son empreinte à{" "}
        <strong>2 tonnes de CO₂</strong> pour limiter les impacts du
        changements climatique.
      </p>
    </div>
  </aside>
);
