import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axiosInstance';
import CategoryCard from '../components/CategoryCard';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Categories — Al Rasheed Pure Herbs';
    axios
      .get('/categories')
      .then((r) => setCategories(r.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="shop-header">
        <div className="container">
          <h1>Herbal Categories</h1>
          <p>Browse our pure Pansar collection by category</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Categories</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '3.5rem 1.5rem 5rem' }}>
        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : categories.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>
            No categories available right now.
          </div>
        ) : (
          <div className="categories-grid">
            {categories.map((cat) => (
              <CategoryCard key={cat._id} category={cat} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
