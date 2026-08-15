import { Ear, Layers, MessageSquareQuote, Quote, Timer, TriangleAlert } from "lucide-react";
import { HeroForm } from "@/components/HeroForm";
import { Faq } from "@/components/Faq";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE } from "@/lib/site";
import { LOCKED_GROUPS } from "@/lib/content";

const PRINCIPLES = [
  {
    icon: Ear,
    title: "Фраза — это доказательство внимания",
    text: "Работают не красивые слова, а те, что невозможно сказать кому угодно. Всё остальное собеседник уже слышал.",
  },
  {
    icon: Timer,
    title: "Момент важнее формулировки",
    text: "Одна и та же реплика на первом свидании и на третьем году отношений даёт противоположный эффект. Поэтому к каждой фразе идёт контекст.",
  },
  {
    icon: TriangleAlert,
    title: "Половина работы — это чего не говорить",
    text: "Двадцать безобидных на вид фраз гасят интерес мгновенно. Их разбор идёт отдельным блоком.",
  },
];

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-32 h-[560px]"
            style={{
              background:
                "radial-gradient(55% 55% at 30% 35%, rgba(155,89,182,0.28) 0%, transparent 70%), radial-gradient(45% 45% at 78% 20%, rgba(243,156,18,0.16) 0%, transparent 70%)",
            }}
          />

          <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-5 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent2">
                <Quote className="size-3.5" aria-hidden="true" />
                50 фраз с разбором
              </p>

              <h1 className="mt-7 font-display text-[2.75rem] leading-[1.05] text-ink sm:text-6xl">
                50 фраз которые создают притяжение —{" "}
                <span className="text-accent">проверено на практике</span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                К каждой фразе идёт объяснение: какой механизм она включает и
                почему собеседник реагирует именно так. Понимая принцип, вы
                перестаёте зависеть от заготовок.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {LOCKED_GROUPS.slice(0, 4).map((group) => (
                  <div
                    key={group.title}
                    className="flex items-start gap-3 rounded-xl border border-line bg-card px-4 py-3"
                  >
                    <MessageSquareQuote className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span className="text-sm text-ink">
                      {group.title}
                      <span className="ml-2 tnum text-xs text-muted">{group.count}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-4">
              <HeroForm />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-card/40">
          <div className="mx-auto w-full max-w-6xl px-5 py-20">
            <h2 className="max-w-2xl font-display text-4xl leading-tight text-ink">
              Почему одни фразы работают, а другие звучат пусто
            </h2>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {PRINCIPLES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-line bg-card p-6">
                  <Icon className="size-6 text-accent2" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl leading-snug text-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 className="font-display text-4xl leading-tight text-ink">Как устроена колода</h2>
              <p className="mt-5 leading-relaxed text-muted">
                Пятьдесят фраз разложены по стадиям — от первого сообщения до
                момента, когда отношения нужно оживить. Каждая идёт с разбором
                механизма и пометкой, в какой ситуации она уместна.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Пять фраз доступны бесплатно прямо сейчас — выберите, о ком
                речь, и они откроются.
              </p>
            </div>

            <ul className="space-y-3">
              {LOCKED_GROUPS.map((group) => (
                <li
                  key={group.title}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-4"
                >
                  <span className="flex items-start gap-3">
                    <Layers className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      <span className="block text-ink">{group.title}</span>
                      <span className="mt-1 block text-sm text-muted">{group.hint}</span>
                    </span>
                  </span>
                  <span className="tnum shrink-0 font-display text-2xl text-accent2">{group.count}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-16 text-center text-xs text-muted">
            {SITE.owner.fullName}. ИНН {SITE.owner.inn}. {SITE.owner.status}.
          </p>
        </section>
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
