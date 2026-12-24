import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiHome, FiPackage, FiShoppingBag, FiUsers, FiLogOut, FiGrid } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/login'); }
  }, [user]);

  const handleLogout = () => { logout(); toast.success('Logged out'); navigate('/'); };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <div style={{ fontFamily:'Playfair Display,serif', color:'white', fontSize:'1rem', fontWeight:700 }}>AL RASHEED PURE HERBS</div>
          <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.6)', letterSpacing:'0.15em' }}>ADMIN PANEL</div>
        </div>
        {[
          ['/admin', FiGrid, 'Dashboard'],
          ['/admin/products', FiPackage, 'Products'],
          ['/admin/orders', FiShoppingBag, 'Orders'],
          ['/admin/users', FiUsers, 'Users'],
        ].map(([to, Icon, label]) => (
          <NavLink key={to} to={to} end={to==='/admin'} className={({isActive})=>`admin-nav-link${isActive?' active':''}`}>
            <Icon size={17} /> {label}
          </NavLink>
        ))}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.1)', marginTop:'auto', paddingTop:'1rem', position:'absolute', bottom:'2rem', width:'100%' }}>
          <Link to="/" className="admin-nav-link"><FiHome size={17} /> View Site</Link>
          <button onClick={handleLogout} className="admin-nav-link" style={{ width:'100%', textAlign:'left', background:'none', color:'rgba(255,255,255,0.7)' }}>
            <FiLogOut size={17} /> Logout
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
