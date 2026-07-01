import Stripe from "stripe";

export function isDevMode(): boolean {
  return process.env.NODE_ENV === "development";
}

export function formatErrorForDev(error: unknown): Record<string, unknown> {
  if (error instanceof Stripe.errors.StripeError) {
    return {
      name: error.name,
      type: error.type,
      message: error.message,
      statusCode: error.statusCode,
      rawType: error.rawType,
      code: error.code,
      doc_url: error.doc_url,
      param: error.param,
      detail: error.detail,
      requestId: error.requestId,
      userMessage: error.userMessage,
      charge: error.charge,
      decline_code: error.decline_code,
      payment_intent: error.payment_intent,
      payment_method: error.payment_method,
      payment_method_type: error.payment_method_type,
      setup_intent: error.setup_intent,
      source: error.source,
      stack: error.stack,
      raw: error.raw,
    };
  }

  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
      cause: error.cause instanceof Error ? formatErrorForDev(error.cause) : error.cause,
    };
  }

  return { value: error };
}

export type DevErrorResponse = {
  errors: string[];
  devDetails?: Record<string, unknown>[];
};

export function devErrorResponse(
  errors: string[],
  status: number,
  cause?: unknown,
): Response {
  const body: DevErrorResponse = { errors };

  if (isDevMode() && cause !== undefined) {
    body.devDetails = [formatErrorForDev(cause)];
  }

  return Response.json(body, { status });
}
