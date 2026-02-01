import { useState } from "react";

import { useAuth } from "@/context/auth-context";

const RegisterPage = () => {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await signUp({ name, email, password });
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Unable to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex items-center justify-center py-16">
      <div className="w-full max-w-md rounded-3xl border border-slate-100 p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-primary">Join Angantic</h1>
        <p className="mt-2 text-sm text-slate-500">Create an account to discover curated collections.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="name" className="text-xs font-medium uppercase text-slate-500">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-full border border-slate-200 px-4 py-2 text-sm"
              required
            />
          </div>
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
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="mt-4 text-sm text-slate-500">
          Already have an account? <a href="/login" className="font-medium text-accent">Sign in</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
