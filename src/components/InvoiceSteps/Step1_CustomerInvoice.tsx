'use client';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { InvoiceFormData } from '@/types/invoice';
import { Input } from '@/components/ui-elements/input';
import dynamic from 'next/dynamic';
import axios from 'axios';
import DatePicker from '@/components/ui-elements/DatePicker';

const ReactSelect = dynamic(() => import('@/components/ui-elements/ReactSelect'), {
  ssr: false,
});

type CustomerOption = {
  label: string;
  value: number;
};

type Props = {
  form: InvoiceFormData;
  setForm: Dispatch<SetStateAction<InvoiceFormData>>;
};

export default function Step1_CustomerInvoice({ form, setForm }: Props) {
  const [customerOptions, setCustomerOptions] = useState<CustomerOption[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch customer options
  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost/mbizi/api/customers').then((res) => {
      const options = res.data.data.map((cust: any) => ({
        label: cust.customer_name,
        value: cust.id,
      }));
      setCustomerOptions(options);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!form.invoice_date || form.invoice_date.trim() === '') {
      const today = new Date().toISOString().split('T')[0]; // yyyy-mm-dd
      setForm((prev) => ({ ...prev, invoice_date: today }));
    }
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
        Customer & Invoice Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Select */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            Select Customer
            {loading && <span className="spinner" />}
          </label>

          {loading ? (
            <ReactSelect
              options={[]}
              isDisabled={true}
              placeholder="Loading customers..."
              classNamePrefix="react-select"
            />
          ) : (
            <ReactSelect
              options={customerOptions}
              value={customerOptions.find((opt) => opt.value === form.customer_id) || null}
              onChange={(selected) => {
                if (selected) {
                  setForm({ ...form, customer_id: selected.value });
                }
              }}
              placeholder="Choose a customer..."
              classNamePrefix="react-select"
            />
          )}
        </div>

        {/* Invoice Number */}
        <Input
          label="Invoice Number"
          name="invoice_number"
          value={form.invoice_number}
          onChange={(e) => setForm({ ...form, invoice_number: e.target.value })}
          placeholder="Enter invoice number"
        />

        {/* Invoice Date */}
        <DatePicker
          label="Invoice Date"
          value={form.invoice_date}
          onChange={(date) => setForm({ ...form, invoice_date: date })}
        />
      </div>

      {/* Spinner CSS */}
      <style jsx>{`
        .spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-top-color: #3498db;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          vertical-align: middle;
          margin-left: 8px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
