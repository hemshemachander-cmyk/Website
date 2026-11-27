import { OrderSuccessClient } from '@/components/OrderSuccessClient';

export default function OrderSuccessPage({
  searchParams,
}: {
  searchParams: { id?: string };
}) {
  return <OrderSuccessClient orderId={searchParams?.id || ''} />;
}
