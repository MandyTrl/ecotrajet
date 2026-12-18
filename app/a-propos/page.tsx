import Link from "next/link";
import { ArrowRight } from "lucide-react";
import worldHug from "@/public/world-hug.svg";
import { CustomLink } from "../components/UI/CustomLink";
import { Illustration } from "../components/UI/Illustration";

const highlights = [
  "Gratuit",
  "Indépendant",
  "Données publiques",
  "Open source",
];

export default function Project() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <header className="max-w-2xl">
        <h1 className="text-2xl md:text-3xl font-medium">À propos</h1>
        <p className="mt-3 md:text-lg text-ink-muted">
          Rendre l&apos;impact carbone d&apos;un voyage compréhensible, pour
          faire des choix plus éclairés.
        </p>
      </header>

      <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Illustration
          source={worldHug}
          description="a woman cuddles the Earth"
        />

        <div className="flex flex-col gap-4">
          <h2 className="text-xl md:text-2xl font-medium">Présentation</h2>
          <p>
            <span className="font-semibold">ecotrajet</span> est un projet
            indépendant, totalement gratuit qui utilise des données publiques et
            des ressources open-sources reconnues. Il estime l&apos;empreinte
            carbone générée d&apos;un déplacement en fonction du transport
            utilisé. Pour plus d&apos;informations à ce sujet veuillez consulter
            la page{" "}
            <CustomLink link="/calculs-et-sources" text=" Calculs et sources" />
            .
          </p>
          <p>
            Avec <span className="font-semibold">ecotrajet</span>, nous espérons
            sensibiliser davantage de personnes aux enjeux environnementaux et à
            l&apos;importance de choisir des moyens de transport moins polluants
            lorsque cela est possible.
          </p>

          <ul className="flex flex-wrap gap-2 pt-2">
            {highlights.map((label) => (
              <li
                key={label}
                className="rounded-full border border-field-border bg-field px-3 py-1 text-sm font-medium"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 rounded-card border border-field-border bg-field p-6 md:p-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-xl md:text-2xl font-medium">Origine du projet</h2>

        <div className="flex flex-col gap-4">
          <p>
            En tant que passionnée par la nature et les voyages, j&apos;ai créé{" "}
            <span className="font-semibold">ecotrajet</span> car j&apos;étais
            curieuse de connaître la responsabilité environnementale
            qu&apos;implique un voyage. Mon objectif est de rendre les données
            complexes accessibles à tous et de permettre à chacun de faire des
            choix plus éclairés.
          </p>
          <p>
            Cet outil est donc destiné à tous ceux soucieux de limiter leur
            bilan carbone ou curieux de connaître l&apos;impact de leur voyage.
          </p>
          <p>
            La première version a été développée et designée en un mois
            seulement. Des améliorations sont prévues, et nous sommes preneurs
            de tout retour constructif ou proposition pour rendre cette
            expérience meilleure.
          </p>
        </div>
      </section>

      <section className="flex flex-col items-center gap-6 text-center">
        <p className="max-w-xl md:text-lg">
          Merci de votre enthousiasme et d&apos;utiliser{" "}
          <span className="font-semibold">ecotrajet</span> pour vos simulations
          d&apos;empreinte carbone !
        </p>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-xl bg-brand-strong px-6 py-3 text-white transition-colors duration-200 hover:bg-brand-hover hover:text-on-brand-hover"
        >
          Calculer mon trajet
          <ArrowRight
            size={18}
            aria-hidden
            className="transition-transform motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </section>
    </div>
  );
}
