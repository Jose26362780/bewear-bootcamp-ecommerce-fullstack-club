"use client";

import { LogInIcon, LogOutIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";

import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Cart } from "./cart";

export const Header = () => {
  const { data: session } = authClient.useSession();
  return (
    <header className="bg-background sticky top-0 z-40 border-b">
      <div className="desktop-container flex h-[72px] items-center justify-between gap-8">
        <div className="flex items-center gap-10">
          <Link href="/">
            <Image src="/logo.svg" alt="BEWEAR" width={110} height={28.8} />
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="hover:text-primary text-sm font-medium transition-colors"
            >
              Início
            </Link>
            <Link
              href="/my-orders"
              className="hover:text-primary text-sm font-medium transition-colors"
            >
              Meus pedidos
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {session?.user ? (
            <>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage
                    src={session?.user?.image as string | undefined}
                  />
                  <AvatarFallback>
                    {session?.user?.name?.split(" ")?.[0]?.[0]}
                    {session?.user?.name?.split(" ")?.[1]?.[0]}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <h3 className="text-sm font-semibold">
                    {session?.user?.name}
                  </h3>
                  <span className="text-muted-foreground block text-xs">
                    {session?.user?.email}
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => authClient.signOut()}
                title="Sair"
              >
                <LogOutIcon />
              </Button>
            </>
          ) : (
            <Button asChild variant="outline">
              <Link href="/authentication">
                <LogInIcon />
                Entrar
              </Link>
            </Button>
          )}
          <Cart />
        </div>
      </div>
    </header>
  );
};
