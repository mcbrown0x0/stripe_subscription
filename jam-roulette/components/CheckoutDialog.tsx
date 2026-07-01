"use client";

import type { StripeEmbeddedCheckout } from "@stripe/stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

type CheckoutDialogProps = {
  clientSecret: string;
  publishableKey: string;
  onClose: () => void;
};

export function CheckoutDialog({
  clientSecret,
  publishableKey,
  onClose,
}: CheckoutDialogProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const checkoutRef = useRef<StripeEmbeddedCheckout | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;

    async function mountCheckout() {
      const stripe = await loadStripe(publishableKey);
      if (!stripe || cancelled || !containerRef.current) return;

      const checkout = await stripe.createEmbeddedCheckoutPage({ clientSecret });
      if (cancelled) {
        checkout.destroy();
        return;
      }

      checkoutRef.current = checkout;
      checkout.mount(containerRef.current);
    }

    mountCheckout();

    return () => {
      cancelled = true;
      checkoutRef.current?.destroy();
      checkoutRef.current = null;
    };
  }, [clientSecret, publishableKey]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Stripe checkout"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-neutral-100 p-1.5 text-neutral-600 transition hover:bg-neutral-200 hover:text-neutral-900"
          aria-label="Close checkout"
        >
          <X className="h-4 w-4" />
        </button>
        <div ref={containerRef} className="max-h-[90vh] overflow-y-auto" />
      </div>
    </div>
  );
}
