import useSWR from "swr";
import ProductCard from "@/components/product-card";

const FeaturedProducts = () => {
  const { data } = useSWR("/api/products?featured=true&limit=4");

  return (
    <section className="container py-16">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-primary">Featured products</h2>
        <a href="/products" className="text-sm font-medium text-accent">
          View all
        </a>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data?.products?.map((product: any) => (
          <ProductCard key={product._id} product={product} />
        )) || (
          <div className="text-sm text-slate-500">Loading curated picks...</div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
