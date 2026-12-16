"use client";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { useBreakpoint } from "@/app/utils/hooks/useBreakpoints";
import ThemeToggle from "../UI/ThemeToggle";

export const Navbar = () => {
  const isMobile = useBreakpoint() === "mobile";

  return (
    <header
      className={clsx(
        isMobile && "sticky top-0 z-1200 shadow-xs",
        "w-full bg-surface pt-4 lg:pt-8",
      )}
    >
      <div className="container-page flex items-center justify-between">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="ecotrajet"
            width={70}
            height={70}
            loading="eager"
            className="dark:hidden"
          />
          <Image
            src="/logo-dm.svg"
            alt="ecotrajet"
            width={60}
            height={60}
            loading="eager"
            className="hidden dark:block"
          />
        </Link>

        <ThemeToggle />
      </div>
    </header>
  );
};
