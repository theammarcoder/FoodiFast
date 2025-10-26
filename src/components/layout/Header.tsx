
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartProvider";
import { Logo } from "@/components/Logo";
import { DarkModeToggle } from "@/components/DarkModeToggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/firebase";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { cart } = useCart();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const { user } = useUser();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4">
        {/* Logo */}
        <div className="mr-4 flex">
          <Logo />
        </div>

        {/* Centered Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium mx-auto">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-foreground/80",
                  isActive ? "text-foreground underline decoration-primary underline-offset-4" : "text-foreground/60"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right-aligned Actions */}
        <div className="flex flex-1 items-center justify-end space-x-2">
            <div className="hidden md:flex items-center justify-end space-x-2">
                <Button variant="ghost" size="icon" asChild className="relative">
                  <Link href="/cart" aria-label="Shopping Cart">
                    <ShoppingCart className="h-6 w-6" />
                    {isClient && cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                        {cartItemCount}
                    </span>
                    )}
                  </Link>
                </Button>
                {user ? (
                  <Link href="/profile">
                    <Button variant="ghost" size="icon" aria-label="User Profile">
                        <User className="h-6 w-6" />
                    </Button>
                  </Link>
                ) : (
                  <Button asChild>
                    <Link href="/login">Login</Link>
                  </Button>
                )}
                <DarkModeToggle />
            </div>
            {/* Mobile Menu & Actions */}
            <div className="flex items-center md:hidden space-x-2">
                <Button variant="ghost" size="icon" asChild className="relative">
                  <Link href="/cart" aria-label="Shopping Cart">
                    <ShoppingCart className="h-6 w-6" />
                    {isClient && cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                        {cartItemCount}
                    </span>
                    )}
                  </Link>
                </Button>
                 {user ? (
                  <Link href="/profile">
                    <Button variant="ghost" size="icon" aria-label="User Profile">
                        <User className="h-6 w-6" />
                    </Button>
                  </Link>
                ) : (
                  <Button asChild>
                    <Link href="/login">Login</Link>
                  </Button>
                )}
                <DarkModeToggle />
                <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                    <SheetHeader className="p-4">
                    <SheetTitle>
                        <Logo />
                    </SheetTitle>
                    </SheetHeader>
                    <Separator />
                    <nav className="flex flex-col gap-4 p-4">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={cn(
                            "text-lg font-medium transition-colors hover:text-foreground",
                            isActive ? "text-foreground" : "text-foreground/80"
                          )}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                    </nav>
                </SheetContent>
                </Sheet>
            </div>
        </div>
      </div>
    </header>
  );
}
