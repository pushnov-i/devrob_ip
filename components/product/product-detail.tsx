import Image from "next/image";
import { Product } from "@/types/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, ShoppingCart } from "lucide-react";

export default function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white border">
        <Skeleton className="absolute inset-0" />
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-8 relative z-10"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>

      <div className="flex flex-col">
        <Badge variant="secondary" className="w-fit mb-4">
          {product.category}
        </Badge>

        <h1 className="text-2xl font-bold mb-4">{product.title}</h1>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.floor(product.rating.rate)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {product.rating.rate} ({product.rating.count} reviews)
          </span>
        </div>

        <p className="text-3xl font-bold mb-6">${product.price.toFixed(2)}</p>

        <Separator className="mb-6" />

        <p className="text-muted-foreground leading-relaxed mb-6">
          {product.description}
        </p>

        <div className="mt-auto">
          <Button size="lg" className="w-full md:w-auto">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
