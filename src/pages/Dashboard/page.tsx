import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

const initialStock = [
  { id: 1, name: "Fresh Red Apples", category: "Fruits", price: "Rs. 120/kg", stock: "85 kg", status: "in-stock" },
  { id: 2, name: "Ripe Bananas", category: "Fruits", price: "Rs. 60/dozen", stock: "120 dozen", status: "in-stock" },
  { id: 3, name: "Sindhri Mangoes", category: "Fruits", price: "Rs. 350/kg", stock: "12 kg", status: "low-stock" },
  { id: 4, name: "Fresh Broccoli", category: "Vegetables", price: "Rs. 90/bunch", stock: "60 bunches", status: "in-stock" },
  { id: 5, name: "Fresh Tomatoes", category: "Vegetables", price: "Rs. 80/kg", stock: "0 kg", status: "out-stock" },
  { id: 6, name: "Baby Spinach", category: "Vegetables", price: "Rs. 50/bundle", stock: "45 bundles", status: "in-stock" },
  { id: 7, name: "Whole Milk 1L", category: "Dairy", price: "Rs. 180/L", stock: "200 L", status: "in-stock" },
  { id: 8, name: "Plain Yogurt 500g", category: "Dairy", price: "Rs. 140/500g", stock: "8 units", status: "low-stock" },
  { id: 9, name: "Cheddar Cheese 200g", category: "Dairy", price: "Rs. 420/200g", stock: "35 units", status: "in-stock" },
  { id: 10, name: "Sourdough Bread", category: "Bakery", price: "Rs. 220/loaf", stock: "25 loaves", status: "in-stock" },
  { id: 11, name: "Butter Croissant", category: "Bakery", price: "Rs. 180/pack", stock: "0 packs", status: "out-stock" },
  { id: 12, name: "Fresh Orange Juice", category: "Beverages", price: "Rs. 150/L", stock: "90 L", status: "in-stock" },
  { id: 13, name: "Organic Green Tea", category: "Beverages", price: "Rs. 320/50 bags", stock: "50 packs", status: "in-stock" },
  { id: 14, name: "Mixed Nuts 250g", category: "Snacks", price: "Rs. 480/250g", stock: "5 units", status: "low-stock" },
  { id: 15, name: "Granola Bar", category: "Snacks", price: "Rs. 95/bar", stock: "150 bars", status: "in-stock" },
  { id: 16, name: "Chicken Breast 1kg", category: "Meat", price: "Rs. 560/kg", stock: "40 kg", status: "in-stock" },
  { id: 17, name: "Frozen Green Peas", category: "Frozen", price: "Rs. 130/500g", stock: "70 units", status: "in-stock" },
];

const chartData = [
  { label: "Fruits", width: "72%" },
  { label: "Vegetables", width: "55%" },
  { label: "Dairy", width: "85%" },
  { label: "Bakery", width: "40%" },
  { label: "Beverages", width: "90%" },
  { label: "Snacks", width: "60%" },
  { label: "Meat", width: "80%" },
  { label: "Frozen", width: "70%" },
];

