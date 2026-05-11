import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

const DELIVERY_FEE = 99;

interface CartItem {
  name: string;
  price: number;
  image: string;
  qty: number;
}

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoAlert, setPromoAlert] = useState("");
  const [promoAlertType, setPromoAlertType] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("freshmart-cart") || "[]");
    setCart(stored);
  }, []);

  const saveCart = (updatedCart: CartItem[]) => {
    localStorage.setItem("freshmart-cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
    window.dispatchEvent(new Event("cartUpdated"));
  };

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

  const changeQty = (index: number, delta: number) => {
    const updated = [...cart];
    updated[index].qty += delta;
    if (updated[index].qty <= 0) updated.splice(index, 1);
    saveCart(updated);
  };

  const removeItem = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    saveCart(updated);
    showAlert("🗑️ Item removed from cart.", "error");
  };

  const clearCart = () => {
    saveCart([]);
    setPromoApplied(false);
    showAlert("🗑️ Cart cleared!", "error");
  };

  const applyPromo = () => {
    setPromoAlert("");
    if (promoApplied) {
      setPromoAlert("⚠️ Promo code already applied.");
      setPromoAlertType("error");
      return;
    }
    if (promoInput.trim().toUpperCase() === "FRESH20") {
      setPromoApplied(true);
      setPromoAlert("✅ Promo FRESH20 applied! 20% off.");
      setPromoAlertType("success");
    } else {
      setPromoAlert("❌ Invalid promo code. Try FRESH20.");
      setPromoAlertType("error");
    }
  };

  const checkout = () => {
    if (cart.length === 0) {
      showAlert("⚠️ Your cart is empty!", "error");
      return;
    }
    showAlert("✅ Order placed successfully! Thank you for shopping at FreshMart.", "success");
    setTimeout(() => {
      saveCart([]);
      setPromoApplied(false);
    }, 2000);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal + DELIVERY_FEE - discount;

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="section-title">
          <h2>🛒 My Cart</h2>
          <p>Review your items and proceed to checkout when ready.</p>
        </div>

        {/* EMPTY CART */}
        {cart.length === 0 ? (
          <div className="no-results">
            <h3>🛒 Your cart is empty!</h3>
            <p>Looks like you haven't added anything yet. Start shopping now!</p>
            <button className="lg-button" onClick={() => navigate("/products")}>
              Browse Products
            </button>
          </div>
        ) : (
          <div className="cart-layout">

            {/* CART ITEMS */}
            <div className="cart-list">
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="product-price">Rs. {item.price}</p>
                    <div className="qty-controls">
                      <button onClick={() => changeQty(index, -1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => changeQty(index, 1)}>+</button>
                    </div>
                    <p>Item Total: <strong>Rs. {item.price * item.qty}</strong></p>
                  </div>
                  <button className="border-button sm-button" onClick={() => removeItem(index)}>
                    🗑️ Remove
                  </button>
                </div>
              ))}
            </div>

            {/* ORDER SUMMARY */}
            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <p>Subtotal</p>
                <span>Rs. {subtotal}</span>
              </div>
              <div className="summary-row">
                <p>Delivery Fee</p>
                <span>Rs. {DELIVERY_FEE}</span>
              </div>
              <div className="summary-row">
                <p>Discount</p>
                <span>− Rs. {discount}</span>
              </div>
              <div className="summary-row">
                <p><strong>Total</strong></p>
                <span><strong>Rs. {total}</strong></span>
              </div>

              <input
                type="text"
                placeholder="Enter promo code..."
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              <button className="border-button" onClick={applyPromo}>
                Apply Promo Code
              </button>

              {promoAlert && (
                <div className={`alert alert-${promoAlertType}`}>{promoAlert}</div>
              )}

              <button className="lg-button" onClick={checkout}>
                Proceed to Checkout →
              </button>

              <button className="border-button" onClick={clearCart}>
                🗑️ Clear Cart
              </button>

              <a href="/products" className="link-button">← Continue Shopping</a>
            </div>

          </div>
        )}

      </main>

      <Footer />
    </>
  );
}