import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">

        <div>
          <h2>🛒 FreshMart</h2>
          <p>Your trusted online grocery store. Fresh produce, fast delivery, and unbeatable prices — every single day.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/">🏠 Home</Link>
          <Link to="/products">🛍️ Products</Link>
          <Link to="/cart">🛒 Cart</Link>
          <Link to="/dashboard">📊 Dashboard</Link>
          <Link to="/login">🔐 Login</Link>
          <Link to="/signup">📝 Sign Up</Link>
        </div>

        <div>
          <h4>Shop by Category</h4>
          <Link to="/products?category=fruits">🍎 Fruits</Link>
          <Link to="/products?category=vegetables">🥦 Vegetables</Link>
          <Link to="/products?category=dairy">🥛 Dairy</Link>
          <Link to="/products?category=bakery">🍞 Bakery</Link>
          <Link to="/products?category=beverages">🧃 Beverages</Link>
          <Link to="/products?category=snacks">🍿 Snacks</Link>
        </div>

        <div>
          <h4>Contact Us</h4>
          <p>📍 123 Green Market Street, Lahore, Pakistan</p>
          <p>📞 +92 300 1234567</p>
          <p>✉️ hello@freshmart.pk</p>
          <p>🕐 Mon – Sat: 9am – 9pm</p>
        </div>

      </div>
      <p>© 2025 FreshMart. All rights reserved. Made with 💚 in Pakistan.</p>
    </footer>
  );
}