const recentOrders = [
  { id: "#FM-1024", items: "Apples, Milk, Bread", total: "Rs. 520", date: "05 May 2025", status: "Delivered", statusClass: "in-stock" },
  { id: "#FM-1023", items: "Mangoes, Yogurt", total: "Rs. 490", date: "02 May 2025", status: "Delivered", statusClass: "in-stock" },
  { id: "#FM-1022", items: "Chicken, Spinach", total: "Rs. 690", date: "28 Apr 2025", status: "Processing", statusClass: "low-stock" },
  { id: "#FM-1021", items: "Green Tea, Nuts", total: "Rs. 800", date: "25 Apr 2025", status: "Delivered", statusClass: "in-stock" },
  { id: "#FM-1020", items: "Cheese, Croissant", total: "Rs. 600", date: "20 Apr 2025", status: "Cancelled", statusClass: "out-stock" },
];

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  // Insert form
  const [insName, setInsName] = useState("");
  const [insCategory, setInsCategory] = useState("");
  const [insPrice, setInsPrice] = useState("");
  const [insQty, setInsQty] = useState("");
  const [insDesc, setInsDesc] = useState("");

  // Update form
  const [updProduct, setUpdProduct] = useState("");
  const [updPrice, setUpdPrice] = useState("");
  const [updQty, setUpdQty] = useState("");
  const [updDesc, setUpdDesc] = useState("");

  // Delete form
  const [delProduct, setDelProduct] = useState("");

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("freshmart-cart") || "[]");
    const total = cart.reduce((sum: number, item: any) => sum + item.qty, 0);
    setCartCount(total);
  }, []);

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

  const showSection = (id: string) => {
    setActiveSection(id);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const insertStock = () => {
    if (!insName || !insCategory || !insPrice || !insQty) {
      showAlert("⚠️ Please fill in all fields.", "error");
      return;
    }
    showAlert(`✅ ${insName} added to inventory!`, "success");
    setInsName(""); setInsCategory(""); setInsPrice(""); setInsQty(""); setInsDesc("");
  };

  const updateStock = () => {
    if (!updProduct) {
      showAlert("⚠️ Please select a product.", "error");
      return;
    }
    showAlert(`✅ ${updProduct} updated successfully!`, "success");
    setUpdProduct(""); setUpdPrice(""); setUpdQty(""); setUpdDesc("");
  };

  const confirmDelete = () => {
    if (!delProduct) {
      showAlert("⚠️ Please select a product to delete.", "error");
      return;
    }
    showAlert(`🗑️ ${delProduct} deleted from inventory!`, "error");
    setDelProduct("");
  };

  const productNames = initialStock.map((p) => p.name);

  return (
    <>
      <Navbar />

      <main className="page">

        {/* WELCOME */}
        <div className="section-title">
          <h2>📊 Dashboard</h2>
          <p>Manage your FreshMart inventory, orders, and store activity.</p>
        </div>

        {/* STAT CARDS */}
        <div className="card-container">
          <div className="stat-card"><span>📦</span><h3>17</h3><p>Total Products</p></div>
          <div className="stat-card"><span>✅</span><h3>13</h3><p>In Stock</p></div>
          <div className="stat-card"><span>⚠️</span><h3>3</h3><p>Low Stock</p></div>
          <div className="stat-card"><span>❌</span><h3>2</h3><p>Out of Stock</p></div>
          <div className="stat-card"><span>🛒</span><h3>{cartCount}</h3><p>Items in Cart</p></div>
          <div className="stat-card"><span>📋</span><h3>12</h3><p>Total Orders</p></div>
        </div>

        {/* CRUD ACTION CARDS */}
        <div className="section-title">
          <h2>🗂️ Stock Management</h2>
          <p>Perform all stock operations from here.</p>
        </div>
        <div className="card-container">
          <div className="card" onClick={() => showSection("view-stock")} style={{ cursor: "pointer" }}>
            <span>👁️</span><h3>View All Stock</h3><p>Browse and review the complete product inventory.</p>
          </div>
          <div className="card" onClick={() => showSection("insert-stock")} style={{ cursor: "pointer" }}>
            <span>➕</span><h3>Insert New Stock</h3><p>Add a new product to the FreshMart inventory.</p>
          </div>
          <div className="card" onClick={() => showSection("update-stock")} style={{ cursor: "pointer" }}>
            <span>✏️</span><h3>Update Stock</h3><p>Edit existing product details, price, or quantity.</p>
          </div>
          <div className="card" onClick={() => showSection("delete-stock")} style={{ cursor: "pointer" }}>
            <span>🗑️</span><h3>Delete Stock</h3><p>Remove a product permanently from the inventory.</p>
          </div>
        </div>

        {/* VIEW ALL STOCK */}
        {activeSection === "view-stock" && (
          <div id="view-stock" className="dash-section">
            <div className="section-title">
              <h2>📋 All Stock</h2>
              <p>Complete inventory list of all FreshMart products.</p>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>#</th><th>Product</th><th>Category</th>
                    <th>Price</th><th>Stock</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {initialStock.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.category}</td>
                      <td>{item.price}</td>
                      <td>{item.stock}</td>
                      <td>
                        <span className={item.status}>
                          {item.status === "in-stock" ? "In Stock" : item.status === "low-stock" ? "Low Stock" : "Out of Stock"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INSERT STOCK */}
        {activeSection === "insert-stock" && (
          <div id="insert-stock" className="dash-section">
            <div className="section-title">
              <h2>➕ Insert New Stock</h2>
              <p>Fill in the details to add a new product to the inventory.</p>
            </div>
            <div className="form-container">
              <div><label>Product Name</label><input type="text" placeholder="e.g. Fresh Strawberries" value={insName} onChange={(e) => setInsName(e.target.value)} /></div>
              <div>
                <label>Category</label>
                <select value={insCategory} onChange={(e) => setInsCategory(e.target.value)}>
                  <option value="">Select Category</option>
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
              <div><label>Price (Rs.)</label><input type="number" placeholder="e.g. 250" value={insPrice} onChange={(e) => setInsPrice(e.target.value)} /></div>
              <div><label>Stock Quantity</label><input type="text" placeholder="e.g. 50 kg" value={insQty} onChange={(e) => setInsQty(e.target.value)} /></div>
              <div><label>Description</label><textarea placeholder="Short product description..." value={insDesc} onChange={(e) => setInsDesc(e.target.value)}></textarea></div>
              <button onClick={insertStock}>➕ Add Product</button>
            </div>
          </div>
        )}

        {/* UPDATE STOCK */}
        {activeSection === "update-stock" && (
          <div id="update-stock" className="dash-section">
            <div className="section-title">
              <h2>✏️ Update Stock</h2>
              <p>Select a product and update its details.</p>
            </div>
            <div className="form-container">
              <div>
                <label>Select Product</label>
                <select value={updProduct} onChange={(e) => setUpdProduct(e.target.value)}>
                  <option value="">Select Product</option>
                  {productNames.map((name) => (<option key={name}>{name}</option>))}
                </select>
              </div>
              <div><label>New Price (Rs.)</label><input type="number" placeholder="e.g. 200" value={updPrice} onChange={(e) => setUpdPrice(e.target.value)} /></div>
              <div><label>New Stock Quantity</label><input type="text" placeholder="e.g. 100 kg" value={updQty} onChange={(e) => setUpdQty(e.target.value)} /></div>
              <div><label>New Description</label><textarea placeholder="Updated description..." value={updDesc} onChange={(e) => setUpdDesc(e.target.value)}></textarea></div>
              <button onClick={updateStock}>✏️ Update Product</button>
            </div>
          </div>
        )}

        {/* DELETE STOCK */}
        {activeSection === "delete-stock" && (
          <div id="delete-stock" className="dash-section">
            <div className="section-title">
              <h2>🗑️ Delete Stock</h2>
              <p>Select a product to permanently remove from inventory.</p>
            </div>
            <div className="form-container">
              <div>
                <label>Select Product to Delete</label>
                <select value={delProduct} onChange={(e) => setDelProduct(e.target.value)}>
                  <option value="">Select Product</option>
                  {productNames.map((name) => (<option key={name}>{name}</option>))}
                </select>
              </div>
              <button className="border-button" onClick={confirmDelete}>🗑️ Delete Product</button>
            </div>
          </div>
        )}

        {/* CHART */}
        <div className="section-title">
          <h2>📈 Stock by Category</h2>
          <p>Visual overview of stock levels across all categories.</p>
        </div>
        <div className="chart-wrapper">
          {chartData.map((item) => (
            <div className="chart-row" key={item.label}>
              <p>{item.label}</p>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: item.width }}>{item.width}</div>
              </div>
            </div>
          ))}
        </div>

        {/* QUICK LINKS */}
        <div className="section-title">
          <h2>⚡ Quick Links</h2>
          <p>Navigate to important sections quickly.</p>
        </div>
        <div className="card-container">
          <div className="card" onClick={() => navigate("/products")} style={{ cursor: "pointer" }}><span>🛍️</span><h3>All Products</h3><p>Browse the full product listing page.</p></div>
          <div className="card" onClick={() => navigate("/cart")} style={{ cursor: "pointer" }}><span>🛒</span><h3>View Cart</h3><p>Check current cart and proceed to checkout.</p></div>
          <div className="card" onClick={() => navigate("/products?category=fruits")} style={{ cursor: "pointer" }}><span>🍎</span><h3>Fruits</h3><p>View all fruit products in inventory.</p></div>
          <div className="card" onClick={() => navigate("/products?category=vegetables")} style={{ cursor: "pointer" }}><span>🥦</span><h3>Vegetables</h3><p>View all vegetable products in inventory.</p></div>
          <div className="card" onClick={() => navigate("/products?category=dairy")} style={{ cursor: "pointer" }}><span>🥛</span><h3>Dairy</h3><p>View all dairy products in inventory.</p></div>
          <div className="card" onClick={() => navigate("/products?category=meat")} style={{ cursor: "pointer" }}><span>🥩</span><h3>Meat</h3><p>View all meat products in inventory.</p></div>
        </div>

        {/* RECENT ORDERS */}
        <div className="section-title">
          <h2>🕐 Recent Orders</h2>
          <p>Latest customer orders at FreshMart.</p>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr><th>Order #</th><th>Items</th><th>Total</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.items}</td>
                  <td>{order.total}</td>
                  <td>{order.date}</td>
                  <td><span className={order.statusClass}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>

      <Footer />
    </>
  );
}