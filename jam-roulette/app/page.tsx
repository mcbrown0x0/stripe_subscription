import { PricingPage } from "@/components/PricingPage";
import { getConfigErrors, getPublishableKey } from "@/lib/config";

export default function Home() {
  return (
    <PricingPage
      initialErrors={getConfigErrors()}
      publishableKey={getPublishableKey() ?? ""}
    />
  );
}
