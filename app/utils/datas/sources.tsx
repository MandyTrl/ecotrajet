import { Source } from "../../components/UI/SourceCard"

export const apiSources: Source[] = [
	{
		title: "ORS (openrouteservice, par HeiGIT)",
		description: (
			<ul className="list-disc list-inside ml-4">
				<li>
					Geocoding : identification des villes et récupération des
					coordonnées (longitude, latitude).
				</li>
				<li>
					Calcul des distances pour les trajets en voiture et en bus/autocar.
				</li>
			</ul>
		),
		link: "https://giscience.github.io/openrouteservice/",
		linkText: "Parcourir la documentation d'ORS",
	},
	{
		title: "Transitous",
		description: (
			<p>
				Service communautaire et open source de calcul d&apos;itinéraires en
				transports en commun : distance, durée et tracé des trajets en train, à
				partir des horaires publiés par les réseaux ferroviaires.
			</p>
		),
		link: "https://transitous.org/api/",
		linkText: "Parcourir la documentation de Transitous",
	},
	{
		title: "Base Empreinte®",
		description: (
			<p>
				Administrée par l&apos;ADEME, cette base est utilisée pour le calcul des
				facteurs d&apos;émissions carbone, incluant le coût de fabrication et
				l&apos;impact environnemental.
			</p>
		),
		link: "https://prod-basecarbonesolo.ademe-dri.fr/documentation/UPLOAD_DOC_FR/index.htm?sommaire.htm",
		linkText: "Parcourir la documentation de Base Empreinte®",
	},
]

export const otherSources: Source[] = [
	{
		title: "Bon Pote",
		description: (
			<p>Média indépendant spécialisé dans les questions environnementales.</p>
		),
		link: "https://bonpote.com/",
		linkText: "Visiter le site Bon Pote",
	},
	{
		title:
			'Article Le Monde : "Compenser son voyage en gestes éco-responsables"',
		description: (
			<p>
				Cet article propose une simulation basée sur <b>Base Empreinte</b> pour
				estimer l&apos;impact d&apos;un vol en avion et les écogestes
				nécessaires pour contrebalancer son empreinte carbone.
			</p>
		),
		link: "https://www.lemonde.fr/les-decodeurs/article/2023/12/05/vous-voulez-compenser-votre-vol-en-avion-par-des-ecogestes-voici-combien-de-temps-cela-vous-prendra_6204046_4355770.html",
		linkText: "Lire l'article",
	},
	{
		title: "Leaflet",
		description: (
			<p>Cette librairie Javascript a été utilisée pour générer la carte.</p>
		),
		link: "https://leafletjs.com/",
		linkText: "Parcourir la documentation",
	},
	{
		title: "CARTO & OpenStreetMap",
		description: (
			<p>
				Fonds de carte fournis par CARTO, à partir des données des
				contributeurs OpenStreetMap.
			</p>
		),
		link: "https://carto.com/basemaps",
		linkText: "Visiter le site CARTO",
	},
	{
		title: "Unsplash",
		description: (
			<p>Les photos utilisées en page d&apos;accueil viennent de ce site.</p>
		),
		link: "https://unsplash.com/fr",
		linkText: "Visiter le site Unsplash",
	},
	{
		title: "Storyset",
		description: (
			<p>
				Les illustrations d&apos;
				<span className="font-semibold">ecotrajet</span> ont été adaptées
				d&apos;après les ressources disponibles sur ce site.
			</p>
		),
		link: "https://storyset.com/",
		linkText: "Visiter le site Storyset",
	},
]
