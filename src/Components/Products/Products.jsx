import React, { useState } from "react";
import ProductList from "./Product";
import { GoHeartFill } from "react-icons/go";

const Products = ({ searchTerm, addToCart, addToWishList, wishList }) => {
  const categories = ["All", "Men", "Women", "Kids", "New Arrivals", "On Sale"];
  const [activeTab, SetActiveTab] = useState("All");

  const filteredItems = ProductList.filter((item) => {
    const matchesCategory =
      activeTab === "All" ||
      (activeTab === "New Arrivals" && item.newArrival) ||
      (activeTab === "On Sale" && item.onSale) ||
      activeTab === item.category;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const renderedProducts = filteredItems.map((product) => {
    return (
      <div
        key={product.id}
        className="bg-zinc-100 p-5 border border-zinc-300 rounded-lg w-full max-w-[320px]"
      >
        <div className="flex justify-between items-center">
          <button
            className={`text-3xl cursor-pointer ${
              wishList.some((item) => item.id === product.id)
                ? "text-red-600"
                : "text-zinc-300"
            }`}
            onClick={() => addToWishList(product)}
          >
            <GoHeartFill />
          </button>

          {(product.onSale || product.newArrival) && (
            <span
              className={`px-3 py-1 text-white ${
                product.onSale ? "bg-red-600" : "bg-green-600"
              }`}
            >
              {product.onSale ? "Sale" : "New"}
            </span>
          )}
        </div>

        <div className="w-full h-[35vh] flex justify-center">
          <img src={product.image} className="object-contain h-full" />
        </div>

        <div className="text-center mt-3">
          <h3 className="text-[1.4rem] font-semibold">{product.name}</h3>

          <div className="mt-1 mb-5">
            {product.onSale && (
              <span className="text-zinc-600 font-semibold text-lg line-through mr-8">
                ₹ {product.oldPrice.toFixed(2)}
              </span>
            )}
            <span className="text-red-600 font-semibold text-lg">
              ₹ {product.price.toFixed(2)}
            </span>
          </div>

          <button
            className="bg-blue-600 text-white text-lg py-3 w-full rounded-lg cursor-pointer active:bg-blue-700"
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>
        </div>
      </div>
    );
  });

  return (
    <section id="product-section" className="max-w-[1300px] mx-auto px-5 sm:px-10 py-10">
      
      {/* Tabs */}
      <div className="flex flex-wrap gap-3 justify-center items-center mt-8">
        {categories.map((category) => {
          return (
            <button
              key={category}
              className={`px-6 py-2 rounded-full text-lg cursor-pointer ${
                activeTab === category
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-100 text-zinc-800"
              }`}
              onClick={() => SetActiveTab(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Listing */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          xl:grid-cols-4
          gap-8
          mt-12
          w-full
          place-items-center
        "
      >
        {filteredItems.length === 0 ? (
          <p className="text-center col-span-full text-zinc-800 text-lg">
            No Product Found
          </p>
        ) : (
          renderedProducts
        )}
      </div>
    </section>
  );
};

export default Products;
