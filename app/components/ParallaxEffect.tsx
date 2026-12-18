"use client";
import { useContext } from "react";
import Image from "next/image";
import clsx from "clsx";
import { SummaryContext } from "../utils/Context";
import hikingImg from "@/public/hikking.avif";
import trainTravelImg from "@/public/train-travel.jpg";

const highlightClassName =
  "underline underline-offset-4 decoration-4 decoration-brand";

export const ParallaxEffect = ({
  className = "h-64 md:h-80 rounded-card",
}: {
  className?: string;
}) => {
  const { summary } = useContext(SummaryContext);

  return (
    <section className={clsx("parallax-banner relative overflow-clip", className)}>
      <div className="parallax-layer absolute inset-x-0 top-[-15%] h-[130%]">
        <Image
          src={summary.isSummaryVisible ? hikingImg : trainTravelImg}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1152px) 1024px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-6 bg-black/20 shadow-vignette">
        <p className="text-center text-balance text-white text-2xl md:text-4xl italic font-bold">
          {summary.isSummaryVisible ? (
            <>
              Découvrir le monde, c’est aussi en{" "}
              <span className={highlightClassName}>prendre soin</span>.
            </>
          ) : (
            <>
              Choisir son <span className={highlightClassName}>chemin</span>,
              c’est aussi choisir son{" "}
              <span className={highlightClassName}>impact</span>.
            </>
          )}
        </p>
      </div>
    </section>
  );
};
