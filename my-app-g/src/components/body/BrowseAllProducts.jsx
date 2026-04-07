import React, { useEffect, useState } from "react";
import { fetchProducts } from "../../api/fetchProducts.js";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);

  const itemsPerPage = 6; 

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      setPage(0); 
    });
  }, []);

  const totalPages = Math.ceil(products.length / itemsPerPage);

  const handlePageClick = (index) => {
    setPage(index);
  };

  const currentProducts = products.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-[80px]">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-left">
        Browse Products
      </h1>
      <p className="text-sm sm:text-base text-gray-700 mb-4">
        {products.length} Items
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="w-full hover:shadow-lg hover:scale-105 transition-transform duration-300 bg-white rounded-md p-5 cursor-pointer overflow-hidden"
          >
            <div className="bg-gray-100 w-full h-40 sm:h-48 flex items-center justify-center mb-4">
              <img
                src={product.image}
                alt={product.title}
                className="object-contain max-h-full max-w-full"
              />
            </div>

            <h3 className="font-bold text-sm sm:text-base mb-2 line-clamp-1 truncate">
              {product.title}
            </h3>
            <p className="text-xs text-gray-700 mt-1 line-clamp-1 truncate">
              {product.description}
            </p>

            <p className="bg-orange-200 rounded-full px-2 py-0.5 inline-block text-[10px] sm:text-xs text-black mt-2">
              {product.category}
            </p>
            <p className="text-right font-semibold text-sm sm:text-base mt-1">
              ${product.price}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6 gap-2">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => handlePageClick(index)}
            className={`px-3 py-1 rounded-full font-semibold text-sm transition ${
              page === index
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
            disabled={totalPages <= 1}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}