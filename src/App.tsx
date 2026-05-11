import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login/page";
import Signup from "./pages/Signup/page";
import Products from "./pages/Products/page";
import Cart from "./pages/Cart/page";
import Dashboard from "./pages/Dashboard/page";
import Navbar from "./components/Navbar/page";
import Footer from "./components/Footer/page";

function Home() {
  const navigate = useNavigate();

  const showAlert = (message: string, type: string) => {
    const alertBox = document.createElement("div");
    alertBox.className = `alert alert-${type}`;
    alertBox.textContent = message;
    alertBox.style.position = "fixed";
    alertBox.style.top = "80px";
    alertBox.style.right = "20px";
    alertBox.style.zIndex = "9999";
    alertBox.style.minWidth = "220px";
    alertBox.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 3000);
  };

  const addToCart = (name: string, price: number, image: string) => {
    const cart = JSON.parse(localStorage.getItem("freshmart-cart") || "[]");
    const existing = cart.find((item: any) => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, image, qty: 1 });
    }
    localStorage.setItem("freshmart-cart", JSON.stringify(cart));
    showAlert(`✅ ${name} added to cart!`, "success");
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const subscribeNewsletter = () => {
    const input = document.getElementById("newsletter-email") as HTMLInputElement;
    if (!input || input.value.trim() === "") {
      showAlert("⚠️ Please enter your email address.", "error");
      return;
    }
    showAlert("✅ Subscribed successfully! Welcome to FreshMart.", "success");
    input.value = "";
  };

  return (
    <>
      <Navbar />

      <main className="page">

        {/* HERO */}
        <section className="hero">
          <div className="hero-text">
            <span className="badge">🌿 100% Fresh &amp; Organic</span>
            <h1>Fresh Groceries,<br />Delivered to Your Door</h1>
            <p>Shop from thousands of fresh fruits, vegetables, dairy, and more — all sourced locally and delivered within hours.</p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button className="lg-button" onClick={() => navigate("/products")}>🛒 Shop Now</button>
              <button className="border-button lg-button" onClick={() => navigate("/products")}>Browse Categories</button>
            </div>
          </div>
          <img src="/images/basket.jpeg" alt="Fresh groceries basket" />
        </section>

        {/* CATEGORIES */}
        <section>
          <div className="section-title">
            <h2>Shop by Category</h2>
            <p>Find exactly what you need — from farm-fresh produce to pantry staples.</p>
          </div>
          <div className="category-grid">
            <a onClick={() => navigate("/products?category=fruits")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/fruits.jpg" alt="Fruits" />
              <span>🍎 Fruits</span>
            </a>
            <a onClick={() => navigate("/products?category=vegetables")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/veges.jpg" alt="Vegetables" />
              <span>🥦 Vegetables</span>
            </a>
            <a onClick={() => navigate("/products?category=dairy")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/dairy.jpg" alt="Dairy" />
              <span>🥛 Dairy</span>
            </a>
            <a onClick={() => navigate("/products?category=bakery")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/bakery.jpg" alt="Bakery" />
              <span>🍞 Bakery</span>
            </a>
            <a onClick={() => navigate("/products?category=beverages")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/beverages.jpeg" alt="Beverages" />
              <span>🧃 Beverages</span>
            </a>
            <a onClick={() => navigate("/products?category=snacks")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/snacks.jpg" alt="Snacks" />
              <span>🍿 Snacks</span>
            </a>
            <a onClick={() => navigate("/products?category=meat")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/meat.jpg" alt="Meat" />
              <span>🥩 Meat</span>
            </a>
            <a onClick={() => navigate("/products?category=frozen")} className="category-item" style={{ cursor: "pointer" }}>
              <img src="/images/frozen.jpg" alt="Frozen" />
              <span>🧊 Frozen</span>
            </a>
          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section>
          <div className="section-title">
            <h2>Featured Products</h2>
            <p>Handpicked fresh items — best quality at the best price.</p>
          </div>
          <div className="card-container">

            <div className="product-card">
              <img src="/images/apples.jpeg" alt="Fresh Red Apples" />
              <div className="product-info">
                <span className="badge">Organic</span>
                <h3>Fresh Red Apples</h3>
                <p>Crisp, sweet, and farm-fresh apples from local orchards.</p>
                <div>
                  <span className="product-price">Rs. 120/kg</span>
                  <span className="product-old-price"> Rs. 160/kg</span>
                </div>
              </div>
              <button onClick={() => addToCart("Fresh Red Apples", 120, "/images/apples.jpeg")}>Add to Cart 🛒</button>
            </div>

            <div className="product-card">
              <img src="/images/broccoli.jpg" alt="Fresh Broccoli" />
              <div className="product-info">
                <span className="badge">Fresh</span>
                <h3>Fresh Broccoli</h3>
                <p>Nutrient-packed broccoli, harvested fresh every morning.</p>
                <div>
                  <span className="product-price">Rs. 90/bunch</span>
                  <span className="product-old-price"> Rs. 120/bunch</span>
                </div>
              </div>
              <button onClick={() => addToCart("Fresh Broccoli", 90, "/images/broccoli.jpg")}>Add to Cart 🛒</button>
            </div>

            <div className="product-card">
              <img src="/images/milk.jpg" alt="Whole Milk" />
              <div className="product-info">
                <span className="badge">Dairy</span>
                <h3>Whole Milk 1L</h3>
                <p>Pure, full-cream milk from grass-fed cows. No preservatives.</p>
                <div>
                  <span className="product-price">Rs. 180/L</span>
                </div>
              </div>
              <button onClick={() => addToCart("Whole Milk 1L", 180, "/images/milk.jpg")}>Add to Cart 🛒</button>
            </div>

            <div className="product-card">
              <img src="/images/sourdough.jpg" alt="Sourdough Bread" />
              <div className="product-info">
                <span className="badge">Bakery</span>
                <h3>Sourdough Bread</h3>
                <p>Freshly baked sourdough, crusty outside and soft inside.</p>
                <div>
                  <span className="product-price">Rs. 220/loaf</span>
                  <span className="product-old-price"> Rs. 260/loaf</span>
                </div>
              </div>
              <button onClick={() => addToCart("Sourdough Bread", 220, "/images/sourdough.jpg")}>Add to Cart 🛒</button>
            </div>

            <div className="product-card">
              <img src="/images/orrange.jpg" alt="Orange Juice" />
              <div className="product-info">
                <span className="badge badge-accent">Sale</span>
                <h3>Fresh Orange Juice</h3>
                <p>100% natural squeezed orange juice. No added sugar.</p>
                <div>
                  <span className="product-price">Rs. 150/L</span>
                  <span className="product-old-price"> Rs. 200/L</span>
                </div>
              </div>
              <button onClick={() => addToCart("Fresh Orange Juice", 150, "/images/orrange.jpg")}>Add to Cart 🛒</button>
            </div>

            <div className="product-card">
              <img src="/images/bananas.jpg" alt="Bananas" />
              <div className="product-info">
                <span className="badge">Fresh</span>
                <h3>Ripe Bananas</h3>
                <p>Sweet, ripe bananas — perfect for breakfast or snacking.</p>
                <div>
                  <span className="product-price">Rs. 60/dozen</span>
                </div>
              </div>
              <button onClick={() => addToCart("Ripe Bananas", 60, "/images/bananas.jpg")}>Add to Cart 🛒</button>
            </div>

          </div>
          <div className="section-title">
            <button className="border-button" onClick={() => navigate("/products")}>View All Products →</button>
          </div>
        </section>

        {/* PROMO BANNER */}
        <section className="promo-banner">
          <div>
            <span className="badge badge-accent">Limited Time Offer</span>
            <h2>Get 20% Off Your<br />First Order!</h2>
            <p>Use code <strong>FRESH20</strong> at checkout. Fresh produce, amazing prices.</p>
            <button className="lg-button" onClick={() => navigate("/products")}>Claim Offer 🎉</button>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section>
          <div className="section-title">
            <h2>Why Choose FreshMart?</h2>
            <p>We deliver more than just groceries — we deliver freshness, trust, and convenience.</p>
          </div>
          <div className="features-row">
            <div className="feature-item"><span className="feature-icon">🌿</span><h3>100% Organic</h3><p>All our products are sourced from certified organic farms.</p></div>
            <div className="feature-item"><span className="feature-icon">🚚</span><h3>Fast Delivery</h3><p>Same-day delivery available. Fresh to your door in hours.</p></div>
            <div className="feature-item"><span className="feature-icon">💰</span><h3>Best Prices</h3><p>Competitive prices with weekly deals and seasonal discounts.</p></div>
            <div className="feature-item"><span className="feature-icon">🔒</span><h3>Secure Payment</h3><p>100% secure checkout with multiple payment options.</p></div>
            <div className="feature-item"><span className="feature-icon">↩️</span><h3>Easy Returns</h3><p>Not satisfied? Return within 24 hours, no questions asked.</p></div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section>
          <div className="section-title">
            <h2>What Our Customers Say</h2>
            <p>Thousands of happy customers trust FreshMart every day.</p>
          </div>
          <div className="card-container">
            <div className="testimonial-card">
              <p>"FreshMart has completely changed how I shop for groceries. Everything is always so fresh and the delivery is super fast!"</p>
              <div className="testimonial-author"><div><h4>Sara K.</h4><span className="badge">⭐⭐⭐⭐⭐</span></div></div>
            </div>
            <div className="testimonial-card">
              <p>"Amazing quality products at great prices. I love the organic section — the vegetables are always farm-fresh!"</p>
              <div className="testimonial-author"><div><h4>Ahmed R.</h4><span className="badge">⭐⭐⭐⭐⭐</span></div></div>
            </div>
            <div className="testimonial-card">
              <p>"Best grocery app I have used. The search filters make it so easy to find exactly what I need by price and category."</p>
              <div className="testimonial-author"><div><h4>Maria L.</h4><span className="badge">⭐⭐⭐⭐⭐</span></div></div>
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="newsletter">
          <h2>Stay Fresh — Subscribe to Our Newsletter</h2>
          <p>Get weekly deals, seasonal recipes, and exclusive offers straight to your inbox.</p>
          <div className="newsletter-form">
            <input type="email" id="newsletter-email" placeholder="Enter your email address..." />
            <button onClick={subscribeNewsletter}>Subscribe 🌿</button>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}