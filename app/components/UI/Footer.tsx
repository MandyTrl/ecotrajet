import Link from "next/link"
import Image from "next/image"

const linkClassName =
	"underline underline-offset-2 decoration-1 transition-colors duration-150"

const footerLinks = [
	{ href: "/calculs-et-sources", label: "Calculs et sources" },
	{ href: "/a-propos", label: "À propos" },
	{ href: "https://github.com/MandyTrl/ecotrajet", label: "Code source", isExternal: true },
	{ href: "mailto:thorelmandy@gmail.com", label: "Nous contacter" },
]

export const Footer = () => (
	<footer className="mt-16 md:mt-24 rounded-t-4xl bg-brand-deep text-white text-xs font-light">
		<div className="container-page flex flex-col gap-8 py-10 md:py-14">
			<div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
				<div>
					<Image
						src="/logo-dm.svg"
						alt="ecotrajet"
						width={60}
						height={60}
						className="mx-auto md:mx-0"
					/>
					<p className="mt-3 text-mint">
						Choisir son chemin, c&apos;est aussi choisir son impact.
					</p>
				</div>

				<nav>
					<ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-normal md:justify-end">
						{footerLinks.map(({ href, label, isExternal }) => (
							<li key={href}>
								<Link
									href={href}
									target={isExternal ? "_blank" : undefined}
									rel={isExternal ? "noopener noreferrer" : undefined}
									className={`${linkClassName} hover:text-mint`}>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>

			<p className="pt-6 border-t border-white/15 text-mint text-center md:text-left">
				© 2026,{" "}
				<Link
					href="https://mdytrl.com"
					target="_blank"
					className={`${linkClassName} hover:text-white`}>
					MdyTrl
				</Link>{" "}
				- Tous droits réservés.
			</p>
		</div>
	</footer>
)
