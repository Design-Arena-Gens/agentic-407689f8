import Link from "next/link";

const categories = [
  {
    slug: "apparel",
    title: "Apparel",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "accessories",
    title: "Accessories",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle",
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
  },
];

const CategoryGrid = () => (
  <section className="container py-16">
    <div className="flex items-center justify-between">
      <h2 className="text-2xl font-semibold text-primary">Shop by category</h2>
      <a href="/categories" className="text-sm font-medium text-accent">
        View all
      </a>
    </div>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/products?category=${category.slug}`}
          className="group relative overflow-hidden rounded-3xl bg-slate-900"
        >
          <img
            src={category.image}
            alt={category.title}
            className="h-64 w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-end p-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-white/80">{category.slug}</p>
              <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default CategoryGrid;
