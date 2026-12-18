import { ReactNode } from "react";

type CalculationStep = {
  title: string;
  content: ReactNode;
};

const Formula = ({ children }: { children: ReactNode }) => (
  <p className="overflow-x-auto rounded-xl border border-field-border bg-field px-4 py-3 font-mono text-sm">
    {children}
  </p>
);

export const calculationSteps: CalculationStep[] = [
  {
    title: "Coût de fabrication",
    content: (
      <p>
        Comprend l&apos;acheminement des ressources et la fabrication du
        véhicule.
      </p>
    ),
  },
  {
    title: "Distances selon le mode de transport",
    content: (
      <>
        <ul className="list-disc list-inside flex flex-col gap-1">
          <li>
            <b>Voiture et bus</b> : distance par la route, calculée par ORS.
          </li>
          <li>
            <b>Train</b> : distance réelle des voies ferrées, d&apos;après le
            trajet proposé par Transitous à partir des horaires des réseaux.
            Seuls les trains et métros sont comptés : la marche jusqu&apos;à la
            gare n&apos;émet pas de CO₂. Si aucun horaire n&apos;est disponible,
            la distance par la route est utilisée et la carte affiche une ligne
            droite.
          </li>
          <li>
            <b>Avion</b> : distance à vol d&apos;oiseau (voir Haversine
            ci-dessous).
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Durée estimée",
    content: (
      <>
        <ul className="list-disc list-inside flex flex-col gap-1">
          <li>
            <b>Voiture</b> : durée de conduite calculée par ORS.
          </li>
          <li>
            <b>Train</b> : durée de gare à gare d&apos;après les horaires
            (Transitous), correspondances comprises, pour un départ un mardi
            matin. La marche jusqu&apos;à la gare n&apos;est pas comptée. Sans
            horaire disponible, la durée est estimée avec une vitesse moyenne :
            70 km/h sous 100 km (trains régionaux), 100 km/h jusqu&apos;à 400 km
            (Intercités) et 155 km/h au-delà (vitesse réelle moyenne des TGV
            selon l&apos;ARAFER, en 2016).
          </li>
          <li>
            <b>Bus</b> : distance par la route divisée par une vitesse moyenne
            de 75 km/h (un Paris → Lyon dure environ 6 h en autocar d&apos;après
            l&apos;Autorité de régulation des transports).
          </li>
          <li>
            <b>Avion</b> : temps de vol seul, sans le temps passé à
            l&apos;aéroport.
          </li>
        </ul>
        <Formula>
          Durée avion = Distance Haversine(km) / 800 km/h + 30 min
        </Formula>
        <p className="text-sm text-ink-muted">
          800 km/h est la vitesse de croisière moyenne d&apos;un avion de ligne
          ; les 30 min couvrent le roulage, le décollage, la montée et la
          descente.
        </p>
      </>
    ),
  },
  {
    title: "Haversine 🐦‍⬛",
    content: (
      <>
        <p>
          La méthode de Haversine est une formule mathématique utilisée pour
          calculer la distance &quot;à vol d&apos;oiseau&quot; entre deux points
          sur la surface d&apos;une sphère, comme la Terre.
        </p>
        <p>
          Nous avons utilisé cette méthode pour pouvoir calculer les voyages en
          avion.
        </p>
      </>
    ),
  },
  {
    title: "Émissions",
    content: (
      <>
        <p>
          D&apos;après la base de données <b>Base Empreinte</b>, une moyenne a
          été calculée pour regrouper l&apos;impact des différents types de
          carburants. Cette moyenne est ensuite ajustée en fonction de la
          distance (courte, longue, mixte).
        </p>
        <p className="text-sm text-ink-muted">
          <b>N.B.</b> Si vous souhaitez aller plus loin et avoir une meilleure
          granularité nous vous recommandons de vous référer à Base Empreinte®.
        </p>
        <div className="flex flex-col gap-3 rounded-xl border border-line p-4 md:p-5">
          <p className="font-medium">Exemple pour un trajet en voiture 🚗</p>
          <p>
            Pour une distance comprise entre 0 et 50 km, le facteur
            d&apos;émission est estimé à 131 gCO₂. Au-delà, il est réduit à 107
            gCO₂.
          </p>
          <Formula>
            Emissions = Distance(km) x Facteur d’émission(gCO₂/pkm)
          </Formula>
        </div>
      </>
    ),
  },
  {
    title: "Impact total",
    content: <Formula>Impact = Emissions + coût de fabrication</Formula>,
  },
];
