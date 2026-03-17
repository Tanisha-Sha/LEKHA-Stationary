import {  NavLink } from "react-router-dom";

function Navbar({cart}) {
  return (
    <nav className="navbar">
        <h2 className="logo">Lekha</h2>
        <ul className="nav-links">
         <li><NavLink to="/" end>Home</NavLink></li>
         <li><NavLink to="/shop">Shop</NavLink></li>
         {/* <li><NavLink to="/categories">Categories</NavLink></li> */}
         <li><NavLink to="/cart">Cart({cart.length})</NavLink></li>
          <li><NavLink to="/wishlist">Wishlist</NavLink></li>
        </ul>
        <div className="nav-auth">
          <span>Login</span><span>Signup</span>
        </div>
     
    </nav>
  );
}

export default Navbar;