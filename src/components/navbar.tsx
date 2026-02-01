import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { Bars3Icon, ShoppingBagIcon, UserCircleIcon } from "@heroicons/react/24/outline";

import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/profile", label: "Profile" },
  { href: "/orders", label: "Orders" },
];

const Navbar = () => {
  const router = useRouter();
  const { token, signOut } = useAuth();
  const { cartCount } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-lg font-semibold text-primary">
          Angantic Commerce
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                router.pathname === link.href
                  ? "text-primary"
                  : "text-slate-600 hover:text-primary"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative text-slate-600 hover:text-primary">
            <ShoppingBagIcon className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
          {token ? (
            <button
              type="button"
              onClick={signOut}
              className="hidden rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 transition hover:border-primary hover:text-primary md:block"
            >
              Sign out
            </button>
          ) : (
            <Link
              href="/login"
              className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600 transition hover:border-primary hover:text-primary md:flex"
            >
              <UserCircleIcon className="h-5 w-5" />
              Sign in
            </Link>
          )}
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 md:hidden"
            onClick={() => setOpen(!open)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-medium text-slate-600">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            ))}
            {token ? (
              <button
                type="button"
                onClick={signOut}
                className="text-left text-sm font-medium text-slate-600 hover:text-primary"
              >
                Sign out
              </button>
            ) : (
              <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-primary">
                Sign in
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
