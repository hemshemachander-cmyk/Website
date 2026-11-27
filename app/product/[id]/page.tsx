import { ProductClient } from '@/components/ProductClient';
import { products } from '@/lib/products';

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return <ProductClient product={null} />;
  }
  return <ProductClient product={product} />;
}
