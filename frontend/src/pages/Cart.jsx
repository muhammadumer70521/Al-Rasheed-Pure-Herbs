import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiShoppingBag, FiArrowLeft } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { API_ORIGIN } from "../api/config";

const API_URL = API_ORIGIN;

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    totalPrice,
    shippingPrice,
    grandTotal,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="order-success" style={{ paddingTop: "8rem" }}>
          <div className="order-success-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p style={{ color: "var(--text-light)", margin: "1rem 0 2rem" }}>
            Add some herbal goodness to your cart!
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Shop Now 🌿
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "3rem 1.5rem 5rem" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "2rem",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <h1 style={{ color: "var(--primary-dark)", fontSize: "2rem" }}>
          Shopping Cart
        </h1>
        <button
          className="btn btn-outline"
          style={{ color: "#e63946", borderColor: "#e63946" }}
          onClick={clearCart}
        >
          <FiTrash2 size={14} /> Clear Cart
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: "2rem",
          alignItems: "start",
        }}
      >
        <div>
          {cartItems.map((item) => {
            const imgSrc = item.images?.[0]
              ? item.images[0].startsWith("http")
                ? item.images[0]
                : `${API_URL}${item.images[0]}`
              : "https://placehold.co/80x80/d8f3dc/1b4332?text=🌿";
            return (
              <div
                key={item._id}
                style={{
                  background: "var(--white)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.5rem",
                  marginBottom: "1rem",
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "center",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <img
                  src={imgSrc}
                  alt={item.name}
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "var(--radius-sm)",
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/90x90/d8f3dc/1b4332?text=🌿";
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, marginBottom: "0.3rem" }}>
                    {item.name}
                  </div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-light)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Rs. {item.price.toLocaleString()} each
                  </div>
                  <div className="cart-item-qty">
                    <button
                      className="qty-btn"
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span className="qty-num">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontFamily: "'Poppins', 'Noto Sans Arabic', sans-serif",
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "var(--primary)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </div>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    style={{
                      background: "none",
                      color: "#e63946",
                      fontSize: "1.1rem",
                      cursor: "pointer",
                    }}
                    aria-label="Remove"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
          <Link
            to="/shop"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--text-light)",
              fontSize: "0.875rem",
              marginTop: "0.5rem",
            }}
          >
            <FiArrowLeft size={14} /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div
          style={{
            background: "var(--white)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem",
            boxShadow: "var(--shadow-md)",
            position: "sticky",
            top: "calc(var(--navbar-h) + 1.5rem)",
          }}
        >
          <h3
            style={{
              fontSize: "1.1rem",
              fontWeight: 700,
              marginBottom: "1.5rem",
              paddingBottom: "0.75rem",
              borderBottom: "1px solid var(--border)",
            }}
          >
            Order Summary
          </h3>
          <div className="cart-totals">
            <div className="cart-total-row">
              <span>
                Subtotal ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)
              </span>
              <span>Rs. {totalPrice.toLocaleString()}</span>
            </div>
            <div className="cart-total-row">
              <span>Shipping</span>
              <span className={shippingPrice === 0 ? "free" : ""}>
                {shippingPrice === 0 ? "FREE 🎉" : `Rs. ${shippingPrice}`}
              </span>
            </div>
            <div className="cart-total-row grand">
              <span>Total</span>
              <span>Rs. {grandTotal.toLocaleString()}</span>
            </div>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="btn btn-primary btn-full btn-lg"
            id="cart-checkout-btn"
          >
            <FiShoppingBag size={18} /> Proceed to Checkout
          </button>
          <div
            style={{
              fontSize: "0.78rem",
              color: "var(--text-light)",
              textAlign: "center",
              marginTop: "1rem",
            }}
          >
            💳 Cash on Delivery available • Secure checkout
          </div>
        </div>
      </div>
    </div>
  );
}
