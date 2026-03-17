import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Footer from "./components/Footer";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import { useState } from "react";
import { BrowserRouter,Routes, Route } from "react-router-dom";
import "./App.css";

function App() {

  const [cart,setCart]=useState([]);
  return (
    <BrowserRouter>
      <Navbar cart={cart} />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/shop" element={<Shop setCart={setCart} cart={cart}/>}/>
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;