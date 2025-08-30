"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";
import { Button } from "@/components/ui-elements/button";
import { Input } from "@/components/ui-elements/input";
import ConfirmDialog from "@/components/ui-elements/ConfirmDialog";
import toast from "react-hot-toast";
import dynamic from "next/dynamic";
import { MultiValue } from "react-select";

const ReactSelect = dynamic(() => import("@/components/ui-elements/ReactSelect"), {
  ssr: false,
});

type BrandOption = {
  value: number;
  label: string;
};

interface Product {
  id: number;
  product_description: string;
  hsn_code: string;
  rate: number;
  gst_percentage: number;
  created_at: string;
  brand_ids?: number[];
}

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [brandOptions, setBrandOptions] = useState<BrandOption[]>([]);
  const [form, setForm] = useState({
    product_description: "",
    hsn_code: "",
    rate: "",
    gst_percentage: "",
    brands: [] as BrandOption[],
  });

  // Fetch brand options for dropdown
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
        console.error("Failed to fetch brands:", error);
      }
    }

    fetchBrands();
  }, []);

  // Fetch product data
  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await axios.get(`http://localhost/mbizi/api/products/${id}`);
        const product: Product = response.data.data;

        // Map brand_ids to BrandOption
        const selectedBrands = (product.brand_ids || []).map((brandId: number) => {
          const matched = brandOptions.find((opt) => opt.value === brandId);
          return matched || { value: brandId, label: `Brand #${brandId}` };
        });

        setForm({
          product_description: product.product_description || "",
          hsn_code: product.hsn_code || "",
          rate: product.rate?.toString() || "",
          gst_percentage: product.gst_percentage?.toString() || "",
          brands: selectedBrands,
        });
      } catch (err) {
        console.error("Error fetching product:", err);
        toast.error("Failed to fetch product");
      } finally {
        setLoading(false);
      }
    }

    if (id && brandOptions.length > 0) {
      fetchProduct();
    }
  }, [id, brandOptions]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBrandChange = (selected: MultiValue<BrandOption>) => {
    setForm({ ...form, brands: selected as BrandOption[] });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.put(`http://localhost/mbizi/api/products/${id}`, {
        product_description: form.product_description,
        hsn_code: form.hsn_code,
        rate: parseFloat(form.rate),
        gst_percentage: parseInt(form.gst_percentage, 10),
        brand_ids: form.brands.map((b) => b.value),
      });

      toast.success("Product updated!");
      router.push("/products");
    } catch (err) {
      console.error("Error updating product:", err);
      toast.error("Failed to update product.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost/mbizi/api/products/${id}`);
      toast.success("Product deleted successfully");
      setIsDialogOpen(false);
      router.push("/products");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <>
      <Breadcrumb pageName={`Edit Product #${id}`} />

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
                onChange={handleChange}
                placeholder="Enter product description"
                className="w-full"
              />
              <Input
                label="HSN Code"
                name="hsn_code"
                value={form.hsn_code}
                onChange={handleChange}
                placeholder="Enter HSN code"
                className="w-full"
              />
              <Input
                label="Rate"
                name="rate"
                type="number"
                step="0.01"
                min="0"
                value={form.rate}
                onChange={handleChange}
                placeholder="Enter rate"
                className="w-full"
              />
              <Input
                label="GST Percentage"
                name="gst_percentage"
                type="number"
                min="0"
                max="100"
                value={form.gst_percentage}
                onChange={handleChange}
                placeholder="Enter GST percentage"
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
                label="Save Changes"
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

              <Button
                label="Delete"
                variant="danger"
                onClick={() => setIsDialogOpen(true)}
              />

              <ConfirmDialog
                isOpen={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Product"
                message="Are you sure you want to permanently delete this product?"
              />
            </div>
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
