import React, { useState } from "react";
import { HiOutlineAdjustments, HiOutlineX } from "react-icons/hi";
import { useFetchAllProductsQuery } from "../../redux/Feater/Product/productApi";
import ProductsCards from "./ProductsCards";
import { useGetAllCategoryQuery } from "../../redux/Feater/category/categoryApi";

const ShopPage = () => {
  // Static data for design only
 
  const iniTIalFilterProduct = {
    category: "All",
    color: "All",
    minPrice: "",
    maxPrice: "",
    page: 1,
    limit: 8,
  };

  const [filterProducts, setFilterProducts] = useState(iniTIalFilterProduct);
  const clearFilters = ()=>{
    setFilterProducts(iniTIalFilterProduct)
  }
  const setPage = (pageNumber) => {
    setFilterProducts((prev) => ({ ...prev, page: pageNumber }));
  };
  const setCategoryHandle = (category) => {
    setFilterProducts((prev) => ({ ...prev, category: category }));
    setPage(1);
  };

  // Set Price Handle
  const SetPriceRangeHandle = (e) => {
    setFilterProducts((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setPage(1);
  };

  const changeColorHandle = (color) => {
    setFilterProducts((prev) => ({ ...prev, color }));
    setPage(1);
  };

  const {
    data: response,
    isLoading,
    error,
  } = useFetchAllProductsQuery(filterProducts);


  const products = response?.data?.products;
  const totalPages = response?.data?.totalPages;
  const totalProducts = response?.data?.totalProducts;

  const startProducts = (filterProducts.page - 1) * filterProducts.limit + 1;
  const endProducts = products
    ? startProducts + filterProducts.limit - 1 < totalProducts
      ? startProducts + filterProducts.limit - 1
      : totalProducts
    : 0;

  const {
    data: categoryResponse,
    isLoading: categoryLoading,
    error: errorLoading,
  } = useGetAllCategoryQuery({});
  const cateGories = categoryResponse?.data;

  const colors = [
    { name: "Black", code: "#000000" },
    { name: "Red", code: "#EF4444" },
    { name: "Blue", code: "#3B82F6" },
    { name: "Green", code: "#10B981" },
    { name: "Yellow", code: "#F59E0B" },
    { name: "Purple", code: "#8B5CF6" },
    { name: "Pink", code: "#EC4899" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Filter Button - Visible only on mobile */}
      <div className="lg:hidden sticky top-16 z-30 bg-white border-b border-gray-200 p-4">
        <button className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-3 rounded-lg font-semibold shadow-lg">
          <HiOutlineAdjustments className="h-5 w-5" />
          <span>Show Filters</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Fixed on Desktop - Narrower Width */}
          <div className="lg:w-64 lg:flex-shrink-0">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 sticky top-24 overflow-hidden">
              {/* Filter Header */}
              <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-primary/5 to-secondary/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <HiOutlineAdjustments className="h-4 w-4 text-primary" />
                    <h2 className="text-base font-bold text-gray-900">
                      Filters
                    </h2>
                  </div>
                  <button onClick={clearFilters} className="text-xs cursor-pointer text-primary hover:text-secondary font-medium">
                    Clear All
                  </button>
                </div>
              </div>

              {/* Filter Content */}
              <div className="p-4 space-y-5">
                {/* Categories Filter - Radio Inputs */}

                <div>
                  <h3 className="font-semibold text-sm text-gray-900 mb-3">
                    Categories
                  </h3>
                  <div className="space-y-3">
                    {/* All Categories Option */}
                    <label className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="category"
                          value="All"
                          checked={filterProducts.category == "All"}
                          onChange={() => setCategoryHandle("All")}
                          className="h-4 w-4 text-primary border-gray-300 focus:ring-primary"
                          defaultChecked
                        />
                        <span className="text-sm text-gray-700 group-hover:text-primary transition-colors">
                          All Categories
                        </span>
                      </div>
                    </label>

                    {cateGories?.map((category) => (
                      <label
                        key={category._id}
                        className="flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center space-x-3">
                          <input
                            type="radio"
                            name="category"
                            checked={filterProducts.category == category._id}
                            value={category._id}
                            onChange={() => setCategoryHandle(category._id)}
                            className="h-4 w-4 text-primary border-gray-300 focus:ring-primary"
                          />
                          <span className="text-sm text-gray-700 group-hover:text-primary transition-colors">
                            {category.name}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div>
                  <h3 className="font-semibold text-sm text-gray-900 mb-2">
                    Price Range
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1">
                        <input
                          type="number"
                          placeholder="Min"
                          name="minPrice"
                          onChange={SetPriceRangeHandle}
                          value={filterProducts.minPrice}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>
                      <span className="text-gray-400">-</span>
                      <div className="flex-1">
                        <input
                          type="number"
                          placeholder="Max"
                          name="maxPrice"
                          onChange={SetPriceRangeHandle}
                          value={filterProducts.maxPrice}
                          className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colors Filter */}
                <div>
                  <h3 className="font-semibold text-sm text-gray-900 mb-2">
                    Colors
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className={`relative w-8 h-8 rounded-full border-2 transition-all hover:scale-110 text-xs ${
                        filterProducts.color === "All"
                          ? "border-primary"
                          : "border-transparent"
                      }`}
                      onClick={() => changeColorHandle("All")}
                    >
                      All
                    </button>
                    {colors.map((item) => (
                      <button
                        onClick={() => changeColorHandle(item.name)}
                        key={item.name}
                        className={`relative w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                          item.name === filterProducts.color
                            ? "border-primary"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: item.code }}
                        title={item.name}
                      >
                        {filterProducts.color.code === "#FFFFFF" && (
                          <span className="absolute inset-0 border border-gray-200 rounded-full"></span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Apply Button (Mobile) */}
                <button className="lg:hidden w-full bg-gradient-to-r from-primary to-secondary text-white py-2.5 rounded-lg font-semibold text-sm shadow-lg mt-2">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Main Content - Products Grid */}
          <div className="flex-1">
            {/* Header with Sort and Results Count */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  Showing{" "}
                  <span className="font-bold text-gray-900">
                    {startProducts} - {endProducts}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-primary">
                    {totalProducts}
                  </span>{" "}
                  products
                </p>
                <div className="flex items-center space-x-2">
                  <label className="text-xs text-gray-600">Sort by:</label>
                  <select className="text-sm px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest First</option>
                    <option>Best Rating</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <h2>Loading</h2>
            ) : (
              <ProductsCards products={products} />
            )}

            {/* Pagination */}
            {totalPages &&
            <div className="mt-10 flex justify-center">
              <nav className="flex items-center space-x-1">
                <button
                  disabled={filterProducts.page == 1}
                  onClick={()=>setPage(filterProducts.page-1)}

                  className={`w-8 h-8  rounded-lg border border-gray-300 flex items-center justify-center text-gray-600  transition text-sm ${filterProducts.page == 1 ? "opacity-40 " : "hover:bg-primary hover:text-white hover:border-primary cursor-pointer"}`}
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    onClick={()=>setPage(index+1)}
                    key={index}
                    className={`w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white hover:border-pr imary transition text-sm cursor-pointer ${
                      filterProducts.page == index + 1 ? "bg-primary text-white" : ""
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  disabled={totalPages == filterProducts.page}
                  onClick={() => setPage(filterProducts.page +1)}
                  className={`w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center text-gray-600  transition text-sm ${totalPages == filterProducts.page ? "opacity-40 " : "hover:bg-primary hover:text-white hover:border-primary cursor-pointer "}`}
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </nav>
            </div>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
