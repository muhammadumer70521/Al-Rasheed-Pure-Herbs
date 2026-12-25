import { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiStar } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { API_ORIGIN } from "../api/config";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 800);
  };

  const imageUrl = product.images?.[0]
    ? product.images[0].startsWith("http")
      ? product.images[0]
      : `${API_ORIGIN}${product.images[0]}`
    : "https://placehold.co/400x400/d8f3dc/1b4332?text=🌿+Herb";

  const badgeClass =
    product.badge === "Best Seller"
      ? "best-seller"
      : product.badge === "New"
        ? "new"
        : "sale";

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-img-wrap">
        {product.badge && (
          <span className={`product-badge ${badgeClass}`}>{product.badge}</span>
        )}
        <img
          src={imageUrl}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://placehold.co/400x400/d8f3dc/1b4332?text=🌿";
          }}
        />
        <button
          className="product-wishlist"
          onClick={(e) => e.preventDefault()}
          aria-label="Wishlist"
        >
          <FiHeart size={15} />
        </button>
      </div>
      <div className="product-body">
        {product.category?.name && (
          <div className="product-category-tag">{product.category.name}</div>
        )}
        <div className="product-name">{product.name}</div>
        <div className="product-rating">
          <span className="stars">
            {"★".repeat(Math.round(product.rating || 4))}
            {"☆".repeat(5 - Math.round(product.rating || 4))}
          </span>
          <span className="rating-count">({product.numReviews || 0})</span>
        </div>
        <div className="product-footer">
          <div className="product-price">
            <span>Rs. </span>
            {product.price.toLocaleString()}
          </div>
          <button
            className={`add-to-cart-btn ${adding ? "loading" : ""}`}
            onClick={handleAdd}
            disabled={product.stock === 0}
            id={`add-to-cart-${product._id}`}
          >
            <FiShoppingCart size={13} />
            {product.stock === 0
              ? "Out of Stock"
              : adding
                ? "Adding..."
                : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
}
