import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FiShoppingCart, FiArrowLeft, FiShare2 } from "react-icons/fi";
import axios from "../api/axiosInstance";
import { useCart } from "../context/CartContext";
import { API_ORIGIN } from "../api/config";
import ProductCard from "../components/ProductCard";

const API_URL = API_ORIGIN;

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setLoading(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    axios
      .get(`/products/${id}`)
      .then((r) => {
        setProduct(r.data);
        document.title = `${r.data.name} — Al Rasheed Pure Herbs`;
        if (r.data.category?._id) {
          axios
            .get(`/products?category=${r.data.category._id}&limit=4`)
            .then((rel) => {
              setRelated(rel.data.products?.filter((p) => p._id !== id) || []);
            });
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(product, qty);
    setTimeout(() => setAdding(false), 800);
  };

  if (loading)
    return (
      <div className="loader-wrap">
        <div className="loader" />
      </div>
    );
  if (!product)
    return (
      <div
        className="container"
        style={{ padding: "5rem", textAlign: "center" }}
      >
        Product not found
      </div>
    );

  const images = product.images?.length > 0 ? product.images : [""];
  const imgSrc = (img) =>
    img
      ? img.startsWith("http")
        ? img
        : `${API_URL}${img}`
      : "https://placehold.co/600x600/d8f3dc/1b4332?text=🌿";

  return (
    <>
      <div className="container">
        <div style={{ padding: "1.5rem 0" }}>
          <Link
            to="/shop"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              color: "var(--text-light)",
              fontSize: "0.875rem",
              transition: "var(--transition)",
            }}
            className="back-link"
          >
            <FiArrowLeft size={15} /> Back to Shop
          </Link>
        </div>

        <div className="product-detail">
          <div className="product-detail-grid">
            {/* Images */}
            <div className="product-images">
              <div className="product-main-img">
                <img
                  src={imgSrc(images[activeImg])}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src =
                      "https://placehold.co/600x600/d8f3dc/1b4332?text=🌿";
                  }}
                />
              </div>
              {images.length > 1 && (
                <div className="product-thumbs">
                  {images.map((img, i) => (
                    <div
                      key={i}
                      className={`product-thumb ${activeImg === i ? "active" : ""}`}
                      onClick={() => setActiveImg(i)}
                    >
                      <img
                        src={imgSrc(img)}
                        alt=""
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/72x72/d8f3dc/1b4332?text=🌿";
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              {product.badge && (
                <div className="product-info-badge">
                  <span
                    className={`product-badge ${product.badge === "Best Seller" ? "best-seller" : "new"}`}
                  >
                    {product.badge}
                  </span>
                </div>
              )}
              {product.category?.name && (
                <div
                  className="product-category-tag"
                  style={{ marginBottom: "0.5rem" }}
                >
                  {product.category.name}
                </div>
              )}
              <h1 className="product-info-name">{product.name}</h1>

              <div className="product-info-rating">
                <span className="stars" style={{ fontSize: "1rem" }}>
                  {"★".repeat(Math.round(product.rating || 4))}
                  {"☆".repeat(5 - Math.round(product.rating || 4))}
                </span>
                <span
                  style={{ fontSize: "0.875rem", color: "var(--text-light)" }}
                >
                  ({product.numReviews || 0} reviews)
                </span>
              </div>

              <div className="product-info-price">
                <span
                  style={{
                    fontSize: "1rem",
                    fontWeight: 500,
                    fontFamily: "Inter",
                    color: "var(--text-medium)",
                  }}
                >
                  Rs.{" "}
                </span>
                {product.price.toLocaleString()}
              </div>
              <div className="product-info-weight">
                Weight / Size: {product.weight}
              </div>
              <p className="product-info-desc" style={{ whiteSpace: "pre-line" }}>{product.description}</p>

              {product.benefits?.length > 0 && (
                <>
                  <h4
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "var(--text-dark)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Key Benefits
                  </h4>
                  <ul className="benefits-list">
                    {product.benefits.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="qty-selector">
                <label>Quantity:</label>
                <div className="qty-control">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))}>
                    −
                  </button>
                  <input
                    type="number"
                    value={qty}
                    onChange={(e) =>
                      setQty(
                        Math.max(1, Math.min(product.stock, +e.target.value)),
                      )
                    }
                    min={1}
                    max={product.stock}
                  />
                  <button
                    onClick={() =>
                      setQty((q) => Math.min(product.stock, q + 1))
                    }
                  >
                    +
                  </button>
                </div>
                <span
                  style={{
                    fontSize: "0.8rem",
                    color: product.stock > 0 ? "var(--primary)" : "#e63946",
                  }}
                >
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of Stock"}
                </span>
              </div>

              <div
                style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
              >
                <button
                  className={`btn btn-primary btn-lg ${adding ? "loading" : ""}`}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0 || adding}
                  id="product-add-to-cart"
                >
                  <FiShoppingCart size={18} />
                  {adding ? "Adding to Cart..." : "Add to Cart"}
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() =>
                    navigator.share?.({
                      title: product.name,
                      url: window.location.href,
                    })
                  }
                >
                  <FiShare2 size={16} /> Share
                </button>
              </div>

              {/* Tabs */}
              <div className="info-tabs">
                <div className="tab-buttons">
                  {[
                    ["description", "Description"],
                    ["usage", "How to Use"],
                    ["ingredients", "Ingredients"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      className={`tab-btn ${activeTab === key ? "active" : ""}`}
                      onClick={() => setActiveTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-medium)",
                    lineHeight: "1.85",
                    whiteSpace: "pre-line",
                  }}
                >
                  {activeTab === "description" && product.description}
                  {activeTab === "usage" &&
                    (product.usage || "Usage instructions not available.")}
                  {activeTab === "ingredients" &&
                    (product.ingredients ||
                      "Ingredient details not available.")}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section style={{ paddingBottom: "5rem" }}>
            <h2 className="section-title">Related Products</h2>
            <div className="products-grid">
              {related.slice(0, 4).map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
