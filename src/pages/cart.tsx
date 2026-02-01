import Link from "next/link";
import { useState } from "react";

import { useCart } from "@/context/cart-context";

const CartPage = () => {
  const { items, subtotal, updateQuantity, removeFromCart, applyCoupon } = useCart();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [loadingCoupon, setLoadingCoupon] = useState(false);

  const handleApplyCoupon = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoadingCoupon(true);
    try {
      const discountAmount = await applyCoupon(coupon);
      setDiscount(discountAmount);
    } catch (error) {
      console.error(error);
      setDiscount(0);
    } finally {
      setLoadingCoupon(false);
    }
  };

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-semibold text-primary">Shopping bag</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-slate-100 p-10 text-center text-sm text-slate-600">
          Your bag is currently empty. Discover curated pieces in our
          <Link href="/products" className="ml-1 font-medium text-accent">
            collections
          </Link>
          .
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.product._id}
                className="grid gap-6 rounded-3xl border border-slate-100 p-6 shadow-sm md:grid-cols-[200px_1fr]"
              >
                <img
                  src={item.product.images?.[0]}
                  alt={item.product.name}
                  className="h-48 w-full rounded-2xl object-cover"
                />
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-primary">{item.product.name}</h2>
                      <p className="text-sm text-slate-600">{item.product.category?.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product._id)}
                      className="text-xs font-medium text-slate-500 hover:text-primary"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center rounded-full border border-slate-200">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product._id, Math.max(1, item.quantity - 1))}
                        className="px-4 py-2 text-lg"
                      >
                        -
                      </button>
                      <span className="w-12 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                        className="px-4 py-2 text-lg"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-lg font-semibold text-primary">
                      ₹{(item.product.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="space-y-6 rounded-3xl border border-slate-100 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-primary">Order summary</h3>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-primary">₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Discount</span>
                <span className="font-medium text-green-600">-₹{discount.toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-medium text-primary">₹0</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold text-primary">
                <span>Total</span>
                <span>₹{(subtotal - discount).toFixed(0)}</span>
              </div>
            </div>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={coupon}
                onChange={(event) => setCoupon(event.target.value.toUpperCase())}
                placeholder="Coupon code"
                className="w-full rounded-full border border-slate-200 px-4 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
                disabled={loadingCoupon}
              >
                Apply
              </button>
            </form>
            <Link
              href="/checkout"
              className="block rounded-full bg-primary px-6 py-3 text-center text-sm font-semibold text-white hover:bg-primary/90"
            >
              Proceed to checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CartPage;
