"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TopProductsSkeleton } from "@/components/Tables/top-products/skeleton";
import Pagination from "@/components/ui-elements/Pagination";

type InventoryHistoryItem = {
  product_id: number;
  hsn_code: string;
  product_description: string;
  stock_out_in: number;
  action: string; // "added" | "removed"
  created_at: string;
};

type PaginationData = {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  count: number;
};

export default function InventoryHistoryPage() {
  const [history, setHistory] = useState<InventoryHistoryItem[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchInventoryHistory(
    page: number,
    perPage: number,
    filter: string
  ) {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        "http://localhost/mbizi/api/inventory/history",
        {
          params: {
            page,
            per_page: perPage,
            ...(filter
              ? {
                  "filter[product_description]": filter,
                  "filter[hsn_code]": filter,
                  "filter[product_id]": filter,
                }
              : {}),
          },
        }
      );

      const data: InventoryHistoryItem[] = response.data.data.map(
        (item: any) => ({
          product_id: item.product_id,
          hsn_code: item.hsn_code,
          product_description: item.product_description,
          stock_out_in: item.stock_out_in,
          action: item.action,
          created_at: item.created_at,
        })
      );

      const pagination: PaginationData = response.data.pagination;

      setHistory(data);
      setLastPage(pagination.last_page);
    } catch (e) {
      setError("Failed to load inventory history");
      setHistory([]);
      setLastPage(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInventoryHistory(page, perPage, searchTerm);
  }, [page, perPage, searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  return (
    <>
      <Breadcrumb pageName="Inventory History" />

      <div className="space-y-6">
        <input
          type="text"
          placeholder="Search by product description, HSN code, or product ID..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="border rounded px-3 py-2 w-full max-w-lg"
        />

        {loading ? (
          <TopProductsSkeleton />
        ) : error ? (
          <div className="text-red-500">{error}</div>
        ) : (
          <>
            <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
              <Table>
                <TableHeader>
                  <TableRow className="border-none bg-[#F7F9FC] dark:bg-dark-2 [&>th]:py-4 [&>th]:text-base [&>th]:text-dark [&>th]:dark:text-white">
                    <TableHead>Product ID</TableHead>
                    <TableHead>HSN Code</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Stock Change</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Created At</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {history.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-4">
                        No inventory history found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    history.map((item, idx) => (
                      <TableRow key={`${item.product_id}-${idx}`} className="border-[#eee] dark:border-dark-3">
                        <TableCell>{item.product_id}</TableCell>
                        <TableCell>{item.hsn_code}</TableCell>
                        <TableCell>{item.product_description}</TableCell>
                        <TableCell>{item.stock_out_in}</TableCell>
                        <TableCell
                          className={
                            item.action === "added"
                              ? "text-green-600 font-semibold"
                              : "text-red-600 font-semibold"
                          }
                        >
                          {item.action.charAt(0).toUpperCase() + item.action.slice(1)}
                        </TableCell>
                        <TableCell>{item.created_at}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            <Pagination
              currentPage={page}
              lastPage={lastPage}
              perPage={perPage}
              onPageChange={(newPage) => setPage(newPage)}
              onPerPageChange={(newPerPage) => {
                setPerPage(newPerPage);
                setPage(1);
              }}
            />
          </>
        )}
      </div>
    </>
  );
}
