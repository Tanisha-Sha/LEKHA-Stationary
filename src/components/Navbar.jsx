function Navbar() {
  return (
    <nav className="navbar">
        <h2 className="logo">Lekha</h2>
        <ul className="nav-links">
            <li>Home</li>
            <li>Shop</li>
            <li>Categories</li>
            <li>Cart</li>
        </ul>
        <div className="nav-auth">
          <span>Login</span><span>Signup</span>
        </div>
     
    </nav>
  );
}

export default Navbar;