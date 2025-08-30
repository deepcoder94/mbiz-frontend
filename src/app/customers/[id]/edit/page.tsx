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

interface Customer {
  id: number;
  customer_name: string;
  address: string;
  state: string;
  gstin_number: string;
  pan_number: string;
  phone: string;
  state_code: string;
  city: string;
  created_at: string;
}

export default function EditCustomerPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false); // ← for form submit state
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [form, setForm] = useState({
    customer_name: "",
    address: "",
    state: "",
    gstin_number: "",
    pan_number: "",
    phone: "",
    state_code: "",
    city: "",
  });

  useEffect(() => {
    async function fetchCustomer() {
      try {
        const response = await axios.get(
          `http://localhost/mbizi/api/customers/${id}`,
        );
        const customer: Customer = response.data.data;

        setForm({
          customer_name: customer.customer_name || "",
          address: customer.address || "",
          state: customer.state || "",
          gstin_number: customer.gstin_number || "",
          pan_number: customer.pan_number || "",
          phone: customer.phone || "",
          state_code: customer.state_code || "",
          city: customer.city || "",
        });
      } catch (err) {
        console.error("Error fetching customer:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCustomer();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setSubmitting(true); // Start loading

    try {
      await axios.put(`http://localhost/mbizi/api/customers/${id}`, form);
      toast.success("Customer updated!");

      router.push("/customers");
    } catch (err) {
      console.error("Error updating customer:", err);
      toast.error("Failed to update.");
    } finally {
      setSubmitting(false); // Stop loading
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost/mbizi/api/customers/${id}`);
      toast.success("Customer deleted successfully");
      setIsDialogOpen(false);
      router.push("/customers");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete customer");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <>
      <Breadcrumb pageName={`Edit Customer #${id}`} />

      <div className="space-y-10">
        <ShowcaseSection title="Customer Details">
          <form
            className="w-full"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
              <Input
                label="Customer Name"
                name="customer_name"
                value={form.customer_name}
                onChange={handleChange}
                placeholder="Enter customer name"
                className="w-full"
              />
              <Input
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter address"
                className="w-full"
              />
              <Input
                label="State"
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                className="w-full"
              />
              <Input
                label="GSTIN Number"
                name="gstin_number"
                value={form.gstin_number}
                onChange={handleChange}
                placeholder="Enter GSTIN number"
                className="w-full"
              />
              <Input
                label="PAN Number"
                name="pan_number"
                value={form.pan_number}
                onChange={handleChange}
                placeholder="Enter PAN number"
                className="w-full"
              />
              <Input
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full"
              />
              <Input
                label="State Code"
                name="state_code"
                value={form.state_code}
                onChange={handleChange}
                placeholder="Enter state code"
                className="w-full"
              />
              <Input
                label="City"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city"
                className="w-full"
              />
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
                onClick={() => router.push("/customers")}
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
                title="Delete Customer"
                message="Are you sure you want to permanently delete this customer?"
              />
            </div>
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
