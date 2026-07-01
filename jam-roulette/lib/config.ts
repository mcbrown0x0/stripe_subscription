export function getPublishableKey(): string | undefined {
  return (
    process.env.STRIPE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  );
}

export function getConfigErrors(): string[] {
  const errors: string[] = [];

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    errors.push("STRIPE_SECRET_KEY is not set.");
  } else if (!secretKey.startsWith("sk_")) {
    errors.push(
      "STRIPE_SECRET_KEY is invalid — it should start with sk_test_ or sk_live_.",
    );
  }

  const publishableKey = getPublishableKey();
  if (!publishableKey) {
    errors.push("STRIPE_PUBLISHABLE_KEY is not set.");
  } else if (!publishableKey.startsWith("pk_")) {
    errors.push(
      "STRIPE_PUBLISHABLE_KEY is invalid — it should start with pk_test_ or pk_live_.",
    );
  }

  return errors;
}
