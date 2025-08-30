import * as logos from "@/assets/logos";
import axios from 'axios';

export type CustomerApiResponse = {
  id: number;
  customer_name: string;
  gstin_number: string;
  phone: string;
  created_at: string;
};


export async function getTopProducts() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return [
    {
      image: "/images/product/product-01.png",
      name: "Apple Watch Series 7",
      category: "Electronics",
      price: 296,
      sold: 22,
      profit: 45,
    },
    {
      image: "/images/product/product-02.png",
      name: "Macbook Pro M1",
      category: "Electronics",
      price: 546,
      sold: 12,
      profit: 125,
    },
    {
      image: "/images/product/product-03.png",
      name: "Dell Inspiron 15",
      category: "Electronics",
      price: 443,
      sold: 64,
      profit: 247,
    },
    {
      image: "/images/product/product-04.png",
      name: "HP Probook 450",
      category: "Electronics",
      price: 499,
      sold: 72,
      profit: 103,
    },
  ];
}

export async function getInvoiceTableData() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1400));

  return [
    {
      name: "Free package",
      price: 0.0,
      date: "2023-01-13T18:00:00.000Z",
      status: "Paid",
    },
    {
      name: "Standard Package",
      price: 59.0,
      date: "2023-01-13T18:00:00.000Z",
      status: "Paid",
    },
    {
      name: "Business Package",
      price: 99.0,
      date: "2023-01-13T18:00:00.000Z",
      status: "Unpaid",
    },
    {
      name: "Standard Package",
      price: 59.0,
      date: "2023-01-13T18:00:00.000Z",
      status: "Pending",
    },
  ];
}

export async function getTopChannels() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return [
    {
      name: "Google",
      visitors: 3456,
      revenues: 4220,
      sales: 3456,
      conversion: 2.59,
      logo: logos.google,
    },
    {
      name: "X.com",
      visitors: 3456,
      revenues: 4220,
      sales: 3456,
      conversion: 2.59,
      logo: logos.x,
    },
    {
      name: "Github",
      visitors: 3456,
      revenues: 4220,
      sales: 3456,
      conversion: 2.59,
      logo: logos.github,
    },
    {
      name: "Vimeo",
      visitors: 3456,
      revenues: 4220,
      sales: 3456,
      conversion: 2.59,
      logo: logos.vimeo,
    },
    {
      name: "Facebook",
      visitors: 3456,
      revenues: 4220,
      sales: 3456,
      conversion: 2.59,
      logo: logos.facebook,
    },
  ];
}

export async function getCustomerTableData(
  page: number, 
  perPage: number, 
  filterName?: string
) {
  try {
    const params: Record<string, any> = { page, per_page: perPage };

    if (filterName && filterName.trim() !== "") {
      params["filter[customer_name]"] = filterName;
    }

    const response = await axios.get('http://localhost/mbizi/api/customers', {
      params,
    });

    const customers: CustomerApiResponse[] = response.data.data ?? [];
    const pagination = response.data.pagination ?? {};

    return {
      customers: customers.map((item) => ({
        id: item.id,
        name: item.customer_name || '-',
        gstin_number: item.gstin_number || '-',
        phone: item.phone || '-',
        created_date: item.created_at || '-',
      })),
      pagination,
    };
  } catch (error) {
    console.error('Error fetching customer data:', error);
    throw error;
  }
}

type BrandApiResponse = {
  id: number;
  name: string;
  created_at: string;
};

export async function getBrandTableData(page: number, perPage: number, search = '') {
  try {
    const params: Record<string, any> = {
      page,
      per_page: perPage,
    };

    if (search.trim()) {
      params['filter[name]'] = search.trim();
    }

    const response = await axios.get('http://localhost/mbizi/api/brands', { params });

    const brands: BrandApiResponse[] = response.data.data;
    const pagination = response.data.pagination;

    return {
      brands: brands.map((item: BrandApiResponse) => ({
        id: item.id,
        name: item.name || '-',
        created_at: item.created_at || '-',
      })),
      pagination,
    };
  } catch (error) {
    console.error('Error fetching brand data:', error);
    throw error;
  }
}

export async function getTopCustomers() {
  // Fake delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return [
    {
      id: "Free package",
      name: 0.0,
      gstin_number: "2023-01-13T18:00:00.000Z",
      phone: "Paid",
      created_date: "Paid",
    },
    {
      id: "Free package",
      name: 0.0,
      gstin_number: "2023-01-13T18:00:00.000Z",
      phone: "Paid",
      created_date: "Paid",
    },
    {
      id: "Free package",
      name: 0.0,
      gstin_number: "2023-01-13T18:00:00.000Z",
      phone: "Paid",
      created_date: "Paid",
    },
    {
      id: "Free package",
      name: 0.0,
      gstin_number: "2023-01-13T18:00:00.000Z",
      phone: "Paid",
      created_date: "Paid",
    },
  ];
}
