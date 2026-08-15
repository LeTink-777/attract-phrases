const FALLBACK_URL = "https://attract-phrases.vercel.app";

/**
 * Canonical origin for metadata, sitemap.xml and robots.txt.
 * NEXT_PUBLIC_SITE_URL wins when set (local development, custom domain),
 * otherwise Vercel's own production URL is used so the deployed site is
 * correct even if the assigned subdomain differs from the placeholder.
 */
function resolveUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return FALLBACK_URL;
}

export const SITE = {
  domain: "attract-phrases.vercel.app",
  url: resolveUrl(),
  productName: "Колода 50 фраз которые притягивают",
  productKind: "цифровой информационный продукт (PDF-подборка фраз и аудиоразбор)",
  title: "50 фраз которые притягивают мужчин и женщин — психология",
  description: "50 реальных фраз которые создают притяжение и интерес. 5 фраз бесплатно с объяснением почему они работают с точки зрения психологии.",
  keywords: [
      "фразы для притяжения",
      "что говорить мужчине",
      "что говорить женщине",
      "фразы которые нравятся мужчинам",
      "слова притяжения",
      "психология общения отношения",
      "как говорить чтобы нравиться",
      "фразы соблазнения",
      "слова которые притягивают",
      "магнетизм речи"
  ] as string[],
  accentColor: "#9B59B6",
  faq: [
      {
          "q": "Не будут ли эти фразы звучать заученно?",
          "a": "Нет, если понимать механизм. К каждой фразе идёт объяснение почему она работает — это позволяет сказать то же самое своими словами."
      },
      {
          "q": "Фразы работают и для мужчин, и для женщин?",
          "a": "Да. При выборе пола подборка меняется: 50 фраз для общения с мужчинами и 50 для общения с женщинами."
      },
      {
          "q": "Что входит в бесплатную часть?",
          "a": "Пять фраз с полным разбором психологического механизма. Остальные 45 фраз, контекст применения и антипримеры входят в платные колоды."
      }
  ] as { q: string; a: string }[],
  legalUpdated: "15 августа 2026",
  legalUpdatedISO: "2026-08-15",
  owner: {
    fullName: "Евдокимов Даниил Владимирович",
    inn: "381928138362",
    status: "Самозанятый (плательщик НПД)",
    email: "danyavdkmvv3@gmail.com",
    telegram: "@dvdkmv",
    telegramUrl: "https://t.me/dvdkmv",
  },
} as const;
