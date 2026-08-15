"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Clock,
  Flame,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useCountdown } from "@/components/Countdown";
import { useSpots } from "@/components/Spots";
import { startCheckout } from "@/lib/checkout";
import { discountPercent, formatPrice } from "@/lib/format";
import { PLAN_LIST, type PlanId } from "@/lib/plans";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Fan geometry — only applied from `lg` up, below that the cards stack. */
const FAN = [
  "lg:z-10 lg:-mr-12 lg:rotate-[-8deg] lg:hover:rotate-0 lg:hover:-translate-y-5",
  "lg:z-20 lg:scale-[1.06] lg:hover:-translate-y-5",
  "lg:z-10 lg:-ml-12 lg:rotate-[8deg] lg:hover:rotate-0 lg:hover:-translate-y-5",
];

const HIDDEN_FACE: React.CSSProperties = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

export function CardsPricing({
  defaultEmail = "",
  context = "",
}: {
  defaultEmail?: string;
  context?: string;
}) {
  const uid = useId();
  const [flipped, setFlipped] = useState<PlanId | null>("full");
  const [selected, setSelected] = useState<PlanId>("full");
  const [email, setEmail] = useState(defaultEmail);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const countdown = useCountdown(24);
  const spots = useSpots(2, 4);

  useEffect(() => {
    if (defaultEmail) setEmail(defaultEmail);
  }, [defaultEmail]);

  const plan = PLAN_LIST.find((item) => item.id === selected) ?? PLAN_LIST[1];

  async function handlePay() {
    if (!EMAIL_RE.test(email.trim())) {
      setError("Укажите почту, на которую отправить колоду");
      return;
    }
    setError(null);
    setPending(true);
    try {
      await startCheckout({ plan: plan.id, email: email.trim().toLowerCase(), context });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Не удалось создать платёж.");
      setPending(false);
    }
  }

  return (
    <div>
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:justify-center lg:gap-0">
        {PLAN_LIST.map((item, index) => {
          const gold = Boolean(item.popular);
          const isFlipped = flipped === item.id;
          const isSelected = selected === item.id;
          const edge = gold ? "var(--accent-amber)" : "var(--accent-violet)";

          return (
            <div
              key={item.id}
              className={`group relative h-[30rem] w-full max-w-[19rem] transition-transform duration-300 ${FAN[index]} ${
                isFlipped ? "lg:z-30" : ""
              }`}
              style={{ perspective: "1400px" }}
            >
              <motion.div
                className="relative size-full"
                style={{ transformStyle: "preserve-3d" }}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Front */}
                <button
                  type="button"
                  onClick={() => setFlipped(isFlipped ? null : item.id)}
                  aria-label={`Раскрыть тариф ${item.name}`}
                  className="absolute inset-0 flex flex-col justify-between rounded-[1.75rem] border-2 bg-card p-7 text-left"
                  style={{
                    ...HIDDEN_FACE,
                    borderColor: isSelected ? edge : "var(--line)",
                    boxShadow: gold
                      ? "0 30px 70px -45px rgba(243,156,18,0.9)"
                      : "0 30px 70px -45px rgba(155,89,182,0.9)",
                  }}
                >
                  <div>
                    <span
                      className="inline-flex size-9 items-center justify-center rounded-full border text-sm"
                      style={{ borderColor: edge, color: edge }}
                    >
                      {index + 1}
                    </span>
                    {gold ? (
                      <span className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-accent2/15 px-3 py-1 text-[11px] uppercase tracking-widest text-accent2">
                        <Sparkles className="size-3" aria-hidden="true" />
                        Выбирают чаще
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <h3
                      className="font-display text-3xl leading-tight"
                      style={{ color: gold ? "var(--accent-amber)" : "var(--text-primary)" }}
                    >
                      {item.name}
                    </h3>
                    <p className="mt-4 flex items-baseline gap-3">
                      <span className="tnum font-display text-4xl text-ink">
                        {formatPrice(item.price)} ₽
                      </span>
                      <span className="tnum text-sm text-muted line-through">
                        {formatPrice(item.oldPrice)} ₽
                      </span>
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-widest text-accent">
                      выгода {discountPercent(item.price, item.oldPrice)}%
                    </p>
                  </div>

                  <p className="flex items-center gap-2 text-xs text-muted">
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    Нажмите, чтобы перевернуть
                  </p>
                </button>

                {/* Back */}
                <div
                  className="absolute inset-0 flex flex-col rounded-[1.75rem] border-2 bg-elev p-7"
                  style={{
                    ...HIDDEN_FACE,
                    transform: "rotateY(180deg)",
                    borderColor: edge,
                    pointerEvents: isFlipped ? "auto" : "none",
                  }}
                  aria-hidden={!isFlipped}
                >
                  <h3
                    className="font-display text-2xl leading-tight"
                    style={{ color: gold ? "var(--accent-amber)" : "var(--text-primary)" }}
                  >
                    {item.name}
                  </h3>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-[13px] leading-relaxed text-muted">
                        <Check className="mt-0.5 size-3.5 shrink-0" style={{ color: edge }} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {item.timer ? (
                    <p className="mb-3 inline-flex items-center gap-2 text-[11px] text-accent2">
                      <Clock className="size-3" aria-hidden="true" />
                      Цена держится ещё{" "}
                      <span className="tnum font-semibold" suppressHydrationWarning>
                        {countdown.text}
                      </span>
                    </p>
                  ) : null}

                  {item.spots ? (
                    <p className="mb-3 inline-flex items-center gap-2 text-[11px] text-accent">
                      <Flame className="size-3" aria-hidden="true" />
                      <span suppressHydrationWarning>Свободно мест: {spots ?? 4}</span>
                    </p>
                  ) : null}

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(item.id)}
                      className="flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                      style={{
                        background: isSelected ? edge : "transparent",
                        border: `1px solid ${edge}`,
                        color: isSelected ? "var(--bg-primary)" : edge,
                      }}
                    >
                      {isSelected ? "Выбрано" : "Выбрать"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlipped(null)}
                      aria-label="Перевернуть обратно"
                      className="rounded-xl border border-line px-3 text-muted transition-colors hover:text-ink"
                    >
                      <RotateCcw className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Checkout */}
      <div className="mx-auto mt-12 max-w-lg rounded-2xl border border-line bg-card p-6">
        <p className="text-sm text-muted">
          Выбрано:{" "}
          <span className="font-display text-lg text-accent2">{plan.name}</span> —{" "}
          <span className="tnum text-ink">{formatPrice(plan.price)} ₽</span>
        </p>

        <label htmlFor={`${uid}-email`} className="mb-2 mt-5 block text-sm text-muted">
          Куда отправить колоду
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none"
        />

        {error ? (
          <p role="alert" className="mt-3 flex items-start gap-2 text-sm text-accent2">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : null}

        <button
          type="button"
          onClick={handlePay}
          disabled={pending}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-70"
          style={{
            background: plan.popular
              ? "linear-gradient(120deg, var(--accent-amber), var(--accent-violet))"
              : "var(--accent-violet)",
            color: plan.popular ? "var(--bg-primary)" : "var(--text-primary)",
          }}
        >
          {pending ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
          Оплатить {formatPrice(plan.price)} ₽
        </button>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          Оплата через ЮKassa — все подключённые способы доступны на странице оплаты.
        </p>
      </div>
    </div>
  );
}
