import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiTruck } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { API_ORIGIN } from "../api/config";
import { useAuth } from "../context/AuthContext";
import axios from "../api/axiosInstance";
import toast from "react-hot-toast";

const API_URL = API_ORIGIN;

export default function Checkout() {
  const { cartItems, totalPrice, shippingPrice, grandTotal, clearCart } =
    useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    street: "",
    city: "",
    province: "",
    note: "",
    guestEmail: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      toast.error("Please login first to place an order.");
      navigate("/login?redirect=/checkout", { replace: true });
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      toast.error("Cart is empty!");
      return;
    }
    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map((i) => ({
          product: i._id,
          name: i.name,
          image: i.images?.[0] || "",
          price: i.price,
          quantity: i.quantity,
        })),
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          street: form.street,
          city: form.city,
          province: form.province,
        },
        paymentMethod: "COD",
        guestInfo: !user
          ? { name: form.fullName, email: form.guestEmail, phone: form.phone }
          : null,
        note: form.note,
        itemsPrice: totalPrice,
        shippingPrice,
        totalPrice: grandTotal,
      };
      const { data } = await axios.post("/orders", orderData);
      clearCart();
      navigate(`/order-success/${data._id}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to place order. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div
        className="container"
        style={{ padding: "5rem", textAlign: "center" }}
      >
        <h2>Your cart is empty</h2>
        <Link
          to="/shop"
          className="btn btn-primary btn-lg"
          style={{ marginTop: "1.5rem" }}
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "3rem 1.5rem 5rem" }}>
      <h1 style={{ color: "var(--primary-dark)", marginBottom: "2rem" }}>
        Checkout
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="checkout-grid">
          <div>
            {/* Shipping */}
            <div className="checkout-section">
              <div className="checkout-section-title">
                📍 Shipping Information
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                {[
                  ["fullName", "Full Name", "text", true],
                  ["phone", "Phone Number", "tel", true],
                  ["street", "Street Address", "text", true],
                  ["city", "City", "text", true],
                  ["province", "Province", "text", true],
                ].map(([name, label, type, req]) => (
                  <div
                    key={name}
                    className="form-group"
                    style={{
                      gridColumn:
                        name === "street" || name === "note"
                          ? "span 2"
                          : "span 1",
                    }}
                  >
                    <label className="form-label">
                      {label} {req && <span style={{ color: "red" }}>*</span>}
                    </label>
                    <input
                      name={name}
                      type={type}
                      value={form[name]}
                      onChange={handleChange}
                      required={req}
                      className="form-input"
                      placeholder={label}
                    />
                  </div>
                ))}
                {!user && (
                  <div className="form-group" style={{ gridColumn: "span 2" }}>
                    <label className="form-label">
                      Email (for order updates)
                    </label>
                    <input
                      name="guestEmail"
                      type="email"
                      value={form.guestEmail}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="your@email.com"
                    />
                  </div>
                )}
                <div className="form-group" style={{ gridColumn: "span 2" }}>
                  <label className="form-label">Order Note (optional)</label>
                  <textarea
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    className="form-input"
                    rows={3}
                    placeholder="Any special instructions..."
                    style={{ resize: "vertical" }}
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="checkout-section">
              <div className="checkout-section-title">💳 Payment Method</div>
              <div className="cod-badge">
                <div className="cod-badge-icon">💵</div>
                <div>
                  <div className="cod-badge-text">Cash on Delivery (COD)</div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-medium)",
                      marginTop: "0.2rem",
                    }}
                  >
                    Pay when your order arrives at your doorstep
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  background: "var(--beige)",
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.85rem",
                  color: "var(--text-medium)",
                }}
              >
                <FiTruck size={18} color="var(--primary)" />
                Estimated delivery: 3-5 business days
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div
              className="checkout-section"
              style={{
                position: "sticky",
                top: "calc(var(--navbar-h) + 1.5rem)",
              }}
            >
              <div className="checkout-section-title">🛒 Order Summary</div>
              {cartItems.map((item) => {
                const imgSrc = item.images?.[0]
                  ? item.images[0].startsWith("http")
                    ? item.images[0]
                    : `${API_URL}${item.images[0]}`
                  : "https://placehold.co/56x56/d8f3dc/1b4332?text=🌿";
                return (
                  <div key={item._id} className="order-summary-item">
                    <img
                      src={imgSrc}
                      alt={item.name}
                      className="order-summary-img"
                      onError={(e) => {
                        e.target.src =
                          "https://placehold.co/56x56/d8f3dc/1b4332?text=🌿";
                      }}
                    />
                    <div className="order-summary-name">
                      {item.name}{" "}
                      <span style={{ color: "var(--text-light)" }}>
                        ×{item.quantity}
                      </span>
                    </div>
                    <div className="order-summary-price">
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                );
              })}
              <div
                style={{
                  borderTop: "1px dashed var(--border)",
                  paddingTop: "1rem",
                  marginTop: "0.5rem",
                }}
              >
                <div className="cart-total-row">
                  <span>Subtotal</span>
                  <span>Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <div className="cart-total-row">
                  <span>Shipping</span>
                  <span className={shippingPrice === 0 ? "free" : ""}>
                    {shippingPrice === 0 ? "FREE" : ` Rs. ${shippingPrice}`}
                  </span>
                </div>
                <div className="cart-total-row grand">
                  <span>Total</span>
                  <span>Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>
              <button
                type="submit"
                className="btn btn-primary btn-full btn-lg"
                disabled={loading}
                id="place-order-btn"
                style={{ marginTop: "1rem" }}
              >
                {loading ? "⏳ Placing Order..." : "✅ Place Order (COD)"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
