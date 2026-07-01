"use client";

import { Crown } from "lucide-react";

type PricingCardProps = {
  title: string;
  subtitle: string;
  price: string;
  period: string;
  subPrice?: string;
  badge?: string;
  features: string[];
  cta: string;
  variant: "default" | "highlight";
  loading?: boolean;
  onSubscribe: () => void;
};

export function PricingCard({
  title,
  subtitle,
  price,
  period,
  subPrice,
  badge,
  features,
  cta,
  variant,
  loading,
  onSubscribe,
}: PricingCardProps) {
  const isHighlight = variant === "highlight";

  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-[#141414] p-8 ${
        isHighlight ? "border-violet-500" : "border-neutral-800"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 right-6 rounded-full bg-violet-600 px-3 py-1 text-xs font-medium text-white">
          {badge}
        </span>
      )}

      <h2 className="text-xl font-semibold text-white">{title}</h2>
      <p className="mt-1 text-sm text-neutral-400">{subtitle}</p>

      <div className="mt-6 flex items-baseline gap-1">
        <span className="text-5xl font-bold tracking-tight text-white">
          {price}
        </span>
        <span className="text-neutral-400">{period}</span>
      </div>

      {subPrice && (
        <p className="mt-2 text-sm font-medium text-violet-400">{subPrice}</p>
      )}

      <ul className="mt-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-neutral-300"
          >
            <span className="mt-0.5 text-emerald-500" aria-hidden="true">
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onSubscribe}
        disabled={loading}
        className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
          isHighlight
            ? "bg-gradient-to-r from-amber-500 to-violet-600 hover:opacity-90"
            : "bg-violet-600 hover:bg-violet-500"
        }`}
      >
        {isHighlight && <Crown className="h-4 w-4" aria-hidden="true" />}
        {loading ? "Loading…" : cta}
      </button>
    </div>
  );
}
