import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX, FiLogOut, FiPackage, FiSettings } from 'react-icons/fi';
import { GiHerbsBundle } from 'react-icons/gi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/shop?search=${search.trim()}`); setSearch(''); }
  };

  const handleLogout = () => { logout(); setDropdownOpen(false); navigate('/'); };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <div className="nav-logo-icon">🌿</div>
          <div>
            <div className="nav-logo-title">AL RASHEED</div>
            <div className="nav-logo-subtitle">- Pure Herbs -</div>
          </div>
        </Link>

        <ul className="nav-links">
          {[['/', 'Home'], ['/shop', 'Shop'], ['/categories', 'Categories'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end={to === '/'}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <form className="nav-search-form" onSubmit={handleSearch}>
            <FiSearch color="var(--text-light)" size={16} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search herbs..." id="nav-search-input" />
          </form>

          <button className="nav-icon-btn" onClick={() => setIsCartOpen(true)} id="nav-cart-btn" aria-label="Open cart">
            <FiShoppingCart size={18} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>

          <div className="nav-user-menu" ref={dropdownRef}>
            <button className="nav-icon-btn" onClick={() => setDropdownOpen(v => !v)} id="nav-user-btn" aria-label="User menu">
              <FiUser size={18} />
            </button>
            {dropdownOpen && (
              <div className="nav-user-dropdown">
                {user ? (
                  <>
                    <Link to="/profile" onClick={() => setDropdownOpen(false)}><FiUser size={15} /> My Profile</Link>
                    <Link to="/my-orders" onClick={() => setDropdownOpen(false)}><FiPackage size={15} /> My Orders</Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" onClick={() => setDropdownOpen(false)}><FiSettings size={15} /> Admin Panel</Link>
                    )}
                    <div className="nav-divider" />
                    <button onClick={handleLogout}><FiLogOut size={15} /> Logout</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setDropdownOpen(false)}><FiUser size={15} /> Login</Link>
                    <Link to="/register" onClick={() => setDropdownOpen(false)}><GiHerbsBundle size={15} /> Register</Link>
                  </>
                )}
              </div>
            )}
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
            {menuOpen ? <><span style={{transform:'rotate(45deg) translate(5px,5px)'}}/><span style={{opacity:0}}/><span style={{transform:'rotate(-45deg) translate(5px,-5px)'}}/></> : <><span/><span/><span/></>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ position:'absolute', top:'100%', left:0, right:0, background:'var(--white)', boxShadow:'var(--shadow-lg)', padding:'1.5rem', zIndex:999 }}>
          {[['/', 'Home'], ['/shop', 'Shop'], ['/categories', 'Categories'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} style={{ display:'block', padding:'0.75rem 0', borderBottom:'1px solid var(--border)', color:'var(--text-medium)', fontWeight:500 }}>
              {label}
            </NavLink>
          ))}
          <form onSubmit={handleSearch} style={{ display:'flex', gap:'0.5rem', marginTop:'1rem' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search herbs..." className="form-input" style={{ flex:1 }} />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
          </form>
        </div>
      )}
    </nav>
  );
}
