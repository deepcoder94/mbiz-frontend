import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getTopProducts,getTopCustomers } from "../fetch";

export async function topCustomers() {
  const data = await getTopCustomers();

  return (
    <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card">
      <div className="px-6 py-4 sm:px-7 sm:py-5 xl:px-8.5">
        <h2 className="text-2xl font-bold text-dark dark:text-white">
          Customer List
        </h2>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="border-t text-base [&>th]:h-auto [&>th]:py-3 sm:[&>th]:py-4.5">
            <TableHead className="min-w-[120px] pl-5 sm:pl-6 xl:pl-7.5">
              ID
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>GSTIN Number</TableHead>

            <TableHead>Phone</TableHead>
            <TableHead>Created Date</TableHead>
            <TableHead className="pr-5 text-right sm:pr-6 xl:pr-7.5">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((customer) => (
            <TableRow
              className="text-base font-medium text-dark dark:text-white"
              key={customer.id + customer.name}
            >
              <TableCell>{customer.id}</TableCell>

              <TableCell>{customer.name}</TableCell>

              <TableCell>${customer.gstin_number}</TableCell>

              <TableCell>{customer.phone}</TableCell>
              <TableCell>{customer.created_date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
