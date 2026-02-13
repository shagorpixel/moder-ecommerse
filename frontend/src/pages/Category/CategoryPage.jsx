import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import productsData from '../../data/data';
import ProductsCards from '../shop/ProductsCards';

const CategoryPage = ({slice}) => {
  const { id: categoryId } = useParams();

  const [products,setProducts] = useState([]);
  useEffect(()=>{
    const filterProducts = productsData.filter(product=>product.categoryId == categoryId);
    setProducts(filterProducts);},[categoryId])
    
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 capitalize">{categoryId} Category</h1>
          <p className="text-gray-600 mt-2 font-semibold">Showing products in {categoryId}</p>
          <p className=' text-gray-500 text-sm'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corporis temporibus maiores consectetur aut nostrum necessitatibus vel molestias velit, quam ab odit ratione quia dicta repellendus ullam, itaque accusantium architecto quis!</p>
        </div>
      </div>

      {/* Filters and Sort */}

      {/* Products Grid */}
      <ProductsCards products={products} />
    </div>
  )
}

export default CategoryPage
