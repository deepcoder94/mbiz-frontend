import * as Icons from "../icons";

export const NAV_DATA = [
  {
    items: [
      {
        title: "Dashboard",
        icon: Icons.HomeIcon,
        url: "/",
        items: [],
      },
      {
        title: "Customers",
        icon: Icons.User,
        items: [
          {
            title: "List",
            url: "/customers",
          },
          {
            title: "Add",
            url: "/customers/add",
          },
        ],
      },
      {
        title: "Brands",
        icon: Icons.FourCircle,
        items: [
          {
            title: "List",
            url: "/brands",
          },
          {
            title: "Add",
            url: "/brands/add",
          },
        ],
      },      
      {
        title: "Products",
        icon: Icons.FourCircle,
        items: [
          {
            title: "List",
            url: "/products",
          },
          {
            title: "Add",
            url: "/products/add",
          },
        ],
      },
      {
        title: "Settings",
        url: "/settings",
        icon: Icons.Authentication,
        items: [],
      },
      {
        title: "Invoice",
        icon: Icons.Table,
        items: [
          {
            title: "List",
            url: "/invoices",
          },
          {
            title: "Generate",
            url: "/invoices/generate",
          },
          {
            title: "History",
            url: "/invoices/history",
          },

        ],
      },
      {
        title: "Inventory",
        icon: Icons.FourCircle,
        items: [
          {
            title: "List",
            url: "/inventory",
          },
          {
            title: "Add",
            url: "/inventory/add",
          },
          {
            title: "History",
            url: "/inventory/history",
          },          
        ],
      },
    ],
  },
];
