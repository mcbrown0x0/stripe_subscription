import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="flex min-h-full flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-white">Checkout cancelled</h1>
      <p className="mt-3 max-w-md text-neutral-400">
        No worries — you can subscribe whenever you&apos;re ready.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
      >
        View plans
      </Link>
    </main>
  );
}
