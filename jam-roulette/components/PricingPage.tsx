"use client";

import { Crown } from "lucide-react";
import { useState } from "react";
import { CheckoutDialog } from "@/components/CheckoutDialog";
import { ErrorList } from "@/components/ErrorList";
import { PricingCard } from "@/components/PricingCard";
import { ANNUAL_FEATURES } from "@/lib/plans";

type PricingPageProps = {
  initialErrors?: string[];
  publishableKey: string;
};

export function PricingPage({
  initialErrors = [],
  publishableKey,
}: PricingPageProps) {
  const [loading, setLoading] = useState(false);
  const [checkoutErrors, setCheckoutErrors] = useState<string[]>([]);
  const [devDetails, setDevDetails] = useState<Record<string, unknown>[]>(
    [],
  );
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  const errors = [...initialErrors, ...checkoutErrors];

  function closeCheckout() {
    setClientSecret(null);
    setLoading(false);
  }

  async function subscribe() {
    setLoading(true);
    setCheckoutErrors([]);
    setDevDetails([]);

    try {
      const res = await fetch("/api/checkout", { method: "POST" });

      const data = (await res.json()) as {
        clientSecret?: string;
        error?: string;
        errors?: string[];
        devDetails?: Record<string, unknown>[];
      };

      if (!res.ok || !data.clientSecret) {
        const messages = data.errors?.length
          ? data.errors
          : [data.error ?? "Checkout failed"];
        setCheckoutErrors(messages);
        setDevDetails(data.devDetails ?? []);
        setLoading(false);
        return;
      }

      setClientSecret(data.clientSecret);
    } catch (err) {
      setCheckoutErrors([
        err instanceof Error ? err.message : "Something went wrong",
      ]);
      setDevDetails([]);
      setLoading(false);
    }
  }

  return (
    <>
      <main className="flex min-h-full flex-1 flex-col items-center px-4 py-16 sm:py-20">
        <header className="mb-12 flex flex-col items-center text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/5">
            <Crown className="h-7 w-7 text-amber-400" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Jam Roulette Premium
          </h1>
          <p className="mt-2 text-neutral-400">
            Unlimited sessions. Unlimited creativity.
          </p>
        </header>

        <div className="w-full max-w-md">
          <PricingCard
            title="Annual"
            subtitle="Save with yearly billing"
            price="$10"
            period="/year"
            subPrice="Just $0.83/month"
            features={ANNUAL_FEATURES}
            cta="Subscribe"
            variant="highlight"
            loading={loading}
            onSubscribe={subscribe}
          />
        </div>

        <ErrorList errors={errors} devDetails={devDetails} />
      </main>

      {clientSecret && (
        <CheckoutDialog
          clientSecret={clientSecret}
          publishableKey={publishableKey}
          onClose={closeCheckout}
        />
      )}
    </>
  );
}
