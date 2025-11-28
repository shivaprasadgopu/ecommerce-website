import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import Banner from "../Banner/Banner";
import Products from "../Products/Products";
import Cart from "../Cart/Cart";
import Wishlist from "../Wishlist/Wishlist";
import OrderSummary from "../OrderSummary/OrderSummary";
import OrderPlace from "../OrderPlace/OrderPlace";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [cart, setCart] = useState(() => {
    const storeCart = localStorage.getItem("cart");
    return storeCart ? JSON.parse(storeCart) : [];
  });
  const [orderSummary, setOrderSummary] = useState(false);
  const [orderPlace, setOrderPlace] = useState(false);
  const [wishList, setWishList] = useState(() => {
    const storewishlist = localStorage.getItem("wishList");
    return storewishlist ? JSON.parse(storewishlist) : [];
  });

  //Total Calculation
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const shippingFee = totalItems * 80;
  const orderTotal = subtotal + shippingFee;

  useEffect(() => {
    const changeNavbar = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", changeNavbar);
  }, []);

  // Save Item To Local Storage

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishList", JSON.stringify(wishList));
  }, [cart, wishList]);

  // Handle Scroll
  const handleScroll = () => {
    const section = document.getElementById("product-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  // Cart and Whislist Show Tab Function
  const handlepanel = (tabName) => {
    setActivePanel((prev) => (prev === tabName ? null : tabName));
  };
  // ClosePanel Function
  const handleclose = () => setActivePanel(null);

  //RemoveItem
  const removeItem = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
  };

  //Quantity Increment
  const quantityIncrement = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  //Quantity Decrement
  const quantityDecrement = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  //Add to Cart Function
  const addToCart = (product) => {
    const alreadyAdded = cart.find((item) => item.id === product.id);
    if (alreadyAdded) {
      alert("Item is Already In the Cart");
      return;
    }
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  //WishList Function
  const addToWishList = (product) => {
    const isInWishList = wishList.some((item) => item.id === product.id);
    if (isInWishList) {
      setWishList(wishList.filter((item) => item.id !== product.id));
    } else {
      const addDate = new Date().toLocaleString("en-GB");
      setWishList([...wishList, { ...product, addDate }]);
    }
  };

  // Clear WishList

  const clearWishList = () => {
    setWishList([]);
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar
        handleScroll={handleScroll}
        setSearchTerm={setSearchTerm}
        isScrolled={isScrolled}
        handlepanel={handlepanel}
        totalItems={totalItems}
        wishList={wishList}
      />
      {/* Banner */}
      <Banner />
      {/* Products */}
      <section id="products-section">
        <Products
          searchTerm={searchTerm}
          addToCart={addToCart}
          addToWishList={addToWishList}
          wishList={wishList}
        />
      </section>
      {/* Cart Tab*/}
      <Cart
        activePanel={activePanel}
        handleclose={handleclose}
        cart={cart}
        removeItem={removeItem}
        quantityIncrement={quantityIncrement}
        quantityDecrement={quantityDecrement}
        subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderSummary={setOrderSummary}
      />
      {/* Whislist */}
      <Wishlist
        activePanel={activePanel}
        handleclose={handleclose}
        wishList={wishList}
        addToCart={addToCart}
        clearWishList={clearWishList}
      />
      {/* Order Summary */}
      {orderSummary && (
        <OrderSummary
          cart={cart}
          subtotal={subtotal}
          shippingFee={shippingFee}
          orderTotal={orderTotal}
          setOrderPlace={setOrderPlace}
          setOrderSummary={setOrderSummary}
          setCart={setCart}
        />
      )}
      {/* Order Placed */}
      {orderPlace && <OrderPlace setOrderPlace={setOrderPlace} />}
    </div>
  );
};

export default Home;
