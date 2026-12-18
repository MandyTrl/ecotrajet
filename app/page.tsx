import { Calculator } from "./components/Calculator";
import { WalkingSection } from "./components/WalkingSection";
import { MapContainer } from "./components/UI/MapContainer";
import { CarbonResult } from "./components/CarbonResult/Layout";
import { ParallaxEffect } from "./components/ParallaxEffect";

export default function Home() {
  return (
    <div className="w-full flex flex-col gap-8 md:gap-16">
      <section>
        <h1 className="w-full text-center text-2xl font-medium mb-1">
          Calcule l&apos;empreinte carbone de ton prochain voyage
        </h1>

        <p className="text-sm font-medium tracking-wider text-center mb-3 md:mb-5">
          Marche ou vélo, c&apos;est la meilleure option pour la planète et pour
          ta santé !
        </p>

        <WalkingSection />
      </section>

      <section className="grid gap-6 md:gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16 md:p-8 lg:p-10 md:rounded-card md:border border-line">
        <Calculator />
        <MapContainer />
      </section>

      <CarbonResult />

      {/* On mobile the banner lives in the footer */}
      <ParallaxEffect className="hidden md:block h-80 rounded-card" />
    </div>
  );
}
