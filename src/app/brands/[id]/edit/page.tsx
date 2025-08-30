"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";
import { Button } from "@/components/ui-elements/button";
import { Input } from "@/components/ui-elements/input";
import toast from "react-hot-toast";
import ConfirmDialog from "@/components/ui-elements/ConfirmDialog";
import Select from "react-select";
import { MultiValue, ActionMeta } from 'react-select';

// Product type
interface Product {
  id: number;
  product_description: string;
}

// Brand type (adjusted to match your API)
interface Brand {
  id: number;
  name: string;
  product_ids: number[]; // Now using only product IDs
  created_at: string;
}
type ProductOption = {
  value: number;
  label: string;
};


export default function EditBrandPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);

const [form, setForm] = useState({
  name: '',
  products: [] as ProductOption[],
});


useEffect(() => {
  async function fetchData() {
    try {
      const [brandRes, productsRes] = await Promise.all([
        axios.get(`http://localhost/mbizi/api/brands/${id}`),
        axios.get(`http://localhost/mbizi/api/products`),
      ]);

      const brand: Brand = brandRes.data.data;
      const products = productsRes.data.data;

    const options: ProductOption[] = products.map((product: any): ProductOption => ({
    value: product.id,
    label: product.product_description,
    }));

      setProductOptions(options);

      // Pre-select based on product_ids
    const selectedProducts: ProductOption[] = options.filter((option: ProductOption) =>
    brand.product_ids.includes(option.value)
    );

      setForm({
        name: brand.name || '',
        products: selectedProducts,
      });
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  }

  fetchData();
}, [id]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleProductChange = (
  selected: MultiValue<ProductOption>,
  _actionMeta: ActionMeta<ProductOption>
) => {
  // Convert readonly MultiValue to mutable array
  setForm({ ...form, products: [...selected] });
};


  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.put(`http://localhost/mbizi/api/brands/${id}`, {
        name: form.name,
        product_ids: form.products.map((p) => p.value),
      });

      toast.success("Brand updated!");
      router.push("/brands");
    } catch (err) {
      console.error("Error updating brand:", err);
      toast.error("Failed to update brand.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost/mbizi/api/brands/${id}`);
      toast.success("Brand deleted successfully");
      setIsDialogOpen(false);
      router.push("/brands");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete brand.");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <>
      <Breadcrumb pageName={`Edit Brand #${id}`} />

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
                <Select
                  isMulti
                  options={productOptions}
                  value={form.products}
                  onChange={handleProductChange}
                  placeholder="Select products..."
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
                onClick={() => router.push("/brands")}
                disabled={submitting}
              />
              <Button
                label="Delete"
                variant="danger"
                onClick={() => setIsDialogOpen(true)}
              />
            </div>

            <ConfirmDialog
              isOpen={isDialogOpen}
              onClose={() => setIsDialogOpen(false)}
              onConfirm={handleDelete}
              title="Delete Brand"
              message="Are you sure you want to permanently delete this brand?"
            />
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
