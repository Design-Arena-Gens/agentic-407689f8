import Link from "next/link";
import { StarIcon } from "@heroicons/react/24/solid";

import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const discountPrice = product.discount
    ? product.price - product.price * (product.discount / 100)
    : product.price;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={product.images?.[0] ?? "https://images.unsplash.com/photo-1542291026-7eec264c27ff"}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.discount ? (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-2 py-1 text-xs font-semibold uppercase text-white">
            -{product.discount}%
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2 text-xs font-medium uppercase text-accent">
          <span>{product.category?.name ?? "Essential"}</span>
          <span className="flex items-center gap-1 text-amber-500">
            <StarIcon className="h-4 w-4" />
            {product.rating?.toFixed(1) ?? "4.8"}
          </span>
        </div>
        <h3 className="text-base font-semibold text-primary">{product.name}</h3>
        <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-lg font-semibold text-primary">₹{discountPrice.toFixed(0)}</span>
          {product.discount ? (
            <span className="text-sm text-slate-400 line-through">₹{product.price.toFixed(0)}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
