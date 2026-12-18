"use client";
import { ReactNode, useId, useState } from "react";
import clsx from "clsx";

type TooltipProps = {
  label: string;
  children: ReactNode;
  className?: string;
};


export const Tooltip = ({ label, children, className }: TooltipProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={open}
      onMouseLeave={close}
    >
      <span
        tabIndex={0}
        aria-describedby={id}
        onFocus={open}
        onBlur={close}
        onClick={open}
        onKeyDown={(event) => event.key === "Escape" && close()}
        className={clsx(
          "cursor-help focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
          className,
        )}
      >
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={clsx(
          "pointer-events-none absolute bottom-full left-0 z-10 mb-2 w-max max-w-60 rounded-lg bg-ink px-2.5 py-1.5 text-xs text-surface shadow-float transition-opacity duration-150",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      >
        {label}
      </span>
    </span>
  );
};
