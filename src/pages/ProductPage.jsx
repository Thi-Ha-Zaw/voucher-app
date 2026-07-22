import React from 'react'
import BreadCrumb from '../components/BreadCrumb'
import ProductTable from '../components/ProductTable'

const ProductPage = () => {
  return (
    <div>

      <BreadCrumb currentPage={"product"} />
      
      <div>
        <ProductTable />
      </div>
    </div>
  )
}

export default ProductPage