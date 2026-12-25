import { FiX, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { API_ORIGIN } from "../api/config";

export default function CartSidebar() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    shippingPrice,
    grandTotal,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
      <div className="cart-sidebar">
        <div className="cart-header">
          <h3>🛒 My Cart ({cartItems.length})</h3>
          <button
            className="cart-close"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Discover our natural herbal products</p>
              <Link
                to="/shop"
                className="btn btn-primary btn-sm"
                onClick={() => setIsCartOpen(false)}
              >
                Shop Now 🌿
              </Link>
            </div>
          ) : (
            cartItems.map((item) => {
              const imgSrc = item.images?.[0]
                ? item.images[0].startsWith("http")
                  ? item.images[0]
                  : `${API_ORIGIN}${item.images[0]}`
                : "https://placehold.co/70x70/d8f3dc/1b4332?text=🌿";
              return (
                <div key={item._id} className="cart-item">
                  <img
                    src={imgSrc}
                    alt={item.name}
                    className="cart-item-img"
                    onError={(e) => {
                      e.target.src =
                        "https://placehold.co/70x70/d8f3dc/1b4332?text=🌿";
                    }}
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">
                      Rs. {(item.price * item.quantity).toLocaleString()}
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
                  <button
                    className="cart-item-remove"
                    onClick={() => removeFromCart(item._id)}
                    aria-label="Remove item"
                  >
                    ✕
                  </button>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-totals">
              <div className="cart-total-row">
                <span>Subtotal</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="cart-total-row">
                <span>Shipping</span>
                <span className={shippingPrice === 0 ? "free" : ""}>
                  {shippingPrice === 0 ? "FREE 🎉" : `Rs. ${shippingPrice}`}
                </span>
              </div>
              {shippingPrice > 0 && (
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--primary)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Add Rs. {(2000 - totalPrice).toLocaleString()} more for free
                  shipping!
                </div>
              )}
              <div className="cart-total-row grand">
                <span>Total</span>
                <span>Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="btn btn-primary btn-full"
              onClick={() => setIsCartOpen(false)}
              id="checkout-btn"
            >
              <FiShoppingBag size={16} /> Proceed to Checkout
            </Link>
            <Link
              to="/cart"
              className="btn btn-outline btn-full"
              style={{ marginTop: "0.5rem" }}
              onClick={() => setIsCartOpen(false)}
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
