import React from "react";
import BreadCrumb from "../components/BreadCrumb";

const ProductCreatePage = () => {
  return (
    <div>
      <BreadCrumb
        currentPage={"create product"}
        links={[{ name: "product", path: "/product" }]}
      />

      <div className="mt-10 bg-gray-50 p-8 rounded-md">
        <h1 className="text-xl font-bold">Create product</h1>
        <div className="mt-4">
          <form className=" grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
            <div className="flex flex-col gap-4">
              <label htmlFor="name" className="text-body">
                Product name
              </label>
              <input
                required
                type="text"
                id="name"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                placeholder="Product name"
              />
            </div>
            <div className="flex flex-col gap-4">
              <label htmlFor="price" className="text-body">
                Price
              </label>
              <input
                required
                type="text"
                id="price"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                placeholder="Price"
              />
            </div>
            <div className="flex items-center col-span-2">
              <input
                id="default-checkbox"
                type="checkbox"
                defaultValue
                className="w-4 h-4 border-2 border-indigo-500 rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"
              />
              <label
                htmlFor="default-checkbox"
                className="select-none ms-2 text-sm font-medium text-heading"
              >
                Make sure all fields are filled
              </label>
            </div>
            <div className="flex gap-4 col-span-2">
              <button className="inline-flex justify-center cursor-pointer rounded-md border-2 border-gray-200 py-2 px-4 text-sm font-medium text-gray-800 shadow">
                cancel
              </button>
              <button className="inline-flex justify-center cursor-pointer rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductCreatePage;
