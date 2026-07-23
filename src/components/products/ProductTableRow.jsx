import React, { useState } from "react";
import { dotPulse } from "ldrs";
import { useSWRConfig } from "swr";
dotPulse.register();

const ProductTableRow = ({ product: { id, name, price, created_at } }) => {
  const { mutate } = useSWRConfig();

  const [isDeleting, setIsDeleting] = useState(false);

  const date = new Date(created_at);

  const formattedDate = date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = date.toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });

  const handleDeleteRow = async () => {
    setIsDeleting(true);
    await fetch(import.meta.env.VITE_APP_BASE_URL + "/products/" + id, {
      method: "DELETE",
    });

    mutate(import.meta.env.VITE_APP_BASE_URL + "/products");

    setIsDeleting(false);
  };
  return (
    <tr className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
      <th
        scope="row"
        className="px-6 py-4 font-medium text-heading whitespace-nowrap"
      >
        {name}
      </th>
      <td className="px-6 py-4">${price}</td>
      <td className="px-6 py-4 text-sm">
        <p className=" text-xs">{formattedDate}</p>
        <p className=" text-xs">{formattedTime}</p>
      </td>
      <td className="px-6 py-4">
        <div className="">
          <div className=" flex">
            <button className=" flex justify-center items-center border border-gray-200 shadow-sm px-2 py-1 rounded-l-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-4 text-indigo-500 cursor-pointer"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
              
            </button>
            <button onClick={handleDeleteRow} className="  border border-gray-200 shadow-sm px-2 py-1 border-l-0 rounded-r-sm">
              {isDeleting ? (
                <l-dot-pulse size="14" speed="1.3" color="#1055f4"></l-dot-pulse>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-4 text-red-500 cursor-pointer"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
};

export default ProductTableRow;
