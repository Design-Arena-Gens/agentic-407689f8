import type { FilterQuery } from "mongoose";

import type { IProduct } from "@/lib/models/Product";

interface QueryParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  featured?: boolean;
}

const buildProductQuery = (params: QueryParams): FilterQuery<IProduct> => {
  const query: FilterQuery<IProduct> = {};

  if (params.search) {
    query.$text = { $search: params.search };
  }

  if (params.category) {
    query.category = params.category;
  }

  if (params.featured !== undefined) {
    query.featured = params.featured;
  }

  if (params.minPrice || params.maxPrice) {
    query.price = {};
    if (params.minPrice) {
      query.price.$gte = params.minPrice;
    }
    if (params.maxPrice) {
      query.price.$lte = params.maxPrice;
    }
  }

  if (params.rating) {
    query.rating = { $gte: params.rating };
  }

  return query;
};

export default buildProductQuery;
