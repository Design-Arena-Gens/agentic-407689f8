import Link from "next/link";

const Hero = () => (
  <section className="container grid gap-10 py-16 md:grid-cols-2 md:items-center">
    <div className="space-y-6">
      <span className="inline-flex items-center rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
        Angantic Collections 2024
      </span>
      <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
        Elevate your everyday with curated premium essentials
      </h1>
      <p className="text-base text-slate-600 sm:text-lg">
        Discover thoughtfully designed apparel, accessories, and lifestyle products that bring
        together craftsmanship, sustainability, and a refined aesthetic.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/products"
          className="rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-white hover:bg-primary/90"
        >
          Shop new arrivals
        </Link>
        <Link
          href="/about"
          className="rounded-full border border-primary px-6 py-3 text-center text-sm font-medium text-primary hover:bg-primary hover:text-white"
        >
          Explore the story
        </Link>
      </div>
    </div>
    <div className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-2xl">
      <img
        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80"
        alt="Premium fashion"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent" />
    </div>
  </section>
);

export default Hero;
