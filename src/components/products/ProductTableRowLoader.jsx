import React from "react";

const ProductTableRowLoader = () => {
  return (
    <tr className="animate-pulse border-b border-default bg-neutral-primary-soft">
      <th scope="row" className="px-6 py-4">
        <div className="h-4 w-48 rounded bg-gray-300 dark:bg-gray-700"></div>
      </th>

      <td className="px-6 py-4">
        <div className="h-4 w-20 rounded bg-gray-300 dark:bg-gray-700"></div>
      </td>

      <td className="px-6 py-4">
        <div className="h-4 w-24 rounded bg-gray-300 dark:bg-gray-700"></div>
      </td>

      <td className="px-6 py-4">
        <div className="flex gap-3">
          <div className="h-5 w-5 rounded bg-gray-300 dark:bg-gray-700"></div>
          <div className="h-5 w-5 rounded bg-gray-300 dark:bg-gray-700"></div>
        </div>
      </td>
    </tr>
  );
};

export default ProductTableRowLoader;
