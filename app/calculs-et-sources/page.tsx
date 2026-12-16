import { ReactNode } from "react"
import clsx from "clsx"
import { SourceCard } from "../components/UI/SourceCard"
import { apiSources, otherSources } from "../utils/datas/sources"

const Section = ({
	title,
	children,
	className,
}: {
	title: string
	children: ReactNode
	className?: string
}) => (
	<div className={clsx("flex flex-col gap-y-3", className)}>
		<h2 className="text-xl font-medium border-b-2 border-emerald-200">
			{title}
		</h2>
		<div className="flex flex-col gap-y-6 lg:gap-y-8">{children}</div>
	</div>
)

const formulaClassName =
	"mt-1 bg-[#E8FCF2] dark:bg-emerald-300 text-slate-900 py-5 px-2 font-medium"

export default function CalculationAndSources() {
	return (
		<div className="w-full flex flex-col mt-10 md:mt-16">
			<h1 className="text-2xl md:text-3xl font-medium mb-4 md:mb-10">
				Calculs et sources
			</h1>

			<Section title="API" className="mb-10 md:mb-20">
				{apiSources.map((source) => (
					<SourceCard key={source.title} {...source} />
				))}
			</Section>

			<Section title="Calcul" className="mb-10 md:mb-20">
				<div>
					<h3 className="text-lg">Coût de fabrication</h3>
					<p>
						Comprend l&apos;acheminement des ressources et la fabrication du
						véhicule.
					</p>
				</div>

				<div>
					<h3 className="text-lg">Haversine 🐦‍⬛</h3>
					<p>
						La méthode de Haversine est une formule mathématique utilisée pour
						calculer la distance &quot;à vol d&apos;oiseau&quot; entre deux
						points sur la surface d&apos;une sphère, comme la Terre.
					</p>
					<p>
						Nous avons utilisé cette méthode pour pouvoir calculer les voyages
						en avion.
					</p>
				</div>

				<div>
					<h3 className="text-lg">Émissions</h3>
					<p>
						D&apos;après la base de données <b>Base Empreinte</b>, une moyenne a
						été calculée pour regrouper l&apos;impact des différents types de
						carburants. Cette moyenne est ensuite ajustée en fonction de la
						distance (courte, longue, mixte).
					</p>
					<p className="mt-2 text-sm">
						<b>N.B.</b> Si vous souhaitez aller plus loin et avoir une meilleure
						granularité nous vous recommandons de vous référer à Base
						Empreinte®.
					</p>
					<p className="flex w-full lg:hover:px-6 lg:w-fit mt-6 mb-2 p-2 border border-emerald-900 dark:border-emerald-200 rounded-md duration-300 transition-all ease-in-out">
						Exemple pour un trajet en voiture 🚗{" "}
					</p>
					<p>
						Pour une distance comprise entre 0 et 50 km, le facteur
						d&apos;émission est estimé à 131 gCO₂. Au-delà, il est réduit à 107
						gCO₂.
					</p>
					<p className={formulaClassName}>
						Emissions = Distance(km) x Facteur d’émission(gCO₂/pkm)
					</p>
				</div>

				<div>
					<h3 className="text-lg">Impact total</h3>
					<p className={formulaClassName}>
						Impact = Emissions + coût de fabrication
					</p>
				</div>

				<div>
					<h3 className="text-lg">
						🎯 2 tonnes: l&apos;objectif carbone à atteindre
					</h3>
					<p>
						Selon l&apos;ADEME, l&apos;empreinte carbone moyenne d&apos;un
						français est de 9 tonnes par an, soit <b>+125% qu&apos;en 2019</b>{" "}
						🚨. Face à ce constat alarmant,{" "}
						<strong>L&apos;Accord de Paris</strong> est signé le 12 décembre
						2015 lors de la <strong>COP21</strong>.
					</p>
					<p className="mt-2">Quel est l&apos;objectif de cet accord ?</p>
					<p>
						Il est avant tout de ralentir le réchauffement climatique en
						limitant l&apos;augmentation des températures sous les 2 °C
						(idéalement 1,5 °C). Pour y parvenir, cet accord engage un
						changement systémique impliquant les gouvernements, les industries
						mais également les citoyens. En résumé, chaque individu devrait
						réduire son empreinte à <strong>2 tonnes de CO₂</strong> pour
						limiter les impacts du changements climatique.
					</p>
				</div>
			</Section>

			<Section title="Autres sources">
				{otherSources.map((source) => (
					<SourceCard key={source.title} {...source} />
				))}
			</Section>
		</div>
	)
}
