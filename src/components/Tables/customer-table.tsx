import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CustomerActions } from "./CustomerActions";

type Customer = {
  id: number;
  name: string;
  gstin_number: string;
  phone: string;
  created_date: string;
};

type CustomerTableProps = {
  customers: Customer[];
};

export function CustomerTable({ customers }: { customers: Customer[] }) {
  return (
    <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
      <Table>
        <TableHeader>
          <TableRow className="border-none bg-[#F7F9FC] dark:bg-dark-2 [&>th]:py-4 [&>th]:text-base [&>th]:text-dark [&>th]:dark:text-white">
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>GSTIN Number</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Created</TableHead>

            <TableHead className="text-right xl:pr-7.5">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {customers.map((item, index) => (
            <TableRow key={index} className="border-[#eee] dark:border-dark-3">
              <TableCell className="min-w-[155px] xl:pl-7.5">
                <h5 className="text-dark dark:text-white">{item.id}</h5>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.name}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.gstin_number}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.phone}</p>
              </TableCell>

              <TableCell>
                <p className="text-dark dark:text-white">{item.created_date}</p>
              </TableCell>

              <TableCell className="xl:pr-7.5">
                <CustomerActions id={item.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
