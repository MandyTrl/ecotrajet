import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export type Source = {
  title: string;
  description: ReactNode;
  link: string;
  linkText: string;
};

export const SourceCard = ({ title, description, link, linkText }: Source) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-full flex-col gap-3 rounded-card border border-line p-5 transition-colors duration-200 hover:border-brand md:p-6"
  >
    <h3 className="flex items-start justify-between gap-4 font-medium md:text-lg">
      {title}
      <ArrowUpRight
        size={20}
        aria-hidden
        className="shrink-0 text-brand transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
    </h3>
    <div className="flex-1 text-sm">{description}</div>
    <span className="text-sm font-medium underline decoration-brand decoration-2 underline-offset-4">
      {linkText}
    </span>
  </a>
);
