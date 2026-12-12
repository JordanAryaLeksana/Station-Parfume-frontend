export type SalesFigures = {
  orders: number;
  gross: number;
  refunds: number;
  net: number;
};

export type SalesDay = SalesFigures & {
  date: string;
};

export type SalesStats = {
  from: string;
  to: string;
  days: SalesDay[];
  total: SalesFigures;
};
