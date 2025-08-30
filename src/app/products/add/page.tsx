"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";
import { Button } from "@/components/ui-elements/button";
import { Input } from "@/components/ui-elements/input";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";
import { MultiValue } from "react-select";

// Dynamically import react-select
const ReactSelect = dynamic(() => import("@/components/ui-elements/ReactSelect"), {
  ssr: false,
});

type BrandOption = {
  value: number;
  label: string;
};

export default function AddProductPage() {
  const router = useRouter();

  const [submitting, setSubmitting] = useState(false);
  const [brandOptions, setBrandOptions] = useState<BrandOption[]>([]);

  const [form, setForm] = useState({
    product_description: "",
    hsn_code: "",
    rate: "",
    gst_percentage: "",
    brands: [] as BrandOption[],
  });

  // Fetch available brands
  useEffect(() => {
    async function fetchBrands() {
      try {
        const response = await axios.get("http://localhost/mbizi/api/brands");
        const options = response.data.data.map((brand: any) => ({
          value: brand.id,
          label: brand.name,
        }));
        setBrandOptions(options);
      } catch (error) {
        console.error("Failed to load brands", error);
      }
    }

    fetchBrands();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBrandChange = (selected: MultiValue<BrandOption>) => {
    setForm({ ...form, brands: [...selected] });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.post("http://localhost/mbizi/api/products", {
        product_description: form.product_description,
        hsn_code: form.hsn_code,
        rate: parseFloat(form.rate),
        gst_percentage: parseInt(form.gst_percentage, 10),
        brand_ids: form.brands.map((b) => b.value),
      });

      toast.success("Product added successfully!");
      router.push("/products");
    } catch (error) {
      console.error("Failed to create product", error);
      toast.error("Failed to create product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb pageName="Add Product" />

      <div className="space-y-10">
        <ShowcaseSection title="Product Details">
          <form
            className="w-full"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
              <Input
                label="Product Description"
                name="product_description"
                value={form.product_description}
                onChange={handleInputChange}
                placeholder="Enter product description"
                className="w-full"
              />
              <Input
                label="HSN Code"
                name="hsn_code"
                value={form.hsn_code}
                onChange={handleInputChange}
                placeholder="Enter HSN code"
                className="w-full"
              />
              <Input
                label="Rate"
                name="rate"
                type="number"
                step="0.01"
                value={form.rate}
                onChange={handleInputChange}
                placeholder="Enter rate"
                className="w-full"
              />
              <Input
                label="GST Percentage"
                name="gst_percentage"
                type="number"
                step="1"
                value={form.gst_percentage}
                onChange={handleInputChange}
                placeholder="Enter GST %"
                className="w-full"
              />
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Brands
                </label>
                <ReactSelect
                  isMulti
                  options={brandOptions}
                  value={form.brands}
                  onChange={handleBrandChange}
                  placeholder="Select brands..."
                  className="text-black"
                  classNamePrefix="react-select"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-5">
              <Button
                label="Add Product"
                variant="green"
                onClick={handleSubmit}
                loading={submitting}
                disabled={submitting}
              />
              <Button
                label="Cancel"
                variant="outlineDark"
                onClick={() => router.push("/products")}
                disabled={submitting}
              />
            </div>
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
