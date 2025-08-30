// src/app/customers/page.tsx (server component, no "use client")

import CustomersTablePage from "./CustomersTablePage";

export const metadata = {
  title: "Customer List",
};

export default function Page() {
  return <CustomersTablePage />;
}
