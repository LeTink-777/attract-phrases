"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { AUDIENCE, type Gender } from "@/lib/content";
import { saveLead } from "@/lib/lead";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const GENDERS: Gender[] = ["female", "male"];

export function HeroForm() {
  const router = useRouter();
  const uid = useId();
  const [gender, setGender] = useState<Gender>("female");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Проверьте адрес электронной почты");
      return;
    }
    setError(null);
    setPending(true);
    saveLead({ gender, email: email.trim().toLowerCase() });
    router.push("/result");
  }

  return (
    <div>
      {/* The headline morphs with the toggle below it. */}
      <div className="min-h-[3.5rem] sm:min-h-[4rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={gender}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="font-display text-2xl leading-snug text-accent2 sm:text-3xl"
          >
            {AUDIENCE[gender].headline}
          </motion.p>
        </AnimatePresence>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 rounded-3xl border border-line bg-card p-6 shadow-[0_28px_70px_-40px_rgba(155,89,182,0.85)] sm:p-8"
      >
        <fieldset>
          <legend className="mb-3 text-sm text-muted">Кто вы</legend>
          <div
            role="radiogroup"
            aria-label="Пол"
            className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-bg p-1.5"
          >
            {GENDERS.map((value) => {
              const active = gender === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setGender(value)}
                  className="relative rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  style={{ color: active ? "var(--bg-primary)" : "var(--text-secondary)" }}
                >
                  {active ? (
                    <motion.span
                      layoutId={`${uid}-gender-pill`}
                      className="absolute inset-0 rounded-xl bg-accent2"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">{AUDIENCE[value].toggle}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5">
          <label htmlFor={`${uid}-email`} className="mb-2 block text-sm text-muted">
            Email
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
        </div>

        {error ? (
          <p role="alert" className="mt-4 text-sm text-accent2">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 font-semibold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-70"
        >
          {pending ? (
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-5" aria-hidden="true" />
          )}
          Получить 5 фраз бесплатно
        </button>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          Почта нужна только для доставки материала.
        </p>
      </form>
    </div>
  );
}
