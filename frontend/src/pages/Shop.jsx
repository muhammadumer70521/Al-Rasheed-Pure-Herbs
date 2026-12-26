import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiX } from 'react-icons/fi';
import axios from '../api/axiosInstance';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const selectedCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || '';
  const [searchInput, setSearchInput] = useState(searchQuery);

  useEffect(() => {
    setSearchInput(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    document.title = 'Shop — Al Rasheed Pure Herbs';
    axios.get('/categories').then(r => setCategories(r.data)).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    const params = new URLSearchParams();
    if (selectedCategory) params.set('category', selectedCategory);
    if (searchQuery) params.set('search', searchQuery);
    if (sortBy) params.set('sort', sortBy);
    params.set('limit', '12');
    params.set('page', '1');
    axios.get(`/products?${params.toString()}`)
      .then(r => { setProducts(r.data.products || []); setTotal(r.data.total || 0); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory, searchQuery, sortBy]);

  const loadMore = () => {
    const nextPage = page + 1;
    const params = new URLSearchParams();
    if (selectedCategory) params.set('category', selectedCategory);
    if (searchQuery) params.set('search', searchQuery);
    if (sortBy) params.set('sort', sortBy);
    params.set('limit', '12');
    params.set('page', nextPage);
    axios.get(`/products?${params.toString()}`)
      .then(r => { setProducts(prev => [...prev, ...(r.data.products || [])]) ; setPage(nextPage); })
      .catch(console.error);
  };

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    setSearchParams(next);
  };

  return (
    <>
      <div className="shop-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Explore our collection of 100% pure, organic herbal products</p>
          <div className="breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Shop</span>
            {searchQuery && <><span>/</span><span>Search: "{searchQuery}"</span></>}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <div className="filter-card">
              <div className="filter-title">Categories</div>
              <div className={`filter-option ${!selectedCategory ? 'active' : ''}`} onClick={() => setFilter('category', '')}>
                <input type="radio" readOnly checked={!selectedCategory} /> All Products
              </div>
              {categories.map(cat => (
                <div key={cat._id} className={`filter-option ${selectedCategory === cat._id ? 'active' : ''}`} onClick={() => setFilter('category', cat._id)}>
                  <input type="radio" readOnly checked={selectedCategory === cat._id} /> {cat.name}
                </div>
              ))}
            </div>

            <div className="filter-card">
              <div className="filter-title">Sort By</div>
              {[['', 'Newest First'], ['price-asc', 'Price: Low to High'], ['price-desc', 'Price: High to Low'], ['rating', 'Top Rated']].map(([val, label]) => (
                <div key={val} className={`filter-option ${sortBy === val ? 'active' : ''}`} onClick={() => setFilter('sort', val)}>
                  <input type="radio" readOnly checked={sortBy === val} /> {label}
                </div>
              ))}
            </div>

            {(selectedCategory || searchQuery || sortBy) && (
              <button className="btn btn-outline btn-full" onClick={() => setSearchParams({})}>
                <FiX size={14} /> Clear Filters
              </button>
            )}
          </aside>

          {/* Products */}
          <div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFilter('search', searchInput.trim());
              }}
              style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.25rem' }}
            >
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0 0.9rem' }}>
                <FiSearch size={17} color="var(--text-light)" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search herbs, oils, honey, Urdu or English..."
                  style={{ width: '100%', padding: '0.7rem 0', fontSize: '0.92rem', background: 'transparent' }}
                  id="shop-search-input"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput('');
                      setFilter('search', '');
                    }}
                    style={{ background: 'transparent', color: 'var(--text-light)' }}
                    aria-label="Clear search"
                  >
                    <FiX size={16} />
                  </button>
                )}
              </div>
              <button type="submit" className="btn btn-primary" id="shop-search-btn">
                Search
              </button>
            </form>

            <div className="shop-toolbar">
              <span className="results-count">
                {loading ? 'Loading...' : `Showing ${products.length} of ${total} products`}
              </span>
              <select className="sort-select" value={sortBy} onChange={e => setFilter('sort', e.target.value)} id="sort-select">
                <option value="">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {loading ? (
              <div className="loader-wrap"><div className="loader" /></div>
            ) : products.length === 0 ? (
              <div style={{ textAlign:'center', padding:'4rem', color:'var(--text-light)' }}>
                <div style={{ fontSize:'4rem', marginBottom:'1rem' }}>🌿</div>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search query</p>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>
                {products.length < total && (
                  <div style={{ textAlign:'center', marginTop:'2.5rem' }}>
                    <button className="btn btn-outline btn-lg" onClick={loadMore}>Load More Products</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
