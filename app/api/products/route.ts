import { getProducts } from "@/lib/api";

export async function GET(request: Request) {
 try {
    const products = await getProducts();
    return Response.json(products);
  } catch (error) {
    return Response.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}