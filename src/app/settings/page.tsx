"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { ShowcaseSection } from "@/components/Layouts/showcase-section";
import { Input } from "@/components/ui-elements/input";
import { Button } from "@/components/ui-elements/button";
import toast from "react-hot-toast";

type SettingsForm = {
  dist_name: string;
  address: string;
  city: string;
  state: string;
  state_code: string;
  phone: string;
  gstin_number: string;
  pan_number: string;
  profit_calc: string;
};

export default function SettingsPage() {
  const [form, setForm] = useState<SettingsForm>({
    dist_name: "",
    address: "",
    city: "",
    state: "",
    state_code: "",
    phone: "",
    gstin_number: "",
    pan_number: "",
    profit_calc: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const response = await axios.get("http://localhost/mbizi/api/settings");
        const settings = response.data.data.data;

        setForm({
          dist_name: settings.dist_name || "",
          address: settings.address || "",
          city: settings.city || "",
          state: settings.state || "",
          state_code: settings.state_code || "",
          phone: settings.phone || "",
          gstin_number: settings.gstin_number || "",
          pan_number: settings.pan_number || "",
          profit_calc: settings.profit_calc?.toString() || "",
        });
      } catch (error) {
        toast.error("Failed to fetch settings.");
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.put("http://localhost/mbizi/api/settings", {
        ...form,
        profit_calc: parseFloat(form.profit_calc),
      });

      toast.success("Settings updated successfully!");
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error("Failed to update settings.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <>
      <Breadcrumb pageName="Settings" />
      <div className="space-y-10">
        <ShowcaseSection title="Distributor Settings">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Input label="Distributor Name" name="dist_name" value={form.dist_name} onChange={handleChange} />
              <Input label="Address" name="address" value={form.address} onChange={handleChange} />
              <Input label="City" name="city" value={form.city} onChange={handleChange} />
              <Input label="State" name="state" value={form.state} onChange={handleChange} />
              <Input label="State Code" name="state_code" value={form.state_code} onChange={handleChange} />
              <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
              <Input label="GSTIN Number" name="gstin_number" value={form.gstin_number} onChange={handleChange} />
              <Input label="PAN Number" name="pan_number" value={form.pan_number} onChange={handleChange} />
              <Input
                label="Profit Calculation (e.g., 1.16)"
                name="profit_calc"
                type="number"
                step="0.01"
                value={form.profit_calc}
                onChange={handleChange}
              />
            </div>

            <div className="flex gap-4 pt-5">
              <Button
                label="Save Settings"
                variant="green"
                onClick={handleSubmit}
                loading={submitting}
                disabled={submitting}
              />
            </div>
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
