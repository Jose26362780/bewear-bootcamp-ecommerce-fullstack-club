import { desc } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";

import CategorySelector from "@/components/common/category-selector";
import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductList from "@/components/common/product-list";
import { db } from "@/db";
import { productTable } from "@/db/schema";

const promoPillClassName =
  "absolute right-[24px] bottom-[17px] rounded-full bg-white/90 px-5 py-4 text-lg leading-[1.15] font-semibold text-black shadow-sm backdrop-blur-[3.5px] transition hover:bg-white";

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
        {/* Hero desktop (Figma UI Desktop: frame 1352x800, rounded-24) */}
        <div className="desktop-container">
          <div className="relative aspect-[1352/800] w-full overflow-hidden rounded-[24px] bg-gradient-to-b from-[#7459ed] from-[11.375%] to-[#d4d7e4]">
            <Image
              src="/hero-desktop.png"
              alt="Leve uma vida com estilo"
              fill
              sizes="1352px"
              className="object-cover"
            />
            <p className="absolute top-[18.75%] left-[7.3%] text-lg font-medium tracking-wide text-white">
              LEVE UMA
            </p>
            <p className="absolute top-[62.6%] left-[4.4%] w-[12.6%] text-lg leading-snug text-white">
              VISTA-SE COM ATITUDE.
            </p>
            <p className="absolute right-[4%] bottom-[18%] w-[14.5%] text-lg leading-snug text-white">
              CONFORTO &amp; PERSONALIDADE.
            </p>
            <Link
              href="/category/camisetas"
              className="absolute bottom-[5.4%] left-1/2 -translate-x-1/2 rounded-full bg-white/30 px-8 py-3 text-lg font-semibold text-white backdrop-blur-[3.5px] transition hover:bg-white/45"
            >
              Comprar
            </Link>
          </div>
        </div>

        <ProductList products={products} title="Mais vendidos" />

        <div className="desktop-container">
          <CategorySelector categories={categories} />
        </div>

        {/* Tiles promocionais desktop (Figma: 513x307 + 513x307 + 815x638, gap 24) */}
        <section className="desktop-container">
          <div className="grid grid-cols-[1fr_1.59fr] gap-6">
            <div className="flex flex-col gap-6">
              <div className="relative aspect-[513/307] overflow-hidden rounded-[15px] bg-gradient-to-b from-[#b9bbca] to-[#eeeff6]">
                <p className="absolute top-[30px] left-[30px] text-2xl font-medium text-white">
                  Tênis
                </p>
                <Image
                  src="/promo-shoe.png"
                  alt="Tênis Jordan"
                  width={340}
                  height={307}
                  sizes="340px"
                  className="absolute top-0 left-1/2 h-full w-[66.3%] -translate-x-1/2 object-cover"
                />
                <Link href="/category/tenis" className={promoPillClassName}>
                  Comprar
                </Link>
              </div>

              <div
                className="relative aspect-[513/307] overflow-hidden rounded-[15px]"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgb(176,177,240) 0%, rgb(234,239,250) 100%)",
                }}
              >
                <p className="absolute top-[30px] left-[30px] text-2xl font-medium text-white">
                  Tênis
                </p>
                <Image
                  src="/promo-sneaker.png"
                  alt="Tênis"
                  width={343}
                  height={307}
                  sizes="343px"
                  className="absolute top-0 left-1/2 h-full w-[66.9%] -translate-x-1/2 object-cover"
                />
                <Link href="/category/tenis" className={promoPillClassName}>
                  Comprar
                </Link>
              </div>
            </div>

            <div
              className="relative aspect-[815/638] overflow-hidden rounded-[15px]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgb(160,203,233) 0%, rgb(234,239,250) 100%)",
              }}
            >
              <p className="absolute top-[30px] left-[30px] text-2xl font-medium text-white">
                Nova coleção
              </p>
              <Image
                src="/promo-man.png"
                alt="Nova coleção"
                width={704}
                height={580}
                sizes="704px"
                className="absolute top-[9.1%] left-[6.9%] h-[90.9%] w-[86.4%] object-cover"
              />
              <Link
                href="/category/camisetas"
                className={promoPillClassName}
              >
                Comprar
              </Link>
            </div>
          </div>
        </section>

        <ProductList products={newlyCreatedProducts} title="Novos produtos" />
      </main>
      <Footer />
    </>
  );
};

export default Home;
