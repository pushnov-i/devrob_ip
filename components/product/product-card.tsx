import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/products";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`}>
      <Card className="h-full hover:shadow-md transition-shadow">
        <CardHeader className="p-4">
          <div className="relative aspect-square w-full overflow-hidden rounded-md bg-white">
            <Skeleton className="absolute inset-0" />
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain p-4 relative z-10"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <Badge variant="secondary" className="mb-2">
            {product.category}
          </Badge>
          <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]">
            {product.title}
          </h3>
          <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span>{product.rating.rate}</span>
            <span>({product.rating.count})</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
