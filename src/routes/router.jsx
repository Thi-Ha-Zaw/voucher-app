import { createBrowserRouter } from "react-router";
import InvoicePage from "../pages/InvoicePage";
import InvoiceDetailPage from "../pages/InvoiceDetailPage";
import ProductPage from "../pages/ProductPage";
import DashboardPage from "../pages/DashboardPage";
import Layout from "../layout/Layout";
import ErrorPage from "../pages/ErrorPage";
import VoucherPage from "../pages/VoucherPage";
import ProductCreatePage from "../pages/ProductCreatePage";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement : <ErrorPage />,
    children: [
      {
        index : true,
        element: <DashboardPage />,
      },
      {
        path: "invoice",
        element: <InvoicePage />,
      },
      {
        path: "invoice/detail",
        element: <InvoiceDetailPage />,
      },
      {
        path: "product",
        element: <ProductPage />,
      },
      {
        path: "product/create",
        element: <ProductCreatePage />,
      },
      {
        path: "voucher",
        element: <VoucherPage />,
      },
    ],
  },
]);