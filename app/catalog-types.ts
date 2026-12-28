export type CardRecord = {
  id: string;
  name: string;
  alternateName: string;
  description: string;
  cloverId: string;
  price: number | null;
  productCode: string;
  skuNumber: string | null;
  quantity: number | null;
  category: string;
  finish: "Normal" | "Foil" | "Other";
  artwork: string;
  symbol: string;
};
