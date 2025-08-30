export type Discount = {
  id: string;
  type: "percentage" | "amount";
  value: number;
};

export type ProductEntry = {
  product_id: number;  // no empty string, just 0 means none selected
  product_description: string;
  quantity: number;
  mrp: number;
  profit: number;
  gst_percentage: number;
  hsn_code: string;
  discounts: Discount[];
  cost_price: number;
  brand_id: number;
};


export interface Profit {
  id: string;
  value: number;
}

export type InvoiceFormData = {
  customer_id: number | "";
  invoice_number: string;
  invoice_date: string;
  products: ProductEntry[];
  total_discounts: Discount[];
  total_round_off: number;
  profits: Profit[];
};
