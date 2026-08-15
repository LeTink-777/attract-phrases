"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Quote, Unlock } from "lucide-react";
import { CardsPricing } from "@/components/CardsPricing";
import { AUDIENCE, FREE_PHRASES, LOCKED_EXTRAS, LOCKED_GROUPS, type Gender } from "@/lib/content";
import { readLead } from "@/lib/lead";

function isGender(value: string | undefined): value is Gender {
  return value === "female" || value === "male";
}

export function ResultView() {
  const [gender, setGender] = useState<Gender>("female");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const lead = readLead();
    if (!lead) return;
    if (isGender(lead.gender)) setGender(lead.gender);
    setEmail(lead.email ?? "");
  }, []);

  const audience = AUDIENCE[gender];

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl px-5 py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          На главную
        </Link>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent2">
          <Unlock className="size-3.5" aria-hidden="true" />
          5 фраз открыто
        </p>

        <h1 className="mt-6 font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
          Фразы которые притягивают {audience.target}
        </h1>

        <p className="mt-5 leading-relaxed text-muted">
          Ниже пять фраз с разбором механизма. Читайте не формулировку, а
          объяснение — оно позволяет сказать то же самое своими словами.
        </p>

        <ol className="mt-12 space-y-6">
          {FREE_PHRASES[gender].map((item, index) => (
            <li key={item.phrase} className="rounded-2xl border border-line bg-card p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="tnum font-display text-3xl text-accent">{index + 1}</span>
                <div>
                  <p className="flex items-start gap-2 font-display text-2xl leading-snug text-ink">
                    <Quote className="mt-1.5 size-4 shrink-0 text-accent2" aria-hidden="true" />
                    {item.phrase}
                  </p>
                  <p className="mt-4 leading-relaxed text-muted">{item.why}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-16">
          <h2 className="flex items-center gap-3 font-display text-3xl text-ink">
            <Lock className="size-5 text-accent2" aria-hidden="true" />
            Остальные 45 фраз закрыты
          </h2>

          <div className="mt-6 space-y-3">
            {LOCKED_GROUPS.map((group) => (
              <div
                key={group.title}
                className="relative overflow-hidden rounded-2xl border border-line bg-card px-5 py-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-ink">{group.title}</p>
                    <p className="mt-1 text-sm text-muted">{group.hint}</p>
                  </div>
                  <span className="tnum shrink-0 font-display text-2xl text-accent2">
                    {group.count}
                  </span>
                </div>
                <p className="mt-3 select-none text-sm text-muted blur-[4px]" aria-hidden="true">
                  «Пример фразы из этого блока скрыт до оформления доступа»
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {LOCKED_EXTRAS.map((extra) => (
              <div key={extra.title} className="rounded-2xl border border-line bg-card p-5">
                <Lock className="size-4 text-accent" aria-hidden="true" />
                <h3 className="mt-3 font-display text-xl leading-snug text-ink">{extra.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{extra.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="border-t border-line bg-card/30">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl leading-tight text-ink">Выберите колоду</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Нажмите на карту, чтобы перевернуть её и посмотреть состав.
            </p>
          </div>

          <div className="mt-14">
            <CardsPricing
              defaultEmail={email}
              context={`50 фраз притяжения, аудитория: ${audience.target}`}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
