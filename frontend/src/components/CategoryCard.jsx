import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { API_ORIGIN } from "../api/config";

export default function CategoryCard({ category }) {
  const imageUrl = category.image
    ? category.image.startsWith("http")
      ? category.image
      : `${API_ORIGIN}${category.image}`
    : "https://placehold.co/400x400/d8f3dc/1b4332?text=🌿";

  return (
    <Link to={`/shop?category=${category._id}`} className="category-card">
      <img
        src={imageUrl}
        alt={category.name}
        loading="lazy"
        onError={(e) => {
          e.target.src = "https://placehold.co/400x400/d8f3dc/1b4332?text=🌿";
        }}
      />
      <div className="category-card-overlay" />
      <div className="category-card-content">
        <div className="category-card-name">{category.name}</div>
        <div className="category-card-count">
          {category.description?.slice(0, 40)}...
        </div>
      </div>
      <div className="category-card-arrow">
        <FiArrowRight size={16} />
      </div>
    </Link>
  );
}
