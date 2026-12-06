import { desc } from "drizzle-orm";
import Image from "next/image";

import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import { db } from "@/db";
import { productTable } from "@/db/schema";

const Home = async () => {
  const products = await db.query.productTable.findMany({
    with: {
      variants: true,
    },
  });
  const newlyCreatedProducts = await db.query.productTable.findMany({
    orderBy: [desc(productTable.createdAt)],
    with: {
      variants: true,
    },
  });
  const categories = await db.query.categoryTable.findMany({});

  return (
    <>
      <Header />
      <main className="space-y-12 py-8">
        <div className="desktop-container">
          <Image
            src="/banner-01.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="1216px"
            className="h-auto w-full rounded-3xl object-cover"
          />
        </div>

        <ProductList products={products} title="Mais vendidos" />

        <div className="desktop-container">
          <CategorySelector categories={categories} />
        </div>

        <div className="desktop-container">
          <Image
            src="/banner-02.png"
            alt="Leve uma vida com estilo"
            height={0}
            width={0}
            sizes="1216px"
            className="h-auto w-full rounded-3xl object-cover"
          />
        </div>

        <ProductList products={newlyCreatedProducts} title="Novos produtos" />
      </main>
      <Footer />
    </>
  );
};

export default Home;
