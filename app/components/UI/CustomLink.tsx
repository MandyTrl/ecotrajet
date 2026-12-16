import Link from "next/link"

type LinkProps = {
	link: string
	text: string
	openInNewTab?: boolean
}
export const CustomLink = ({ link, text, openInNewTab }: LinkProps) => {
	return (
		<Link
			href={link}
			target={openInNewTab ? "_blank" : "_self"}
			className="text-sm underline bg-mint text-forest hover:bg-emerald-100 hover:text-brand-strong dark:bg-brand transition-colors duration-300">
			{text}
		</Link>
	)
}
