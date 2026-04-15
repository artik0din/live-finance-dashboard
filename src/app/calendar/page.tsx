import type { Metadata } from "next";
import { Section } from "@/components/section";
import { EconomicCalendar } from "@/components/tradingview/economic-calendar";

export const metadata: Metadata = {
  title: "Economic calendar",
  description:
    "Upcoming macro events across major economies, filtered by importance.",
};

export default function CalendarPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Economic calendar
        </h1>
        <p className="text-sm text-(--color-muted) max-w-2xl">
          Macro releases for US, Eurozone, France, Germany, UK, Japan, and
          China. Medium- and high-impact events.
        </p>
      </header>
      <Section title="Upcoming events">
        <EconomicCalendar height={720} />
      </Section>
    </div>
  );
}
