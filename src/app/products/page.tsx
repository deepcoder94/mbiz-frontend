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
import { ProductActions } from "@/components/Tables/ProductActions";
import Pagination from "@/components/ui-elements/Pagination";

type Product = {
  id: number;
  product_description: string;
  hsn_code: string;
  rate: number;
  gst_percentage: number;
  created_at: string;
};

type PaginationData = {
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
  const [perPage, setPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchProducts(
    page: number,
    perPage: number,
    filter: string
  ) {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get("http://localhost/mbizi/api/products", {
        params: {
          page,
          per_page: perPage,
          // Send filter params for id, description, hsn_code - assuming backend supports OR search on these keys
          ...(filter
            ? {
                "filter[id]": filter,
                "filter[product_description]": filter,
                "filter[hsn_code]": filter,
              }
            : {}),
        },
      });

      const productsData: Product[] = response.data.data.map((item: any) => ({
        id: item.id,
        product_description: item.product_description || "-",
        hsn_code: item.hsn_code || "-",
        rate: item.rate || 0,
        gst_percentage: item.gst_percentage || 0,
        created_at: item.created_at || "-",
      }));

      const pagination: PaginationData = response.data.pagination;

      setProducts(productsData);
      setLastPage(pagination.last_page);
    } catch (e) {
      setError("Failed to load products");
      setProducts([]);
      setLastPage(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts(page, perPage, searchTerm);
  }, [page, perPage, searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  return (
    <>
      <Breadcrumb pageName="Product List" />

      <div className="space-y-6">
        <input
          type="text"
          placeholder="Search by ID, description, or HSN code..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="border rounded px-3 py-2 w-full max-w-md"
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
                    <TableHead>ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>HSN Code</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>GST %</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right xl:pr-7.5">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {products.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-4">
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
                        <TableCell className="xl:pr-7.5 text-right">
                          <ProductActions id={product.id} />
                        </TableCell>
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
