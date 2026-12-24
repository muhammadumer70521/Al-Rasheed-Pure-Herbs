import { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import { FiShoppingBag, FiPackage, FiUsers, FiDollarSign, FiClock } from 'react-icons/fi';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Admin Dashboard — Al Rasheed Pure Herbs';
    axios.get('/orders/stats').then(r => setStats(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loader-wrap"><div className="loader" /></div>;

  const cards = [
    { label:'Total Orders', value: stats?.totalOrders || 0, icon:<FiShoppingBag size={22}/>, color:'#d8f3dc', iconColor:'var(--primary)' },
    { label:'Pending Orders', value: stats?.pendingOrders || 0, icon:<FiClock size={22}/>, color:'#fff3cd', iconColor:'#856404' },
    { label:'Delivered', value: stats?.deliveredOrders || 0, icon:<FiPackage size={22}/>, color:'#d1ecf1', iconColor:'#0c5460' },
    { label:'Total Revenue', value: `Rs. ${(stats?.totalRevenue || 0).toLocaleString()}`, icon:<FiDollarSign size={22}/>, color:'#f8d7da', iconColor:'#721c24' },
  ];

  return (
    <div>
      <div className="admin-header">
        <h1>Dashboard</h1>
        <p style={{ color:'var(--text-light)', fontSize:'0.9rem' }}>Welcome back! Here's what's happening today.</p>
      </div>

      <div className="stats-grid">
        {cards.map(({ label, value, icon, color, iconColor }) => (
          <div key={label} className="stat-card">
            <div className="stat-icon" style={{ background: color, color: iconColor }}>{icon}</div>
            <div>
              <div className="stat-value">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="data-table">
        <div style={{ padding:'1.25rem 1.5rem', borderBottom:'1px solid var(--beige)', fontWeight:700, color:'var(--text-dark)' }}>
          Recent Orders
        </div>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {stats?.recentOrders?.length > 0 ? stats.recentOrders.map(order => (
              <tr key={order._id}>
                <td>#{order._id.slice(-8).toUpperCase()}</td>
                <td>{order.user?.name || order.guestInfo?.name || 'Guest'}</td>
                <td>Rs. {order.totalPrice?.toLocaleString()}</td>
                <td><span className={`status-badge status-${order.status?.toLowerCase()}`}>{order.status}</span></td>
                <td>{new Date(order.createdAt).toLocaleDateString('en-PK')}</td>
              </tr>
            )) : (
              <tr><td colSpan={5} style={{ textAlign:'center', color:'var(--text-light)' }}>No orders yet. Run the seeder to add sample data.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
