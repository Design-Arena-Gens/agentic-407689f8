import { useState } from "react";
import api from "@/lib/axios";
import Head from "next/head";

import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";

const CheckoutPage = () => {
  const { items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleCheckout = async () => {
    try {
      setLoading(true);
      setMessage(null);
      const res = await api.post("/api/payments/create-order", {
        items: items.map((item) => ({
          productId: item.product._id,
          quantity: item.quantity,
          price: item.product.price,
        })),
      });

      const { order, razorpayKeyId } = res.data;

      if (!(window as any).Razorpay) {
        setMessage("Payment gateway unavailable. Please refresh and try again.");
        return;
      }

      const options = {
        key: razorpayKeyId,
        amount: order.amount,
        currency: order.currency,
        name: "Angantic Commerce",
        description: "Premium essentials",
        order_id: order.id,
        handler: async (response: any) => {
          await api.post("/api/payments/verify", {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            orderId: order.receipt,
          });
          clear();
          setMessage("Payment successful. Your order is confirmed.");
        },
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: {
          color: "#0f172a",
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);
      setMessage("Unable to process payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-16">
      <Head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" defer />
      </Head>
      <div className="grid gap-10 lg:grid-cols-[7fr_5fr]">
        <div>
          <h1 className="text-3xl font-semibold text-primary">Checkout</h1>
          <p className="mt-2 text-sm text-slate-600">Secure checkout powered by Razorpay.</p>
          <div className="mt-8 space-y-6">
            {items.map((item) => (
              <div key={item.product._id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary">{item.product.name}</p>
                  <p className="text-xs text-slate-500">Qty {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold text-primary">
                  ₹{(item.product.price * item.quantity).toFixed(0)}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-lg font-semibold text-primary">
              <span>Total</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
          </div>
        </div>
        <aside className="rounded-3xl border border-slate-100 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-primary">Payment</h2>
          <p className="mt-2 text-sm text-slate-600">
            Razorpay ensures encrypted transactions with multi-layer security.
          </p>
          <button
            type="button"
            onClick={handleCheckout}
            className="mt-6 w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={loading || items.length === 0}
          >
            {loading ? "Processing..." : "Pay securely"}
          </button>
          {message ? <p className="mt-4 text-sm text-slate-600">{message}</p> : null}
        </aside>
      </div>
    </div>
  );
};

export default CheckoutPage;
