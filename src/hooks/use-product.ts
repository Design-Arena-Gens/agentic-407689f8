import useSWR from "swr";

export const useProduct = (slug: string) => {
  const { data, error, isLoading, mutate } = useSWR(slug ? `/api/products/${slug}` : null);
  return {
    product: data?.product,
    isLoading,
    isError: Boolean(error),
    mutate,
  };
};

export default useProduct;
