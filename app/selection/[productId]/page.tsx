import Selection from "../../../components/products/Selection";
import { products } from "../../../data/products";

export function generateStaticParams() {
  return products.map(({ id }) => ({ productId: id }));
}

export default async function SelectionPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <Selection productId={productId} />;
}
