"use client";

type BtnProps = {
  text: string;
  disabled: boolean;
  onClick?: () => void;
};

const Button = ({ text, disabled, onClick }: BtnProps) => {
  return (
    <button
      aria-label={`button action : ${text}`}
      onClick={onClick}
      className="w-full rounded-xl bg-brand-strong text-white mt-6 mb-2 md:my-6 p-3 border border-transparent enabled:hover:bg-brand-hover enabled:hover:text-on-brand-hover dark:enabled:hover:shadow-inner ease-in-out duration-200 transition-colors disabled:bg-disabled disabled:text-on-disabled"
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
