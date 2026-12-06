"use client";

import { LogOutIcon, SearchIcon, UserRoundIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { useCategories } from "@/hooks/queries/use-categories";
import { authClient } from "@/lib/auth-client";

import { Button } from "../ui/button";
import { Cart } from "./cart";

const fallbackCategories = [
  { name: "Camisetas", slug: "camisetas" },
  { name: "Bermuda & Shorts", slug: "bermuda-shorts" },
  { name: "Calças", slug: "calcas" },
  { name: "Jaquetas & Moletons", slug: "jaquetas-moletons" },
  { name: "Tênis", slug: "tenis" },
  { name: "Acessórios", slug: "acessorios" },
];

export const Header = () => {
  const { data: session } = authClient.useSession();
  const { data: categories } = useCategories();
  const navCategories =
    categories && categories.length > 0 ? categories : fallbackCategories;
  const firstName = session?.user?.name?.split(" ")?.[0];

  return (
    <header className="bg-background sticky top-0 z-40">
      <div className="desktop-container">
        <div className="relative flex h-16 items-center justify-between">
          {session?.user ? (
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <UserRoundIcon className="size-5" />
                Olá, {firstName}!
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-8"
                title="Sair"
                onClick={() => authClient.signOut()}
              >
                <LogOutIcon />
              </Button>
            </div>
          ) : (
            <Link
              href="/authentication"
              className="flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary"
            >
              <UserRoundIcon className="size-5" />
              Olá! Faça seu login
            </Link>
          )}

          <Link
            href="/"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Image src="/logo.svg" alt="BEWEAR" width={110} height={28.8} />
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              title="Buscar"
              aria-label="Buscar"
            >
              <SearchIcon />
            </Button>
            <Cart />
          </div>
        </div>

        <nav className="flex items-center justify-center gap-12 pb-4">
          {navCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="text-foreground/70 text-sm font-medium transition-colors hover:text-black"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
