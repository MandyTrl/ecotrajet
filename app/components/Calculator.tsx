"use client";
import { useState, useContext, useEffect } from "react";
import { compareTransports } from "../utils/carbonCalculator";
import { fetchRoutes } from "../utils/fetchRoutes";
import { getDurationMin } from "../utils/travelDuration";
import { Transport, TransportMode } from "../utils/types";
import Button from "./UI/Buttons/Button";
import { CitiesSelector } from "./CitiesSelector";
import { TransportSelector } from "./TransportSelector";
import { CoordinatesContext, SummaryContext } from "../utils/Context";
import { useDistanceCalculator } from "../utils/hooks/useDistanceCalculator";

const isPlane = (mode: TransportMode) => mode === TransportMode.Plane;

export const Calculator = () => {
  const { coordinates } = useContext(CoordinatesContext);
  const { summary, updateSummary } = useContext(SummaryContext);
  const { distance, availableModes } = useDistanceCalculator(
    coordinates,
    updateSummary,
  );
  const [error, setError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [calculationCount, setCalculationCount] = useState<number>(0);

  // Effect runs after the commit, so the result card is rendered before scrolling
  useEffect(() => {
    if (calculationCount) document.getElementById("resultat")?.scrollIntoView();
  }, [calculationCount]);

  const hasMissingData: boolean = !(
    coordinates.from &&
    coordinates.to &&
    summary.transport
  );

  const handleCalculate = async () => {
    if (hasMissingData) {
      updateSummary({
        distance: 0,
        carbonEmission: 0,
        transport: null,
        route: null,
        noRouteFound: false,
      });
      setError(true);
      console.error("Missing input data");
      return;
    }

    const from = [coordinates.from!.lon, coordinates.from!.lat];
    const to = [coordinates.to!.lon, coordinates.to!.lat];
    const selected = summary.transport!.type;
    // Keeps the selected mode even if the new cities no longer allow it
    const modes = [...new Set([...availableModes, selected])];

    setIsLoading(true);
    const getRoute = await fetchRoutes(
      from,
      to,
      modes.filter((mode) => !isPlane(mode)),
      distance,
    );
    setIsLoading(false);

    const selectedRoute = isPlane(selected) ? null : getRoute(selected);
    if (!isPlane(selected) && !selectedRoute) return;

    // Plane: great-circle distance; ground modes: ORS road distance (great-circle fallback)
    const distanceOf = (mode: TransportMode) =>
      isPlane(mode) ? distance : (getRoute(mode)?.distanceKm ?? distance);
    const comparison = compareTransports(
      modes,
      distanceOf,
      summary.passengers,
      (mode) =>
        getDurationMin(mode, distanceOf(mode), getRoute(mode)?.durationMin),
    );

    updateSummary({
      distance: distanceOf(selected),
      carbonEmission:
        comparison.find(({ mode }) => mode === selected)?.emissionKg ?? 0,
      route: selectedRoute?.route ?? null,
      noRouteFound: selectedRoute?.noRouteFound ?? false,
      drawPlaneRoute: isPlane(selected),
      comparison,
      isSummaryVisible: true,
    });
    setError(false);
    setCalculationCount((count) => count + 1);
  };

  const handleTransport = (mode: Transport) => {
    updateSummary({
      transport: summary.transport?.type === mode.type ? null : mode,
      route: null,
      drawPlaneRoute: false,
    });
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-between">
      <div className="w-full">
        <h3 className="hidden md:block font-medium md:mb-5">
          Une fois ta destination choisie, sélectionne un moyen de transport.
        </h3>
        <CitiesSelector />

        <TransportSelector
          transport={summary.transport}
          availableModes={availableModes}
          onSelectTransport={handleTransport}
        />
      </div>

      {error && (
        <p className="self-start text-red-500 text-sm mt-2">
          Merci de sélectionner une ville valide et un mode de transport.
        </p>
      )}

      <Button
        text={isLoading ? "Calcul en cours…" : "Calculer"}
        disabled={hasMissingData || isLoading}
        onClick={handleCalculate}
      />
    </div>
  );
};
