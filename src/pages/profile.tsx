import { useEffect, useState } from "react";
import api from "@/lib/axios";

import { useAuth } from "@/context/auth-context";

const ProfilePage = () => {
  const { user, hydrate } = useAuth();
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(user?.name ?? "");

  useEffect(() => {
    setName(user?.name ?? "");
  }, [user]);

  const handleUpdate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      await api.put("/api/users/profile", { name });
      await hydrate();
      setMessage("Profile updated successfully");
    } catch (error) {
      console.error(error);
      setMessage("Unable to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="container py-16 text-sm text-slate-600">Please sign in to view profile.</div>;
  }

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-semibold text-primary">Your profile</h1>
      <p className="mt-2 text-sm text-slate-600">Manage your Angantic identity and preferences.</p>
      <form onSubmit={handleUpdate} className="mt-8 max-w-xl space-y-4">
        <div>
          <label htmlFor="name" className="text-xs font-semibold uppercase text-slate-500">
            Full name
          </label>
          <input
            id="name"
            type="text"
            className="mt-2 w-full rounded-full border border-slate-200 px-4 py-2 text-sm"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email" className="text-xs font-semibold uppercase text-slate-500">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={user.email}
            disabled
            className="mt-2 w-full rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-500"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save changes"}
        </button>
        {message ? <p className="text-sm text-slate-600">{message}</p> : null}
      </form>
    </div>
  );
};

export default ProfilePage;
