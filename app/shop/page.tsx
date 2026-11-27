import { ShopClient } from '@/components/ShopClient';

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const initialCategory = searchParams?.category || 'All';
  return <ShopClient initialCategory={initialCategory} />;
}
