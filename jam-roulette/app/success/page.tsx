import Link from "next/link";
import { Crown } from "lucide-react";
import { getStripe } from "@/lib/stripe";

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id } = await searchParams;

  let email: string | null = null;
  let status: string | null = null;

  if (session_id) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(session_id);
      email = session.customer_details?.email ?? null;
      status = session.payment_status;
    } catch {
      status = null;
    }
  }

  return (
    <main className="flex min-h-full flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/5">
        <Crown className="h-7 w-7 text-amber-400" strokeWidth={1.5} />
      </div>
      <h1 className="text-3xl font-bold text-white">Welcome to Premium!</h1>
      <p className="mt-3 max-w-md text-neutral-400">
        {status === "paid" || status === "no_payment_required"
          ? "Your subscription is active. Enjoy unlimited Jam Roulette sessions."
          : "Thanks for subscribing. Your payment is being processed."}
      </p>
      {email && (
        <p className="mt-2 text-sm text-neutral-500">
          Confirmation sent to {email}
        </p>
      )}
      <Link
        href="/"
        className="mt-8 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
      >
        Back to pricing
      </Link>
    </main>
  );
}
