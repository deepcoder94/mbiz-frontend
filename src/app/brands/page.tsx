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
import { BrandActions } from "@/components/Tables/BrandActions";
import Pagination from "@/components/ui-elements/Pagination";

type Brand = {
  id: number;
  name: string;
  created_at: string;
};

type PaginationData = {
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  count: number;
};

export default function BrandsTablePage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  async function fetchBrands(page: number, perPage: number, filter: string) {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get("http://localhost/mbizi/api/brands", {
        params: {
          page,
          per_page: perPage,
          ...(filter
            ? {
                "filter[id]": filter,
                "filter[name]": filter,
              }
            : {}),
        },
      });

      const brandsData: Brand[] = response.data.data.map((item: any) => ({
        id: item.id,
        name: item.name || "-",
        created_at: item.created_at || "-",
      }));

      const pagination: PaginationData = response.data.pagination;

      setBrands(brandsData);
      setLastPage(pagination.last_page);
    } catch (e) {
      setError("Failed to load brands");
      setBrands([]);
      setLastPage(1);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBrands(page, perPage, searchTerm);
  }, [page, perPage, searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  return (
    <>
      <Breadcrumb pageName="Brand List" />

      <div className="space-y-6">
        <input
          type="text"
          placeholder="Search by ID or name..."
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
                    <TableHead>Name</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right xl:pr-7.5">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {brands.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-4">
                        No brands found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    brands.map((brand) => (
                      <TableRow key={brand.id} className="border-[#eee] dark:border-dark-3">
                        <TableCell className="min-w-[155px] xl:pl-7.5">{brand.id}</TableCell>
                        <TableCell>{brand.name}</TableCell>
                        <TableCell>{brand.created_at}</TableCell>
                        <TableCell className="xl:pr-7.5 text-right">
                          <BrandActions id={brand.id} />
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
