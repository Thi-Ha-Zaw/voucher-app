import React from "react";

const ProductEmptyTableRow = () => {
  return (
    <tr className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
      <td colSpan={4} className="px-6 py-4 text-center text-[15.5px]">
        There is no product...
      </td>
    </tr>
  );
};

export default ProductEmptyTableRow;
