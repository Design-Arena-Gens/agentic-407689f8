import Link from "next/link";
import useSWR from "swr";

import { useAuth } from "@/context/auth-context";

const AdminDashboard = () => {
  const { user } = useAuth();
  const { data } = useSWR(user?.role === "admin" ? "/api/admin/insights" : null);

  if (!user || user.role !== "admin") {
    return <div className="container py-16 text-sm text-slate-600">Admin access required.</div>;
  }

  return (
    <div className="container py-16">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-primary">Admin console</h1>
          <p className="mt-2 text-sm text-slate-600">
            Manage catalog, orders, and customers with Angantic control center.
          </p>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Link
          href="/admin/products"
          className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="text-lg font-semibold text-primary">Products</h2>
          <p className="mt-2 text-sm text-slate-600">Curate catalog, manage inventory, highlight features.</p>
          <p className="mt-4 text-xs font-semibold uppercase text-accent">Manage</p>
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="text-lg font-semibold text-primary">Orders</h2>
          <p className="mt-2 text-sm text-slate-600">Monitor payments, update fulfilment, craft experiences.</p>
          <p className="mt-4 text-xs font-semibold uppercase text-accent">Track</p>
        </Link>
        <Link
          href="/admin/users"
          className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="text-lg font-semibold text-primary">Users</h2>
          <p className="mt-2 text-sm text-slate-600">Understand community, empower loyalty, respond swiftly.</p>
          <p className="mt-4 text-xs font-semibold uppercase text-accent">View</p>
        </Link>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {data?.insights?.map((insight: any) => (
          <div key={insight.title} className="rounded-3xl border border-slate-100 p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase text-accent">{insight.title}</p>
            <p className="mt-2 text-3xl font-semibold text-primary">{insight.value}</p>
            <p className="mt-2 text-xs text-slate-500">{insight.trend}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
