import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Product from "@/lib/models/Product";
import buildProductQuery from "@/utils/build-product-query";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.get(async (req, res) => {
  const { search, category, minPrice, maxPrice, rating, sort, featured, limit } = req.query;

  await dbConnect();

  const query = buildProductQuery({
    search: search as string,
    category: category as string,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    rating: rating ? Number(rating) : undefined,
    featured: featured === "true" ? true : featured === "false" ? false : undefined,
  });

  const sortKey = (() => {
    switch (sort) {
      case "price-asc":
        return { price: 1 };
      case "price-desc":
        return { price: -1 };
      case "rating":
        return { rating: -1 };
      case "newest":
      default:
        return { createdAt: -1 };
    }
  })();

  const limitValue = limit ? Number(limit) : 24;

  const products = await Product.find(query)
    .populate("category")
    .sort(sortKey)
    .limit(limitValue)
    .lean();

  res.status(200).json({ products, pagination: { total: products.length } });
});

export default withErrorHandler(handler);
