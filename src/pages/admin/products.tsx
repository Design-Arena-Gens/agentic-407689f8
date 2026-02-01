import { useEffect, useState } from "react";
import useSWR from "swr";
import api from "@/lib/axios";

import { useAuth } from "@/context/auth-context";

const emptyState = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  discount: 0,
  stock: 0,
  featured: false,
  rating: 4.8,
  images: [""],
  category: "",
};

const AdminProductsPage = () => {
  const { user } = useAuth();
  const { data, mutate } = useSWR(user?.role === "admin" ? "/api/admin/products" : null);
  const [form, setForm] = useState(emptyState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setForm(emptyState);
    setEditingId(null);
  }, [user]);

  if (!user || user.role !== "admin") {
    return <div className="container py-16 text-sm text-slate-600">Admin access required.</div>;
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      if (editingId) {
        await api.put(`/api/admin/products/${editingId}`, form);
        setMessage("Product updated");
      } else {
        await api.post("/api/admin/products", form);
        setMessage("Product created");
      }
      setForm(emptyState);
      setEditingId(null);
      await mutate();
    } catch (error) {
      console.error(error);
      setMessage("Unable to save product");
    }
  };

  const handleEdit = (product: any) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      discount: product.discount,
      stock: product.stock,
      featured: product.featured,
      rating: product.rating,
      images: product.images,
      category: product.category?._id ?? "",
    });
  };

  const handleDelete = async (productId: string) => {
    await api.delete(`/api/admin/products/${productId}`);
    await mutate();
  };

  return (
    <div className="container grid gap-10 py-16 lg:grid-cols-[3fr_2fr]">
      <div>
        <h1 className="text-3xl font-semibold text-primary">Products</h1>
        <div className="mt-8 space-y-4">
          {data?.products?.map((product: any) => (
            <div key={product._id} className="space-y-3 rounded-3xl border border-slate-100 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-accent">{product.category?.name}</p>
                  <h2 className="text-lg font-semibold text-primary">{product.name}</h2>
                  <p className="text-sm text-slate-600">₹{product.price}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(product)}
                    className="text-xs font-semibold text-accent"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(product._id)}
                    className="text-xs font-semibold text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="rounded-3xl border border-slate-100 p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-primary">
          {editingId ? "Edit product" : "Create product"}
        </h2>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {Object.entries({
            name: "Name",
            slug: "Slug",
            description: "Description",
            price: "Price",
            discount: "Discount",
            stock: "Stock",
            rating: "Rating",
            category: "Category ID",
          }).map(([key, label]) => (
            <div key={key}>
              <label className="text-xs font-semibold uppercase text-slate-500">{label}</label>
              <input
                value={(form as any)[key]}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    [key]: key === "price" || key === "discount" || key === "stock" || key === "rating"
                      ? Number(event.target.value)
                      : event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-full border border-slate-200 px-4 py-2 text-sm"
                required={key !== "discount"}
              />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold uppercase text-slate-500">Images</label>
            <textarea
              value={form.images.join("\n")}
              onChange={(event) => setForm((prev) => ({ ...prev, images: event.target.value.split("\n") }))}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-2 text-sm"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase text-slate-500">Featured</label>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => setForm((prev) => ({ ...prev, featured: event.target.checked }))}
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
          >
            {editingId ? "Update" : "Create"}
          </button>
          {message ? <p className="text-sm text-slate-600">{message}</p> : null}
        </form>
      </aside>
    </div>
  );
};

export default AdminProductsPage;
