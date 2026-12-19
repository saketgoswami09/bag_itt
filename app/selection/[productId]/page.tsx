import Selection from "../../../components/products/Selection";

export default async function SelectionPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <Selection productId={productId} />;
}
