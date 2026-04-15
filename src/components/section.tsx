import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({
  title,
  description,
  action,
  children,
  className,
}: SectionProps) {
  return (
    <section className={`flex flex-col gap-3 ${className ?? ""}`.trim()}>
      <header className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">{title}</h2>
          {description ? (
            <p className="text-xs text-(--color-muted) mt-0.5">{description}</p>
          ) : null}
        </div>
        {action ? <div className="text-xs">{action}</div> : null}
      </header>
      <div className="rounded-lg border border-(--color-border) bg-(--color-card) overflow-hidden">
        {children}
      </div>
    </section>
  );
}
