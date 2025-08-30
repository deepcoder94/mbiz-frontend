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

type Product = {
  id: number;
  product_description: string;
  hsn_code: string;
  rate: number;
  gst_percentage: number;
  created_at: string;
};

type Pagination = {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  count: number;
};

export default function ProductsTablePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const perPage = 10;

  async function fetchProducts(page: number, perPage: number) {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost/mbizi/api/products", {
        params: { page, per_page: perPage },
      });

      const productsData: Product[] = response.data.data.map((item: any) => ({
        id: item.id,
        product_description: item.product_description || "-",
        hsn_code: item.hsn_code || "-",
        rate: item.rate || 0,
        gst_percentage: item.gst_percentage || 0,
        created_at: item.created_at || "-",
      }));

      const pagination: Pagination = response.data.pagination;

      setProducts(productsData);
      setLastPage(pagination.last_page);
    } catch (e) {
      setError("Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts(page, perPage);
  }, [page]);

  return (
    <>
      <Breadcrumb pageName="Product List" />

      <div className="space-y-6">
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
                    <TableHead>Description</TableHead>
                    <TableHead>HSN Code</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>GST %</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {products.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-4">
                        No products found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    products.map((product) => (
                      <TableRow
                        key={product.id}
                        className="border-[#eee] dark:border-dark-3"
                      >
                        <TableCell className="min-w-[80px] xl:pl-7.5">
                          {product.id}
                        </TableCell>
                        <TableCell>{product.product_description}</TableCell>
                        <TableCell>{product.hsn_code}</TableCell>
                        <TableCell>{product.rate.toFixed(2)}</TableCell>
                        <TableCell>{product.gst_percentage}%</TableCell>
                        <TableCell>{product.created_at}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="btn"
              >
                Prev
              </button>

              <span>
                Page {page} of {lastPage}
              </span>

              <button
                onClick={() => setPage((p) => Math.min(p + 1, lastPage))}
                disabled={page === lastPage}
                className="btn"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
