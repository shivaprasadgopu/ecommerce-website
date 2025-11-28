import React from "react";

const Wishlist = ({
  activePanel,
  handleclose,
  wishList,
  addToCart,
  clearWishList,
}) => {
  return (
    <div
      className={`
        fixed top-0 right-0 bottom-0 z-40 bg-zinc-100 
        flex flex-col justify-between 
        border-l border-zinc-300 py-7 
        transform transition-transform duration-300

        /* Width: full for mobile, 400px desktop */
        w-full sm:w-[400px]

        ${activePanel === "wishlist" ? "translate-x-0" : "translate-x-full"}
      `}
    >
      {/* Heading */}
      <div className="px-8 sm:px-10">
        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-800 text-center">
          Your Wishlist
        </h3>
      </div>

      {/* Wishlist Items */}
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto px-3 sm:px-0">
        {wishList.length === 0 ? (
          <p className="text-zinc-800 text-center mt-5 text-lg">
            Your Wishlist is Empty
          </p>
        ) : (
          wishList.map((product, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 px-4 py-3 border rounded-xl
                ${
                  index % 2 === 0
                    ? "bg-blue-100 border-blue-200"
                    : "bg-white border-zinc-200"
                }
              `}
            >
              {/* Product Image */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                <img
                  src={product.image}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-zinc-800 text-lg sm:text-xl">
                    {product.name}
                  </h4>
                </div>

                <p className="text-xs text-zinc-500">Added: {product.addDate}</p>

                <div className="flex justify-between items-center mt-2">
                  <div>
                    {product.onSale && (
                      <span className="text-zinc-600 font-semibold text-sm sm:text-base line-through mr-2">
                        ₹{product.oldPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-red-600 font-bold text-lg sm:text-xl">
                      ₹{product.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="
                      bg-blue-600 text-white text-xs sm:text-sm 
                      px-3 py-1 sm:px-4 sm:py-2 
                      rounded-full active:bg-blue-700
                    "
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Buttons */}
      <div className="flex gap-3 px-6 sm:px-10">
        <button
          className="bg-blue-600 text-white flex-1 h-[7vh] rounded-lg active:bg-blue-700"
          onClick={handleclose}
        >
          Close
        </button>

        <button
          className="bg-blue-600 text-white flex-1 h-[7vh] rounded-lg active:bg-blue-700"
          onClick={clearWishList}
        >
          Clear All
        </button>
      </div>
    </div>
  );
};

export default Wishlist;
