import { getProduct } from "@/lib/api";
import ProductDetail from "@/components/product/product-detail";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const generateMetadata = async ({ params }: ProductPageProps) => {
  const { id } = await params;
  try {
    const product = await getProduct(id);
    const ogUrl = `/api/og?title=${encodeURIComponent(product.title)}&description=${encodeURIComponent(product.description.slice(0, 100))}&image=${encodeURIComponent(product.image)}&price=${product.price.toFixed(2)}`;
    return {
      title: product.title,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [
          {
            url: ogUrl,
            width: 1200,
            height: 630,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: product.title,
        description: product.description.slice(0, 200),
        images: [ogUrl],
      },
    };
  } catch {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found",
    };
  }
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  let product;
  try {
    product = await getProduct(id);
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      notFound();
    }
    throw error;
  }

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
      <Breadcrumbs />
      <ProductDetail product={product} />
    </main>
  );
}

