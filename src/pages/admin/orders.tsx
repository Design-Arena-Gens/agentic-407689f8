import api from "@/lib/axios";
import useSWR from "swr";

import { useAuth } from "@/context/auth-context";

const AdminOrdersPage = () => {
  const { user } = useAuth();
  const { data, mutate } = useSWR(user?.role === "admin" ? "/api/admin/orders" : null);

  if (!user || user.role !== "admin") {
    return <div className="container py-16 text-sm text-slate-600">Admin access required.</div>;
  }

  const updateStatus = async (orderId: string, status: string) => {
    await api.put(`/api/admin/orders/${orderId}`, { status });
    await mutate();
  };

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-semibold text-primary">Orders</h1>
      <div className="mt-8 space-y-6">
        {data?.orders?.map((order: any) => (
          <div key={order._id} className="space-y-4 rounded-3xl border border-slate-100 p-6 shadow-sm">
            <div className="flex flex-col gap-2 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
              <span>Order #{order._id}</span>
              <span className="font-semibold text-primary">{order.user?.name}</span>
              <span className="text-xs uppercase tracking-wide text-slate-500">
                {new Date(order.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              {order.items.map((item: any) => (
                <div key={item.product._id} className="flex items-center justify-between">
                  <span>
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-primary">₹{item.priceAtPurchase.toFixed(0)}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4 border-t border-slate-200 pt-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
              <span className="font-semibold text-primary">Total: ₹{order.total.toFixed(0)}</span>
              <div className="flex items-center gap-3">
                <span>Status</span>
                <select
                  value={order.status}
                  onChange={(event) => updateStatus(order._id, event.target.value)}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm"
                >
                  {[
                    "pending",
                    "paid",
                    "shipped",
                    "completed",
                    "cancelled",
                  ].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrdersPage;
