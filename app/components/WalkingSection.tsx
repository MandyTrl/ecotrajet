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
      className="w-72 dark:hidden"
    />
    <Illustration
      source={bicycleImg}
      description="boy with dog walking"
      center
      loading="eager"
      className="hidden w-72 dark:block"
    />
  </div>
);
