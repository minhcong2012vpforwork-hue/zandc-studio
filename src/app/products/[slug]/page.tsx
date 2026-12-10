import { notFound } from "next/navigation";
import ProductDetailExperience from "@/components/ProductDetailExperience";
import { PRODUCTS } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.filter((p) => p.detailContent).map((p) => ({
    slug: p.slug,
  }));
}

export default async function DynamicProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug && p.detailContent);

  if (!product) {
    notFound();
  }

  return <ProductDetailExperience product={product} />;
}
