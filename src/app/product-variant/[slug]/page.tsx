import { eq } from "drizzle-orm";
import Image from "next/image";
import { notFound } from "next/navigation";

import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import { db } from "@/db";
import { productTable, productVariantTable } from "@/db/schema";
import { formatCentsToBRL } from "@/helpers/money";

import ProductActions from "./components/product-actions";
import VariantSelector from "./components/variant-selector";

interface ProductVariantPageProps {
  params: Promise<{ slug: string }>;
}

const ProductVariantPage = async ({ params }: ProductVariantPageProps) => {
  const { slug } = await params;
  const productVariant = await db.query.productVariantTable.findFirst({
    where: eq(productVariantTable.slug, slug),
    with: {
      product: {
        with: {
          variants: true,
        },
      },
    },
  });
  if (!productVariant) {
    return notFound();
  }
  const likelyProducts = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, productVariant.product.categoryId),
    with: {
      variants: true,
    },
  });
  return (
    <>
      <Header />
      <main className="desktop-container space-y-14 py-8">
        {/* Figma UI Desktop: galeria 780px (imagem 700x700) + infos 536px, gap 36 */}
        <div className="grid grid-cols-[1.45fr_1fr] items-start gap-9">
          <div className="sticky top-24">
            <Image
              src={productVariant.imageUrl}
              alt={productVariant.name}
              sizes="700px"
              height={0}
              width={0}
              className="aspect-square h-auto w-full rounded-[24px] bg-[#eff1f3] object-cover"
            />
          </div>

          <div className="flex flex-col space-y-6">
            <div className="space-y-1">
              {/* DESCRIÇÃO */}
              <h2 className="text-3xl font-semibold">
                {productVariant.product.name}
              </h2>
              <h3 className="text-muted-foreground text-base">
                {productVariant.name}
              </h3>
              <h3 className="pt-2 text-2xl font-semibold">
                {formatCentsToBRL(productVariant.priceInCents)}
              </h3>
            </div>

            <VariantSelector
              selectedVariantSlug={productVariant.slug}
              variants={productVariant.product.variants}
            />

            <ProductActions productVariantId={productVariant.id} />

            <p className="text-muted-foreground leading-relaxed">
              {productVariant.product.description}
            </p>
          </div>
        </div>

        <ProductList title="Talvez você goste" products={likelyProducts} />
      </main>
      <Footer />
    </>
  );
};

export default ProductVariantPage;
