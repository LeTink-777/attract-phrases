export type PlanId = "basic" | "full" | "premium";

export interface Plan {
  id: PlanId;
  /** Shown on the pricing card. */
  name: string;
  price: number;
  oldPrice: number;
  /** Goes into the YooKassa payment description. */
  yooDescription: string;
  /** Delivery window promised for this plan. */
  delivery: string;
  features: string[];
  /** Renders the offer countdown on this plan. */
  timer?: boolean;
  /** Renders the remaining-slots counter on this plan. */
  spots?: boolean;
  /** Highlighted as the recommended plan. */
  popular?: boolean;
  /** Position of the plan on the depth slider, in percent. */
  depth?: number;
  /** Number of months the calendar plan covers. */
  months?: number;
}

export const PLANS: Record<PlanId, Plan> = {
  basic: {
    id: "basic",
    name: "Базовая колода",
    price: 290,
    oldPrice: 990,
    yooDescription: "Колода фраз притяжения базовая",
    delivery: "24 часа",
    features: [
      "20 фраз в PDF",
      "Базовые ситуации применения",
      "Email за 24 часа",
    ],
  },
  full: {
    id: "full",
    name: "Полная колода",
    price: 590,
    oldPrice: 2490,
    yooDescription: "Полная колода 50 фраз притяжения",
    delivery: "12 часов",
    features: [
      "Все 50 фраз",
      "Контекст и ситуации для каждой",
      "Антипримеры: что не говорить",
      "PDF 20 страниц",
      "Email за 12 часов",
    ],
    timer: true,
    popular: true,
  },
  premium: {
    id: "premium",
    name: "Мастер колода",
    price: 990,
    oldPrice: 3900,
    yooDescription: "Мастер колода фраз притяжения",
    delivery: "6 часов",
    features: [
      "Всё из полной колоды",
      "Персональные фразы под вашу ситуацию",
      "Аудиоразбор 10 минут",
      "Email за 6 часов",
    ],
    spots: true,
  },
};

export const PLAN_IDS: PlanId[] = ["basic", "full", "premium"];

export const PLAN_LIST: Plan[] = PLAN_IDS.map((id) => PLANS[id]);

export function isPlanId(value: string): value is PlanId {
  return (PLAN_IDS as string[]).includes(value);
}
