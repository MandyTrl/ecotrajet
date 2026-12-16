import { Illustration } from "./UI/Illustration"
import walkingImg from "@/public/walking.svg"
import bicycleImg from "@/public/bicycle.svg"

export const WalkingSection = () => (
	<div className="w-full mb-2 lg:mb-10">
		<Illustration
			source={walkingImg}
			description="boy with dog walking"
			center
			loading="eager"
			className="dark:hidden"
		/>
		<Illustration
			source={bicycleImg}
			description="boy with dog walking"
			center
			loading="eager"
			className="hidden dark:block"
		/>

		<p className="text-sm mb-4 lg:mb-1 tracking-widder text-center">
			Marche ou vélo, c&apos;est la meilleure option pour la planète et pour
			ta santé !
		</p>
	</div>
)
