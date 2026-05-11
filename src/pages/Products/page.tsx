import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

const allProducts = [
  { name: "Fresh Red Apples", slug: "red apple", price: 120, category: "fruits", badge: "Organic", image: "/images/apples.jpeg", desc: "Crisp, sweet, and farm-fresh apples from local orchards.", oldPrice: 160 },
  { name: "Ripe Bananas", slug: "bananas", price: 60, category: "fruits", badge: "Fresh", image: "/images/bananas.jpg", desc: "Sweet, ripe bananas — perfect for breakfast or snacking.", oldPrice: null },
  { name: "Sindhri Mangoes", slug: "mangoes", price: 350, category: "fruits", badge: "Sale", image: "/images/mangoes.jpg", desc: "Premium Pakistani Sindhri mangoes — sweet, juicy, and aromatic.", oldPrice: 450 },
  { name: "Fresh Broccoli", slug: "broccoli", price: 90, category: "vegetables", badge: "Fresh", image: "/images/broccoli.jpg", desc: "Nutrient-packed broccoli, harvested fresh every morning.", oldPrice: 120 },
  { name: "Fresh Tomatoes", slug: "tomatoes", price: 80, category: "vegetables", badge: "Organic", image: "/images/tomatoes.jpg", desc: "Vine-ripened tomatoes, rich in flavor and nutrients.", oldPrice: null },
  { name: "Baby Spinach", slug: "spinach", price: 50, category: "vegetables", badge: "Fresh", image: "/images/spinach.jpeg", desc: "Tender baby spinach leaves, washed and ready to eat.", oldPrice: null },
  { name: "Whole Milk 1L", slug: "whole milk", price: 180, category: "dairy", badge: "Dairy", image: "/images/milk.jpg", desc: "Pure, full-cream milk from grass-fed cows. No preservatives.", oldPrice: null },
  { name: "Plain Yogurt 500g", slug: "yogurt", price: 140, category: "dairy", badge: "Dairy", image: "/images/yogurt.jpg", desc: "Creamy, thick yogurt made from fresh farm milk daily.", oldPrice: 170 },
  { name: "Cheddar Cheese 200g", slug: "cheese", price: 420, category: "dairy", badge: "Premium", image: "/images/cheese.jpg", desc: "Aged cheddar with rich, sharp flavor — perfect for cooking.", oldPrice: null },
  { name: "Sourdough Bread", slug: "sourdough bread", price: 220, category: "bakery", badge: "Bakery", image: "/images/sourdough.jpg", desc: "Freshly baked sourdough, crusty outside and soft inside.", oldPrice: 260 },
  { name: "Butter Croissant", slug: "croissant", price: 180, category: "bakery", badge: "Bakery", image: "/images/croissant.jpg", desc: "Flaky, buttery croissants baked fresh every morning.", oldPrice: null },
  { name: "Fresh Orange Juice", slug: "orange juice", price: 150, category: "beverages", badge: "Sale", image: "/images/orrange.jpg", desc: "100% natural squeezed orange juice. No added sugar.", oldPrice: 200 },
  { name: "Organic Green Tea", slug: "green tea", price: 320, category: "beverages", badge: "Organic", image: "/images/tea.jpg", desc: "Premium organic green tea — refreshing and full of antioxidants.", oldPrice: null },
  { name: "Mixed Nuts 250g", slug: "mixed nuts", price: 480, category: "snacks", badge: "Premium", image: "/images/snacks.jpg", desc: "Premium blend of almonds, cashews, walnuts, and pistachios.", oldPrice: null },
  { name: "Granola Bar", slug: "granola bar", price: 95, category: "snacks", badge: "Healthy", image: "/images/granola.jpg", desc: "Wholesome oat granola bar with honey and dried fruits.", oldPrice: 120 },
  { name: "Chicken Breast 1kg", slug: "chicken breast", price: 560, category: "meat", badge: "Fresh", image: "/images/chicken.jpg", desc: "Fresh, boneless chicken breast — halal certified.", oldPrice: null },
  { name: "Frozen Green Peas", slug: "frozen peas", price: 130, category: "frozen", badge: "Frozen", image: "/images/peas.jpg", desc: "Sweet, tender green peas — flash frozen to lock in freshness.", oldPrice: null },
];

export default function Products() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortFilter, setSortFilter] = useState("default");

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setCategory(cat);
  }, [searchParams]);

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

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setPriceFilter("all");
    setSortFilter("default");
  };

  let filtered = allProducts.filter((p) => {
    const matchSearch = p.slug.includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p.category === category;
    let matchPrice = true;
    if (priceFilter === "0-100") matchPrice = p.price < 100;
    else if (priceFilter === "100-200") matchPrice = p.price >= 100 && p.price <= 200;
    else if (priceFilter === "200-400") matchPrice = p.price > 200 && p.price <= 400;
    else if (priceFilter === "400-1000") matchPrice = p.price > 400;
    return matchSearch && matchCategory && matchPrice;
  });

  if (sortFilter === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortFilter === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortFilter === "name-asc") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="section-title">
          <h2>🛍️ All Products</h2>
          <p>Browse our full range of fresh, organic, and locally sourced groceries.</p>
        </div>

        {/* FILTER BAR */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="select-container">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="all">All Categories</option>
              <option value="fruits">🍎 Fruits</option>
              <option value="vegetables">🥦 Vegetables</option>
              <option value="dairy">🥛 Dairy</option>
              <option value="bakery">🍞 Bakery</option>
              <option value="beverages">🧃 Beverages</option>
              <option value="snacks">🍿 Snacks</option>
              <option value="meat">🥩 Meat</option>
              <option value="frozen">🧊 Frozen</option>
            </select>
          </div>

          <div className="select-container">
            <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
              <option value="all">All Prices</option>
              <option value="0-100">Under Rs. 100</option>
              <option value="100-200">Rs. 100 – 200</option>
              <option value="200-400">Rs. 200 – 400</option>
              <option value="400-1000">Rs. 400+</option>
            </select>
          </div>

          <div className="select-container">
            <select value={sortFilter} onChange={(e) => setSortFilter(e.target.value)}>
              <option value="default">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          <button className="border-button sm-button" onClick={resetFilters}>Reset ✕</button>
        </div>

        {/* PRODUCT GRID */}
        {filtered.length === 0 ? (
          <div className="no-results">
            <p>No products found. Try a different search or filter.</p>
          </div>
        ) : (
          <div className="card-container" id="product-grid">
            {filtered.map((p) => (
              <div className="product-card" key={p.slug}>
                <img src={p.image} alt={p.name} />
                <div className="product-info">
                  <span className={`badge${p.badge === "Sale" ? " badge-accent" : ""}`}>{p.badge}</span>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <div>
                    <span className="product-price">Rs. {p.price}</span>
                    {p.oldPrice && <span className="product-old-price"> Rs. {p.oldPrice}</span>}
                  </div>
                </div>
                <button onClick={() => addToCart(p.name, p.price, p.image)}>Add to Cart 🛒</button>
              </div>
            ))}
          </div>
        )}

      </main>

      <Footer />
    </>
  );
}