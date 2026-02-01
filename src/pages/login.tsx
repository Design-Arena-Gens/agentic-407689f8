import { useState } from "react";

import { useAuth } from "@/context/auth-context";

const LoginPage = () => {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await signIn(email, password);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Unable to sign in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex items-center justify-center py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-primary">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500">Sign in to access your curated Angantic space.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="text-xs font-medium uppercase text-slate-500">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-full border border-slate-200 px-4 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="text-xs font-medium uppercase text-slate-500">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-full border border-slate-200 px-4 py-2 text-sm"
              required
            />
          </div>
          {error ? <p className="text-sm text-red-500">{error}</p> : null}
          <button
            type="submit"
            className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-500">
          New here? <a href="/register" className="font-medium text-accent">Create an account</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
