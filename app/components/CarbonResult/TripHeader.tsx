import {
  ArrowRight,
  Clock,
  Luggage,
  LucideIcon,
  UsersRound,
} from "lucide-react";
import { TransportMeta } from "@/app/utils/types";
import { formatDuration } from "@/app/utils/travelDuration";
import { Tooltip } from "../UI/Tooltip";

type TripHeaderProps = {
  from: string;
  to: string;
  transport: TransportMeta | null;
  distanceKm: number;
  durationMin?: number;
  passengers: number;
};

export const TripHeader = ({
  from,
  to,
  transport,
  distanceKm,
  durationMin,
  passengers,
}: TripHeaderProps) => {
  const chips: { text: string; hint: string; Icon?: LucideIcon }[] = [
    ...(transport
      ? [{ text: transport.name, hint: "Moyen de transport choisi", Icon: transport.Icon }]
      : []),
    { text: `${Math.round(distanceKm)} km`, hint: "Distance du trajet" },
    ...(durationMin
      ? [{ text: `≈ ${formatDuration(durationMin)}`, hint: "Temps de trajet moyen estimé", Icon: Clock }]
      : []),
    { text: `${passengers} pers.`, hint: "Nombre de passagers", Icon: UsersRound },
  ];

  return (
    <header className="flex flex-col gap-3">
      <h2 className="group flex flex-wrap items-center gap-x-2 text-xl font-semibold md:text-2xl">
        {from}
        <ArrowRight
          size={22}
          aria-label="vers"
          className="shrink-0 text-brand"
        />
        {to}
        <Luggage
          size={26}
          strokeWidth={2}
          aria-hidden
          className="hidden md:block group-hover:rotate-6 ease-in-out duration-200 transition-transform"
        />
      </h2>
      <ul className="flex flex-wrap gap-2 text-sm">
        {chips.map(({ text, hint, Icon }) => (
          <li key={text}>
            <Tooltip
              label={hint}
              className="flex items-center gap-1.5 rounded-full bg-field px-3 py-1"
            >
              {Icon && <Icon size={16} strokeWidth={1.5} aria-hidden />}
              {text}
            </Tooltip>
          </li>
        ))}
      </ul>
    </header>
  );
};
