import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem("freshmart-cart") || "[]");
      const total = cart.reduce((sum: number, item: any) => sum + item.qty, 0);
      setCartCount(total);
    };
    updateCount();
    window.addEventListener("storage", updateCount);
    window.addEventListener("cartUpdated", updateCount);
    return () => {
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("cartUpdated", updateCount);
    };
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav>
      <Link to="/">🛒 FreshMart</Link>

      <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul id="nav-menu" className={menuOpen ? "open" : ""}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link></li>

        <li className="dropdown">
          <a href="#">Categories ▾</a>
          <div className="dropdown-menu">
            <Link to="/products?category=fruits" onClick={() => setMenuOpen(false)}>🍎 Fruits</Link>
            <Link to="/products?category=vegetables" onClick={() => setMenuOpen(false)}>🥦 Vegetables</Link>
            <Link to="/products?category=dairy" onClick={() => setMenuOpen(false)}>🥛 Dairy</Link>
            <Link to="/products?category=bakery" onClick={() => setMenuOpen(false)}>🍞 Bakery</Link>
            <Link to="/products?category=beverages" onClick={() => setMenuOpen(false)}>🧃 Beverages</Link>
          </div>
        </li>

        <li><Link to="/cart" onClick={() => setMenuOpen(false)}>🛒 Cart {cartCount > 0 && <span id="cart-count">({cartCount})</span>}</Link></li>
        <li><Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link></li>
        <li>
          <button onClick={() => { setMenuOpen(false); navigate("/login"); }}>Login</button>
        </li>
      </ul>
    </nav>
  );
}