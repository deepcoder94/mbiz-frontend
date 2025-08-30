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

const ReactSelect = dynamic(
  () => import("@/components/ui-elements/ReactSelect"),
  {
    ssr: false,
  },
);

// Product option type for Select
type ProductOption = {
  value: number;
  label: string;
};

export default function AddBrandPage() {
  const router = useRouter();

  const [submitting, setSubmitting] = useState(false);
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);
  const [form, setForm] = useState({
    name: "",
    products: [] as ProductOption[],
  });

  // ✅ Fetch product options
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await axios.get("http://localhost/mbizi/api/products");
        const options = response.data.data.map((product: any) => ({
          value: product.id,
          label: product.product_description,
        }));
        setProductOptions(options);
      } catch (error) {
        console.error("Failed to load products", error);
      }
    }

    fetchProducts();
  }, []);

  // ✅ Input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Select handler with proper typing
  const handleProductChange = (selected: MultiValue<ProductOption>) => {
    setForm({ ...form, products: [...selected] });
  };

  // ✅ Submit form
  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.post("http://localhost/mbizi/api/brands", {
        name: form.name,
        product_ids: form.products.map((p) => p.value),
      });

      toast.success("Brand added successfully!");
      router.push("/brands");
    } catch (error) {
      console.error("Failed to create brand", error);
      toast.error("Failed to create brand");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb pageName="Add Brand" />

      <div className="space-y-10">
        <ShowcaseSection title="Brand Details">
          <form
            className="w-full"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
              <Input
                label="Brand Name"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                placeholder="Enter brand name"
                className="w-full"
              />

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Products
                </label>
                <ReactSelect
                  isMulti
                  options={productOptions}
                  value={form.products}
                  onChange={(selected: MultiValue<ProductOption>) =>
                    setForm({
                      ...form,
                      products: selected ? [...selected] : [],
                    })
                  }
                  placeholder="Select products..."
                  className="text-black"
                  classNamePrefix="react-select"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-5">
              <Button
                label="Add Brand"
                variant="green"
                onClick={handleSubmit}
                loading={submitting}
                disabled={submitting}
              />
              <Button
                label="Cancel"
                variant="outlineDark"
                onClick={() => router.push("/brands")}
                disabled={submitting}
              />
            </div>
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
