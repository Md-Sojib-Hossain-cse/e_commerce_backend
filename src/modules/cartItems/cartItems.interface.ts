export type TGetCartItemsQuery = {
  page: number;
  limit: number;
  variantId?: string;
};

export type TCartItemsPage = {
  page: number;
  limit: number;
  total: number;
};