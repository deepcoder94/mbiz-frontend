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

type InventoryItem = {
  id: number;
  product_id: number;
  hsn_code: string;
  product_description: string;
  available_stock: number;
  buying_price: number;
  created_at: string;
};

type PaginationData = {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  count: number;
};

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Separate search states
  const [searchId, setSearchId] = useState("");
  const [searchProductId, setSearchProductId] = useState("");
  const [searchHsnCode, setSearchHsnCode] = useState("");
  const [searchDescription, setSearchDescription] = useState("");
  const [searchAvailableStock, setSearchAvailableStock] = useState("");
  const [searchBuyingPrice, setSearchBuyingPrice] = useState("");

  async function fetchInventory() {
    setLoading(true);
    setError(null);

    try {
      const params: any = {
        page,
        per_page: perPage,
      };

      // Add filters only if they have values
      if (searchId) params["filter[id]"] = searchId;
      if (searchProductId) params["filter[product_id]"] = searchProductId;
      if (searchHsnCode) params["filter[hsn_code]"] = searchHsnCode;
      if (searchDescription) params["filter[product_description]"] = searchDescription;
      if (searchAvailableStock) params["filter[available_stock]"] = searchAvailableStock;
      if (searchBuyingPrice) params["filter[buying_price]"] = searchBuyingPrice;

      const response = await axios.get("http://localhost/mbizi/api/inventory", {
        params,
      });

      const data: InventoryItem[] = response.data.data.map((item: any) => ({
        id: item.id,
        product_id: item.product_id,
        hsn_code: item.hsn_code,
        product_description: item.product_description,
        available_stock: item.available_stock,
        buying_price: item.buying_price,
        created_at: item.created_at,
      }));

      const pagination: PaginationData = response.data.pagination;

      setInventory(data);
      setLastPage(pagination.last_page);
    } catch (e) {
      setError("Failed to load inventory");
      setInventory([]);
      setLastPage(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInventory();
  }, [page, perPage, searchId, searchProductId, searchHsnCode, searchDescription, searchAvailableStock, searchBuyingPrice]);

  // Reset to page 1 whenever any search input changes
  useEffect(() => {
    setPage(1);
  }, [searchId, searchProductId, searchHsnCode, searchDescription, searchAvailableStock, searchBuyingPrice]);

  return (
    <>
      <Breadcrumb pageName="Inventory List" />

      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl">
          <input
            type="text"
            placeholder="Search by ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Search by Product ID"
            value={searchProductId}
            onChange={(e) => setSearchProductId(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Search by HSN Code"
            value={searchHsnCode}
            onChange={(e) => setSearchHsnCode(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Search by Description"
            value={searchDescription}
            onChange={(e) => setSearchDescription(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Search by Available Stock"
            value={searchAvailableStock}
            onChange={(e) => setSearchAvailableStock(e.target.value)}
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Search by Buying Price"
            value={searchBuyingPrice}
            onChange={(e) => setSearchBuyingPrice(e.target.value)}
            className="border rounded px-3 py-2"
          />
        </div>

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
                    <TableHead>ID</TableHead>
                    <TableHead>Product ID</TableHead>
                    <TableHead>HSN Code</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Available Stock</TableHead>
                    <TableHead>Buying Price</TableHead>
                    <TableHead>Created At</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {inventory.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-4">
                        No inventory items found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    inventory.map((item) => (
                      <TableRow
                        key={item.id}
                        className="border-[#eee] dark:border-dark-3"
                      >
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.product_id}</TableCell>
                        <TableCell>{item.hsn_code}</TableCell>
                        <TableCell>{item.product_description}</TableCell>
                        <TableCell>{item.available_stock}</TableCell>
                        <TableCell>{item.buying_price.toFixed(2)}</TableCell>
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
