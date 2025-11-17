import { getProducts } from "@/lib/api";
import Home from "@/components/home/home";

// force static generation
export const dynamic = "force-static";

export default async function Page() {
  const products = await getProducts();
  return <Home products={products} />;
}
