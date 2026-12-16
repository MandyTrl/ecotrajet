import { Illustration } from "./UI/Illustration";
import walkingImg from "@/public/walking.svg";
import bicycleImg from "@/public/bicycle.svg";

export const WalkingSection = () => (
  <div className="w-full">
    <Illustration
      source={walkingImg}
      description="boy with dog walking"
      center
      loading="eager"
      className="w-72 md:w-96 dark:hidden"
    />
    <Illustration
      source={bicycleImg}
      description="boy with dog walking"
      center
      loading="eager"
      className="hidden w-72 md:w-96 dark:block"
    />

    <p className="text-sm font-medium tracking-wider text-center">
      Marche ou vélo, c&apos;est la meilleure option pour la planète et pour ta
      santé !
    </p>
  </div>
);
