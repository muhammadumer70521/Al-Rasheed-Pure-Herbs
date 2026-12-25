import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiPhone,
} from "react-icons/fi";
import { GiHerbsBundle } from "react-icons/gi";
import { FaLeaf } from "react-icons/fa";
import axios from "../api/axiosInstance";
import { API_ORIGIN } from "../api/config";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

const MARQUEE_ITEMS = [
  "🌿 100% Natural & Organic",
  "🚚 Free Delivery over Rs. 2000",
  "✅ Lab Tested Products",
  "🌱 Ethically Sourced",
  "💚 No Chemicals",
  "🏆 10+ Years Experience",
  "📦 Secure Packaging",
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Al Rasheed Pure Herbs — Nature's Healing Power";
    Promise.all([
      axios.get("/categories"),
      axios.get("/products?featured=true&limit=8"),
    ])
      .then(([cats, prods]) => {
        setCategories(cats.data.slice(0, 4));
        setFeatured(prods.data.products || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* ===== MARQUEE ===== */}
      <div className="marquee-banner">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div
          className="hero-bg"
          style={{
            backgroundImage: `url(${API_ORIGIN}/uploads/hero-banner.jpg)`,
          }}
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-tag">
            <FaLeaf size={14} /> Pure &amp; Organic Certified
          </div>
          <h1 className="hero-title">
            Discover Nature's
            <br />
            <span>Healing Power.</span>
            <br />
            Pure &amp; Organic Herbs
            <br />
            Delivered to Your Doorstep.
          </h1>
          <p className="hero-desc">
            From the mountains to your home — 100% natural, lab-tested herbal
            products for your health and wellness.
          </p>
          <div className="hero-actions">
            <Link
              to="/shop"
              className="btn btn-white btn-lg"
              id="hero-shop-btn"
            >
              Shop Now <FiArrowRight size={18} />
            </Link>
            <Link
              to="/about"
              className="btn btn-outline btn-lg"
              style={{ borderColor: "rgba(255,255,255,0.5)", color: "white" }}
            >
              Our Story
            </Link>
          </div>
          <div className="hero-stats">
            {[
              ["500+", "Products"],
              ["10K+", "Happy Customers"],
              ["10+", "Years Experience"],
              ["100%", "Natural"],
            ].map(([num, label]) => (
              <div key={label} className="hero-stat">
                <div className="hero-stat-number">{num}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          {loading ? (
            <div className="loader-wrap">
              <div className="loader" />
            </div>
          ) : (
            <div className="categories-grid">
              {categories.map((cat) => (
                <CategoryCard key={cat._id} category={cat} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== FEATURES STRIP ===== */}
      <div className="features-strip">
        <div className="container">
          <div className="features-grid">
            {[
              {
                icon: <FiTruck size={22} />,
                title: "Free Delivery",
                desc: "On orders over Rs. 2,000",
              },
              {
                icon: <FiShield size={22} />,
                title: "100% Authentic",
                desc: "Lab tested & certified pure",
              },
              {
                icon: <FaLeaf size={22} />,
                title: "Organic Sourced",
                desc: "Ethically harvested herbs",
              },
              {
                icon: <FiPhone size={22} />,
                title: "24/7 Support",
                desc: "Always here to help you",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="feature-item">
                <div className="feature-icon">{icon}</div>
                <div className="feature-title">{title}</div>
                <div className="feature-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          {loading ? (
            <div className="loader-wrap">
              <div className="loader" />
            </div>
          ) : featured.length > 0 ? (
            <div className="products-grid">
              {featured.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "3rem",
                color: "var(--text-light)",
              }}
            >
              No products found. Please run the seeder.
            </div>
          )}
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link
              to="/shop"
              className="btn btn-primary btn-lg"
              id="view-all-btn"
            >
              View All Products <FiArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {[
              {
                name: "Ahmed Khan",
                city: "Lahore",
                text: "I've been using Al Rasheed's Kalonji Oil for 3 months and my immunity has improved drastically. Totally authentic and pure product!",
                initial: "AK",
                rating: 5,
              },
              {
                name: "Fatima Malik",
                city: "Karachi",
                text: "The Ashwagandha Powder is amazing! I sleep much better now and feel less stressed. Will definitely order again.",
                initial: "FM",
                rating: 5,
              },
              {
                name: "Muhammad Ali",
                city: "Islamabad",
                text: "Great quality herbs at reasonable prices. The packaging is secure and delivery was on time. Highly recommended!",
                initial: "MA",
                rating: 5,
              },
            ].map(({ name, city, text, initial, rating }) => (
              <div key={name} className="testimonial-card">
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{initial}</div>
                  <div>
                    <div className="testimonial-name">{name}</div>
                    <div className="testimonial-city">📍 {city}</div>
                    <div className="stars" style={{ fontSize: "0.85rem" }}>
                      {"★".repeat(rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="newsletter">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <h2 className="newsletter-title">Stay Updated with Nature's Best</h2>
          <p className="newsletter-desc">
            Subscribe for exclusive offers, health tips, and new product
            launches
          </p>
          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              id="newsletter-email"
            />
            <button type="submit" className="btn btn-accent">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
