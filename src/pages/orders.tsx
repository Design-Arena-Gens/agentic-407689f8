import useSWR from "swr";

import { useAuth } from "@/context/auth-context";

const OrdersPage = () => {
  const { user } = useAuth();
  const { data, isLoading } = useSWR(user ? "/api/orders" : null);

  if (!user) {
    return <div className="container py-16 text-sm text-slate-600">Sign in to view orders.</div>;
  }

  if (isLoading) {
    return <div className="container py-16 text-sm text-slate-600">Loading orders...</div>;
  }

  const orders = data?.orders ?? [];

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-semibold text-primary">Order history</h1>
      <p className="mt-2 text-sm text-slate-600">Review your Angantic purchases and statuses.</p>
      <div className="mt-8 space-y-6">
        {orders.length === 0 ? (
          <div className="rounded-3xl border border-slate-100 p-8 text-sm text-slate-600">
            You haven&apos;t placed any orders yet.
          </div>
        ) : (
          orders.map((order: any) => (
            <div key={order._id} className="space-y-4 rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex flex-col gap-2 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
                <span>Order #{order._id}</span>
                <span className="font-semibold text-primary">Status: {order.status}</span>
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="space-y-3 text-sm text-slate-600">
                {order.items.map((item: any) => (
                  <div key={item.product._id} className="flex items-center justify-between">
                    <span>
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-primary">₹{item.priceAtPurchase.toFixed(0)}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-semibold text-primary">
                <span>Total paid</span>
                <span>₹{order.total.toFixed(0)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
