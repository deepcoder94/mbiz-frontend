'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

import Breadcrumb from '@/components/Breadcrumbs/Breadcrumb';
import { ShowcaseSection } from '@/components/Layouts/showcase-section';
import { Button } from '@/components/ui-elements/button';
import { Input } from '@/components/ui-elements/input';
import toast from 'react-hot-toast';

export default function AddCustomerPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    customer_name: '',
    address: '',
    state: '',
    gstin_number: '',
    pan_number: '',
    phone: '',
    state_code: '',
    city: '',
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Basic empty validation example
    if (!form.customer_name.trim()) {
      toast.error('Customer name is required');
      setSubmitting(false);
      return;
    }

    try {
      await axios.post('http://localhost/mbizi/api/customers', form);
      toast.success('Customer added successfully!');
      router.push('/customers'); // Redirect back to list
    } catch (error) {
      console.error('Error adding customer:', error);
      toast.error('Failed to add customer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb pageName="Add Customer" />

      <div className="space-y-10">
        <ShowcaseSection title="New Customer Details">
          <form className="w-full" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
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
                label={submitting ? "Saving..." : "Add Customer"}
                variant="green"
                type="submit"
                disabled={submitting}
              />
              <Button
                label="Cancel"
                variant="outlineDark"
                onClick={() => router.push('/customers')}
                disabled={submitting}
              />
            </div>
          </form>
        </ShowcaseSection>
      </div>
    </>
  );
}
