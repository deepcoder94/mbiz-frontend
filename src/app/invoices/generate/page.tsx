"use client";

import { useState } from "react";
import { InvoiceFormData } from "@/types/invoice";
import Step1_CustomerInvoice from "@/components/InvoiceSteps/Step1_CustomerInvoice";
import Step2_ProductsDiscounts from "@/components/InvoiceSteps/Step2_ProductsDiscounts";
import Step3_TotalsReview from "@/components/InvoiceSteps/Step3_TotalsReview";
import { Button } from "@/components/ui-elements/button";
import toast from "react-hot-toast";
import axios from "axios";

const defaultForm: InvoiceFormData = {
  customer_id: "",
  invoice_number: "",
  invoice_date: "",
  products: [],
  total_discounts: [],
  total_round_off: 0,
  profits:[]
};

export default function CreateInvoice() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<InvoiceFormData>(defaultForm);

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost/mbizi/api/invoices", form);
      toast.success("Invoice created!");
    } catch (err) {
      console.error(err);
      toast.error("Invoice creation failed");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold">Create Invoice - Step {step}/3</h1>

      {step === 1 && <Step1_CustomerInvoice form={form} setForm={setForm} />}
      {step === 2 && <Step2_ProductsDiscounts form={form} setForm={setForm} />}
      {step === 3 && <Step3_TotalsReview form={form} setForm={setForm} />}

      <div className="flex gap-4 pt-4">
        {step > 1 && <Button label="Back" onClick={prevStep} />}
        {step < 3 ? (
          <Button label="Next" onClick={nextStep} />
        ) : (
          <Button label="Submit Invoice" onClick={handleSubmit} variant="green" />
        )}
      </div>
    </div>
  );
}
