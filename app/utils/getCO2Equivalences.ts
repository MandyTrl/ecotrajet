import { Equivalence } from "./types";

type EquivalenceSource = {
  emoji: string;
  label: { one: string; other: string };
  kgPerUnit: number;
};

const SOURCES: EquivalenceSource[] = [
  // ADEME Impact CO2 (Agribalyse 3.2): 4.97 kgCO2e per meal
  {
    emoji: "🥩",
    label: { one: "Repas avec du bœuf", other: "Repas avec du bœuf" },
    kgPerUnit: 4.97,
  },
  // 24 kWh/day on average × 0.2 kgCO2e/kWh
  {
    emoji: "🔥",
    label: {
      one: "Jour de chauffage électrique",
      other: "Jours de chauffage électrique",
    },
    kgPerUnit: 24 * 0.2,
  },
  {
    emoji: "👖",
    label: { one: "Jean acheté", other: "Jeans achetés" },
    kgPerUnit: 33,
  },
  {
    emoji: "📱",
    label: { one: "Smartphone fabriqué", other: "Smartphones fabriqués" },
    kgPerUnit: 50,
  },
];

// French plural rules: 0 and 1 are "one", the rest "other" (or "many" for millions)
const pluralRules = new Intl.PluralRules("fr-FR");

export const getCO2Equivalences = (co2Kg: number): Equivalence[] =>
  SOURCES.map(({ emoji, label, kgPerUnit }) => {
    const value = Math.round(co2Kg / kgPerUnit);
    return {
      emoji,
      value,
      label: pluralRules.select(value) === "one" ? label.one : label.other,
    };
  }).filter(({ value }) => value > 0);
