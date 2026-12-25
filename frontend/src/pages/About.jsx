import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiTarget, FiHeart, FiAward } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { API_ORIGIN } from "../api/config";

export default function About() {
  useEffect(() => {
    document.title = "About Us — Al Rasheed Pure Herbs";
  }, []);
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <FaLeaf
            size={40}
            style={{ margin: "0 auto 1rem", display: "block", opacity: 0.8 }}
          />
          <h1>Our Story</h1>
          <p>
            A family legacy of bringing nature's finest herbs to your home, with
            purity and trust at our core.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="about-grid">
          <div className="about-img" style={{ aspectRatio: "4/3" }}>
            <img
              src={`${API_ORIGIN}/uploads/hero-banner.jpg`}
              alt="Al Rasheed Herbs Shop"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/600x450/d8f3dc/1b4332?text=Our+Story";
              }}
            />
          </div>
          <div className="about-text">
            <h2>Rooted in Nature, Trusted by Thousands</h2>
            <p>
              Al Rasheed Pure Herbs began as a small family shop with one
              mission — to provide 100% pure, unadulterated herbal products to
              the people of Pakistan. What started as a local store has grown
              into a trusted name across the country.
            </p>
            <p>
              Every product we sell is carefully sourced from the finest organic
              farms, lab-tested for purity, and packaged with care. We believe
              that nature holds the answer to many of our health challenges, and
              we're dedicated to making those remedies accessible to everyone.
            </p>
            <p>
              With over 10 years of experience and thousands of satisfied
              customers, we continue to grow while staying true to our roots —
              delivering honest, authentic, and effective herbal products.
            </p>
            <Link
              to="/shop"
              className="btn btn-primary btn-lg"
              style={{ marginTop: "1rem" }}
            >
              Explore Our Products
            </Link>
          </div>
        </div>

        {/* Values */}
        <section className="section" style={{ paddingTop: 0 }}>
          <h2 className="section-title">Our Values</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "1.5rem",
            }}
          >
            {[
              {
                icon: <FiTarget size={28} />,
                title: "Purity First",
                desc: "Every product is lab-tested and certified 100% pure. We never compromise on quality or authenticity.",
              },
              {
                icon: <FiHeart size={28} />,
                title: "Customer Care",
                desc: "Your health is our priority. Our team is always available to guide you to the right product for your needs.",
              },
              {
                icon: <FiAward size={28} />,
                title: "Trusted Quality",
                desc: "10+ years of experience means we know what works. Our products are tried, tested, and trusted by thousands.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{
                  background: "var(--white)",
                  borderRadius: "var(--radius-lg)",
                  padding: "2rem",
                  textAlign: "center",
                  boxShadow: "var(--shadow-sm)",
                  transition: "var(--transition)",
                }}
                className="feature-item"
              >
                <div
                  className="feature-icon"
                  style={{
                    margin: "0 auto 1.25rem",
                    background: "var(--primary-xlight)",
                    color: "var(--primary)",
                  }}
                >
                  {icon}
                </div>
                <h3
                  style={{
                    marginBottom: "0.75rem",
                    color: "var(--primary-dark)",
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-medium)",
                    lineHeight: 1.7,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
