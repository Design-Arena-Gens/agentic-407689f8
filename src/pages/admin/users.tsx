import api from "@/lib/axios";
import useSWR from "swr";

import { useAuth } from "@/context/auth-context";

const AdminUsersPage = () => {
  const { user } = useAuth();
  const { data, mutate } = useSWR(user?.role === "admin" ? "/api/admin/users" : null);

  if (!user || user.role !== "admin") {
    return <div className="container py-16 text-sm text-slate-600">Admin access required.</div>;
  }

  const updateRole = async (userId: string, role: string) => {
    await api.put(`/api/admin/users/${userId}`, { role });
    await mutate();
  };

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-semibold text-primary">Customers</h1>
      <div className="mt-8 space-y-4">
        {data?.users?.map((item: any) => (
          <div key={item._id} className="flex flex-col gap-4 rounded-3xl border border-slate-100 p-6 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">{item.name}</p>
              <p className="text-xs text-slate-500">{item.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-wide text-slate-500">Role</span>
              <select
                value={item.role}
                onChange={(event) => updateRole(item._id, event.target.value)}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm"
              >
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsersPage;
