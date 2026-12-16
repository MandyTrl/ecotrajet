import Link from "next/link";
import Image from "next/image";

const footerGroups = [
  {
    title: "Le projet",
    links: [
      { href: "/a-propos", label: "À propos" },
      { href: "/calculs-et-sources", label: "Calculs et sources" },
    ],
  },
  {
    title: "Contribuer",
    links: [
      {
        href: "https://github.com/MandyTrl/ecotrajet",
        label: "Code source",
        isExternal: true,
      },
      { href: "mailto:thorelmandy@gmail.com", label: "Nous contacter" },
    ],
  },
];

export const Footer = () => (
  <footer className="mt-16 md:mt-24 bg-brand-deep text-white text-xs font-light">
    {/* Inverted arch: the page (surface color) hangs into the footer as a parabola, round at any width */}
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="block w-full h-12 md:h-20 lg:h-28 fill-surface"
    >
      <path d="M0 0H100Q50 200 0 0Z" />
    </svg>

    <div className="container-page flex flex-col gap-10 py-10 md:py-14">
      <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div>
          <Image
            src="/logo-dm.svg"
            alt="ecotrajet"
            width={60}
            height={60}
            className="mx-auto md:mx-0"
          />

          <p className="mt-1 text-mint text-sm">
            Choisir son chemin, c&apos;est aussi choisir son impact.
          </p>
        </div>

        <nav
          aria-label="Pied de page"
          className="grid grid-cols-2 gap-10 md:gap-16"
        >
          {footerGroups.map(({ title, links }) => (
            <div key={title}>
              <p className="mb-3 font-medium uppercase tracking-wider text-mint">
                {title}
              </p>
              <ul className="flex flex-col gap-2 text-sm font-normal">
                {links.map(({ href, label, isExternal }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="underline-offset-4 transition-colors duration-150 hover:text-mint hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="pt-6 border-t border-white/15 text-mint text-center md:text-left">
        © 2026,{" "}
        <Link
          href="https://mdytrl.com"
          target="_blank"
          className="underline underline-offset-2 transition-colors duration-150 hover:text-white"
        >
          MdyTrl
        </Link>{" "}
        - Tous droits réservés.
      </p>
    </div>
  </footer>
);
