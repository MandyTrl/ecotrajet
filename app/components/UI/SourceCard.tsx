import { ReactNode } from "react"
import { CustomLink } from "./CustomLink"

export type Source = {
	title: string
	description: ReactNode
	link: string
	linkText: string
}

export const SourceCard = ({ title, description, link, linkText }: Source) => (
	<div>
		<h3 className="text-lg">{title}</h3>
		{description}
		👉 <CustomLink link={link} text={linkText} openInNewTab />
	</div>
)
