import clsx from "clsx";

const ANNUAL_TARGET_KG = 2000;

const budgetColor = (percent: number) =>
  percent < 30 ? "bg-brand" : percent < 50 ? "bg-warning" : "bg-danger";

export const BudgetBar = ({ emissionKg }: { emissionKg: number }) => {
  const percent = (emissionKg / ANNUAL_TARGET_KG) * 100;

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
        <span>Part de ton budget annuel</span>
        <span className="tabular-nums">
          <b className="text-base">{percent.toFixed(1)} %</b>
          <span className="text-ink-muted"> de 2 t</span>
        </span>
      </div>
      <div className="h-3 rounded-full bg-line">
        <div
          className={clsx(
            "h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none",
            budgetColor(percent),
          )}
          style={{ width: `${Math.min(Math.max(percent, 1), 100)}%` }}
        />
      </div>
    </div>
  );
};
