import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Tab } from "@headlessui/react";
import { ShieldCheckIcon, TruckIcon } from "@heroicons/react/24/outline";

import { useCart } from "@/context/cart-context";
import { useProduct } from "@/hooks/use-product";

const ProductDetailPage = () => {
  const router = useRouter();
  const { slug } = router.query as { slug: string };
  const { product, isLoading } = useProduct(slug);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [slug]);

  if (isLoading || !product) {
    return <div className="container py-16 text-sm text-slate-500">Loading product details...</div>;
  }

  const discountPrice = product.discount
    ? product.price - product.price * (product.discount / 100)
    : product.price;

  return (
    <div className="container grid gap-12 py-16 lg:grid-cols-[6fr_4fr]">
      <div>
        <Tab.Group>
          <Tab.List className="grid grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <Tab key={image} className="focus:outline-none">
                {({ selected }) => (
                  <div
                    className={`aspect-square overflow-hidden rounded-2xl border ${
                      selected ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <img src={image} alt={`${product.name}-${index}`} className="h-full w-full object-cover" />
                  </div>
                )}
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels className="mt-6">
            {product.images.map((image) => (
              <Tab.Panel key={image} className="overflow-hidden rounded-3xl bg-slate-100">
                <img src={image} alt={product.name} className="h-full w-full object-cover" />
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </div>
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-wide text-accent">{product.category?.name}</p>
          <h1 className="mt-2 text-3xl font-semibold text-primary">{product.name}</h1>
          <p className="mt-3 text-sm text-slate-600">{product.description}</p>
        </div>
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-semibold text-primary">₹{discountPrice.toFixed(0)}</span>
          {product.discount ? (
            <span className="text-lg text-slate-400 line-through">₹{product.price.toFixed(0)}</span>
          ) : null}
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase text-accent">
            Save {product.discount}%
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-600">Quantity</span>
          <div className="flex items-center rounded-full border border-slate-200">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              className="px-4 py-2 text-lg"
            >
              -
            </button>
            <span className="w-10 text-center text-sm font-medium">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
              className="px-4 py-2 text-lg"
            >
              +
            </button>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wide text-green-600">
            {product.stock > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => addToCart(product, quantity)}
            className="w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90"
            disabled={product.stock === 0}
          >
            Add to cart
          </button>
          <button
            type="button"
            className="w-full rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
          >
            Buy now
          </button>
        </div>
        <div className="grid gap-3 rounded-3xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <ShieldCheckIcon className="h-6 w-6 text-accent" />
            <div>
              <h3 className="text-sm font-semibold text-primary">Authenticity assured</h3>
              <p className="text-sm text-slate-600">
                Each piece is certified and backed by Angantic&apos;s quality guarantee.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TruckIcon className="h-6 w-6 text-accent" />
            <div>
              <h3 className="text-sm font-semibold text-primary">Fast global delivery</h3>
              <p className="text-sm text-slate-600">
                Carbon-neutral shipping with door-to-door tracking and signature confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
