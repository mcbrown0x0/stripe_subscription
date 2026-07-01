import { NextResponse } from "next/server";
import { getConfigErrors } from "@/lib/config";
import { devErrorResponse, isDevMode } from "@/lib/dev-error";
import { ANNUAL_PRICE } from "@/lib/plans";
import { getStripe } from "@/lib/stripe";

export async function POST() {
  try {
    const configErrors = getConfigErrors();
    if (configErrors.length > 0) {
      return NextResponse.json({ errors: configErrors }, { status: 500 });
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const session = await getStripe().checkout.sessions.create({
      ui_mode: "embedded_page",
      mode: "subscription",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: ANNUAL_PRICE.currency,
            unit_amount: ANNUAL_PRICE.unitAmount,
            recurring: { interval: ANNUAL_PRICE.interval },
            product_data: {
              name: ANNUAL_PRICE.productName,
              description: ANNUAL_PRICE.productDescription,
            },
          },
        },
      ],
      return_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      allow_promotion_codes: true,
    });

    if (!session.client_secret) {
      return NextResponse.json(
        { errors: ["Failed to create checkout session."] },
        { status: 500 },
      );
    }

    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error("Checkout error:", error);

    const message =
      error instanceof Error ? error.message : "Unable to start checkout.";

    if (isDevMode()) {
      return devErrorResponse([message], 500, error);
    }

    return NextResponse.json({ errors: [message] }, { status: 500 });
  }
}
