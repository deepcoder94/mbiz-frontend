"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { InvoiceFormData, ProductEntry, Discount } from "@/types/invoice";
import dynamic from "next/dynamic";
import axios from "axios";
import { Input } from "@/components/ui-elements/input";
import { Button } from "@/components/ui-elements/button";
import DiscountEditorVertical from "./DiscountEditorVertical";

const ReactSelect = dynamic(() => import("@/components/ui-elements/ReactSelect"), {
  ssr: false,
});

type ProductOption = {
  label: string;
  value: number;
  data: {
    mrp: number;
    gst_percentage: number;
    hsn_code: string;
    available_stock: number;
  };
};

type BrandOption = {
  label: string;
  value: number;
};

type Props = {
  form: InvoiceFormData;
  setForm: Dispatch<SetStateAction<InvoiceFormData>>;
};

export default function Step2_ProductsDiscounts({ form, setForm }: Props) {
  const [brandOptions, setBrandOptions] = useState<BrandOption[]>([]);
  const [productOptions, setProductOptions] = useState<Record<number, ProductOption[]>>({});
  const [loadingBrands, setLoadingBrands] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState<Record<number, boolean>>({});

  // Load all brands once on mount
  useEffect(() => {
    setLoadingBrands(true);
    axios
      .get("http://localhost/mbizi/api/inventory/brands")
      .then((res) => {
        const options = res.data.data.map((b: any) => ({
          label: b.brand_name,
          value: Number(b.brand_id), // Ensure this is a number
        }));
        console.log('Brand options loaded:', options);
        setBrandOptions(options);
      })
      .catch((err) => console.error("Failed to fetch brands", err))
      .finally(() => setLoadingBrands(false));
  }, []);

  // Add a new product with explicit type assertion
  const addProduct = () => {
    setForm((prev) => ({
      ...prev,
      products: [
        ...prev.products,
        {
          product_id: 0,
          product_description: "",
          quantity: 1,
          mrp: 0,
          profit: 0,
          gst_percentage: 0,
          discounts: [],
          hsn_code: "",
          cost_price: 0,
          brand_id: 0, // Ensure this is 0 (number), not empty string
        } as ProductEntry,
      ],
    }));
  };

  // Remove product at index
  const removeProduct = (index: number) => {
    const updated = [...form.products];
    updated.splice(index, 1);
    setForm({ ...form, products: updated });
  };

  // Update a field for a product at index
  const updateProductField = (index: number, key: keyof ProductEntry, value: any) => {
    const updated = [...form.products];
    
    // Ensure numeric fields are properly converted
    if (key === 'brand_id' || key === 'product_id' || key === 'quantity' || 
        key === 'mrp' || key === 'profit' || key === 'gst_percentage' || key === 'cost_price') {
      value = Number(value);
    }
    
    updated[index] = { ...updated[index], [key]: value };
    setForm({ ...form, products: updated });
  };

  // Update discounts array for product at index
  const updateDiscounts = (index: number, discounts: Discount[]) => {
    const updated = [...form.products];
    updated[index].discounts = discounts;
    setForm({ ...form, products: updated });
  };

  // Handle brand select change, fetch products for that brand
  const handleBrandChange = async (index: number, brandId: number) => {
    try {
      console.log('Changing brand for index:', index, 'to brandId:', brandId);
      
      // Ensure brandId is a number
      const numericBrandId = Number(brandId);
      
      setLoadingProducts((prev) => ({ ...prev, [index]: true }));

      // Update form state immediately using functional update to avoid stale closure
      setForm((prevForm) => {
        const updated = [...prevForm.products];
        updated[index] = {
          ...updated[index],
          brand_id: numericBrandId,
          product_id: 0,
          product_description: "",
          mrp: 0,
          gst_percentage: 0,
          hsn_code: "",
          quantity: 1,
          cost_price: 0,
        };
        return { ...prevForm, products: updated };
      });

      const res = await axios.get(
        `http://localhost/mbizi/api/inventory/brands/${numericBrandId}/products`
      );

      const options: ProductOption[] = res.data.data.map((p: any) => ({
        label: p.product_description,
        value: Number(p.product_id),
        data: {
          mrp: Number(p.rate),
          gst_percentage: Number(p.gst_percentage),
          hsn_code: String(p.hsn_code),
          available_stock: Number(p.available_stock),
        },
      }));

      console.log('Products loaded for brand:', numericBrandId, options);

      setProductOptions((prev) => ({
        ...prev,
        [index]: options,
      }));

    } catch (err) {
      console.error("Failed to fetch products for brand", err);
    } finally {
      setLoadingProducts((prev) => ({ ...prev, [index]: false }));
    }
  };

  // Handle product select change
  const handleProductSelect = (index: number, selected: ProductOption | null) => {
    console.log('Product selected:', selected);
    
    if (selected) {
      const maxStock = selected.data.available_stock;
      
      setForm((prevForm) => {
        const updated = [...prevForm.products];
        updated[index] = {
          ...updated[index],
          product_id: selected.value,
          product_description: selected.label,
          mrp: selected.data.mrp,
          gst_percentage: selected.data.gst_percentage,
          hsn_code: selected.data.hsn_code,
          quantity: maxStock > 0 ? 1 : 0,
        };
        return { ...prevForm, products: updated };
      });
    } else {
      console.log('Clearing product selection');
      
      setForm((prevForm) => {
        const updated = [...prevForm.products];
        updated[index] = {
          ...updated[index],
          product_id: 0,
          product_description: "",
          mrp: 0,
          gst_percentage: 0,
          hsn_code: "",
          quantity: 1,
        };
        return { ...prevForm, products: updated };
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Cast products as ProductEntry[] to help TS */}
      {(form.products as ProductEntry[]).map((prod, index) => {
        // Debug logging
        console.log(`Product ${index} brand_id:`, prod.brand_id, 'type:', typeof prod.brand_id);
        
        const brandValue = brandOptions.find((b) => b.value === Number(prod.brand_id)) || null;
        console.log(`Product ${index} found brand:`, brandValue);
        
        const productList = productOptions[index] || [];
        const selectedProduct = productList.find((p) => p.value === prod.product_id) || null;
        const maxQuantity = selectedProduct?.data.available_stock ?? Infinity;
        
        // Debug product selection
        console.log(`Product ${index} product_id:`, prod.product_id, 'found product:', selectedProduct);

        return (
          <div
            key={index}
            className="border rounded p-4 bg-gray-50 dark:bg-gray-800 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h4 className="font-semibold">Product #{index + 1}</h4>
              <button
                type="button"
                onClick={() => removeProduct(index)}
                className="text-red-600 text-lg hover:bg-red-100 rounded px-2 py-1"
                disabled={loadingProducts[index]}
                title={loadingProducts[index] ? "Wait until loading finishes" : "Remove product"}
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Brand Select */}
              <div>
                <label className="block mb-1 font-medium">Brand</label>
                {loadingBrands ? (
                  <p className="text-gray-500">Loading brands...</p>
                ) : (
                  <ReactSelect
                    options={brandOptions}
                    value={brandValue}
                    onChange={(sel) => {
                      if (sel) {
                        console.log('Selected brand:', sel);
                        handleBrandChange(index, Number(sel.value));
                      } else {
                        console.log('Clearing brand selection');
                        // Reset product info when brand cleared using functional update
                        setForm((prevForm) => {
                          const updated = [...prevForm.products];
                          updated[index] = {
                            ...updated[index],
                            brand_id: 0,
                            product_description: "",
                            product_id: 0,
                            mrp: 0,
                            gst_percentage: 0,
                            hsn_code: "",
                            quantity: 1,
                            cost_price: 0,
                          };
                          return { ...prevForm, products: updated };
                        });
                        setProductOptions((prev) => ({ ...prev, [index]: [] }));
                      }
                    }}
                    placeholder="Select brand"
                    isClearable
                    isDisabled={loadingBrands || loadingProducts[index]}
                  />
                )}
              </div>

              {/* Product Select */}
              <div>
                <label className="block mb-1 font-medium">Product</label>
                {loadingProducts[index] ? (
                  <p className="text-gray-500">Loading products...</p>
                ) : (
                  <ReactSelect
                    options={productList}
                    value={selectedProduct}
                    onChange={(sel) => handleProductSelect(index, sel)}
                    placeholder={prod.brand_id ? "Select product" : "Select brand first"}
                    isDisabled={!prod.brand_id || loadingProducts[index]}
                    isClearable
                  />
                )}
              </div>

              {/* Quantity */}
              <div>
                <Input
                  label="Quantity"
                  type="number"
                  name="quantity"
                  min={1}
                  max={maxQuantity}
                  value={prod.quantity}
                  onChange={(e) => {
                    let val = Number(e.target.value);
                    if (val > maxQuantity) val = maxQuantity;
                    if (val < 1) val = 1;
                    updateProductField(index, "quantity", val);
                  }}
                />
                {selectedProduct && prod.quantity > maxQuantity && (
                  <p className="text-red-600 text-sm mt-1">
                    Max available stock is {maxQuantity}
                  </p>
                )}
              </div>

              <Input
                label="MRP"
                type="number"
                name="mrp"
                min={0}
                step="0.01"
                value={prod.mrp}
                onChange={(e) => updateProductField(index, "mrp", Number(e.target.value))}
              />

              <Input
                label="Profit"
                type="number"
                name="profit"
                min={0}
                step="0.01"
                value={prod.profit}
                onChange={(e) => updateProductField(index, "profit", Number(e.target.value))}
              />

              <Input
                label="GST %"
                type="number"
                name="gst_percentage"
                min={0}
                max={100}
                step="0.01"
                value={prod.gst_percentage}
                onChange={(e) =>
                  updateProductField(index, "gst_percentage", Number(e.target.value))
                }
              />

              <Input
                label="HSN Code"
                type="text"
                name="hsn_code"
                value={prod.hsn_code}
                onChange={(e) => updateProductField(index, "hsn_code", e.target.value)}
                readOnly
              />

              <Input
                label="Cost Price"
                type="number"
                name="cost_price"
                min={0}
                step="0.01"
                value={prod.cost_price}
                onChange={(e) => updateProductField(index, "cost_price", Number(e.target.value))}
              />
            </div>

            {/* Discounts */}
            <div>
              <label className="block font-medium mb-1">Discounts</label>
              <DiscountEditorVertical
                discounts={prod.discounts}
                onChange={(discounts) => updateDiscounts(index, discounts)}
              />
            </div>
          </div>
        );
      })}

      <Button 
        label="+ Add Product" 
        variant="green" 
        onClick={addProduct} 
        disabled={loadingBrands} 
      />
    </div>
  );
}