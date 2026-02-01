import Link from "next/link";

const Footer = () => (
  <footer className="border-t border-slate-100 bg-slate-50">
    <div className="container grid gap-8 py-12 md:grid-cols-4">
      <div>
        <h3 className="text-lg font-semibold text-primary">Angantic Commerce</h3>
        <p className="mt-3 text-sm text-slate-600">
          Premium e-commerce experiences crafted with modern web technologies and Angantic CLI
          practices.
        </p>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Explore</h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>
            <Link href="/products">Shop</Link>
          </li>
          <li>
            <Link href="/categories">Categories</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Support</h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>
            <Link href="/support">Help Center</Link>
          </li>
          <li>
            <Link href="/returns">Returns</Link>
          </li>
          <li>
            <Link href="/shipping">Shipping</Link>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wide text-primary">Newsletter</h4>
        <p className="mt-3 text-sm text-slate-600">
          Subscribe for curated product drops, exclusive offers, and Angantic insights.
        </p>
        <form className="mt-4 flex gap-2">
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
          >
            Join
          </button>
        </form>
      </div>
    </div>
    <div className="border-t border-slate-200 py-6">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
        <p>© {new Date().getFullYear()} Angantic Commerce. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>Terms</span>
          <span>Privacy</span>
          <span>Cookies</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
