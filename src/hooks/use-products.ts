import useSWR from "swr";

export interface UseProductsParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  sort?: string;
}

const buildKey = (params: UseProductsParams) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, String(value));
    }
  });
  return `/api/products?${query.toString()}`;
};

export const useProducts = (params: UseProductsParams) => {
  const key = buildKey(params);
  const { data, error, isLoading, mutate } = useSWR(key);
  return {
    products: data?.products ?? [],
    pagination: data?.pagination,
    isLoading,
    isError: Boolean(error),
    mutate,
  };
};

export default useProducts;
