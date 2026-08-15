import type { Metadata } from "next";
import { ResultView } from "@/components/ResultView";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "5 фраз которые притягивают — ваш результат",
  description:
    "Пять фраз притяжения с разбором механизма. Остальные 45 фраз, контекст применения и антипримеры — в полной колоде.",
  alternates: { canonical: "/result" },
};

export default function ResultPage() {
  return (
    <>
      <ResultView />
      <SiteFooter />
    </>
  );
}
