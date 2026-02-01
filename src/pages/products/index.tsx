import { useMemo, useState } from "react";
import { FunnelIcon, Squares2X2Icon } from "@heroicons/react/24/outline";
import clsx from "clsx";

import ProductCard from "@/components/product-card";
import { useProducts } from "@/hooks/use-products";

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const ratingOptions = [
  { value: 4.5, label: "4.5 & up" },
  { value: 4, label: "4.0 & up" },
  { value: 3, label: "3.0 & up" },
];

const categoryOptions = [
  { value: "", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "accessories", label: "Accessories" },
  { value: "lifestyle", label: "Lifestyle" },
];

const ProductListingPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState<number | undefined>(undefined);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [sort, setSort] = useState("newest");

  const params = useMemo(
    () => ({
      search: search || undefined,
      category: category || undefined,
      rating,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      sort,
    }),
    [category, maxPrice, minPrice, rating, search, sort]
  );

  const { products, isLoading } = useProducts(params);

  return (
    <div className="container py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-primary">Shop the collection</h1>
          <p className="text-sm text-slate-600">Curated selection of essentials for every season.</p>
        </div>
        <div className="flex items-center gap-2">
          <Squares2X2Icon className="h-5 w-5 text-slate-400" />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6 rounded-3xl border border-slate-100 p-6 shadow-sm">
          <div>
            <label htmlFor="search" className="text-xs font-semibold uppercase text-slate-500">
              Search
            </label>
            <div className="mt-2 flex items-center gap-2 rounded-full border border-slate-200 px-4">
              <FunnelIcon className="h-5 w-5 text-slate-400" />
              <input
                id="search"
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Product name"
                className="w-full border-none py-2 text-sm focus:outline-none"
              />
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase text-slate-500">Category</span>
            <div className="mt-3 space-y-2">
              {categoryOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setCategory(option.value)}
                  className={clsx(
                    "w-full rounded-full border px-4 py-2 text-left text-sm",
                    category === option.value
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-slate-200 text-slate-600 hover:border-primary"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase text-slate-500">Price</span>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                className="rounded-full border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                className="rounded-full border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase text-slate-500">Rating</span>
            <div className="mt-3 space-y-2">
              {ratingOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:border-primary"
                >
                  <input
                    type="radio"
                    name="rating"
                    value={option.value}
                    checked={rating === option.value}
                    onChange={() => setRating(option.value)}
                  />
                  {option.label}
                </label>
              ))}
              <button
                type="button"
                onClick={() => setRating(undefined)}
                className="text-xs font-medium text-slate-500 hover:text-primary"
              >
                Clear rating
              </button>
            </div>
          </div>
        </aside>
        <section>
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-80 animate-pulse rounded-3xl bg-slate-100" />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductListingPage;
