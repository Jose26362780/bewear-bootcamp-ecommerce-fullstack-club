import Image from "next/image";
import Link from "next/link";

import { productTable, productVariantTable } from "@/db/schema";
import { formatCentsToBRL } from "@/helpers/money";
import { cn } from "@/lib/utils";

interface ProductItemProps {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
  textContainerClassName?: string;
}

const ProductItem = ({ product, textContainerClassName }: ProductItemProps) => {
  const firstVariant = product.variants[0];
  return (
    <Link
      href={`/product-variant/${firstVariant.slug}`}
      className="flex flex-col gap-6"
    >
      {/* Figma UI Desktop: imagem do card 329x400 (object-cover, rounded-24) */}
      <Image
        src={firstVariant.imageUrl}
        alt={firstVariant.name}
        sizes="(max-width: 1439px) 25vw, 329px"
        height={0}
        width={0}
        className="aspect-[329/400] h-auto w-full rounded-[24px] bg-[#eff1f3] object-cover"
      />
      <div
        className={cn("flex w-full flex-col gap-1", textContainerClassName)}
      >
        <p className="truncate text-base font-medium">{product.name}</p>
        <p className="text-muted-foreground truncate text-sm font-medium">
          {product.description}
        </p>
        <p className="truncate text-base font-semibold">
          {formatCentsToBRL(firstVariant.priceInCents)}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem;
