import { createFileRoute } from "@tanstack/react-router";
import { CustomerScreen } from "@/components/customer-screen";

export const Route = createFileRoute("/customer/$customerId")({
  component: CustomerPage,
});

function CustomerPage() {
  const { customerId } = Route.useParams();
  return <CustomerScreen customerId={customerId} />;
}
