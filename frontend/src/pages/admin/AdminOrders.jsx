import { useState, useEffect } from 'react';
import axios from '../../api/axiosInstance';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    document.title = 'Manage Orders — Admin';
    axios.get('/orders').then(r => setOrders(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
      toast.success(`Order marked as ${status}`);
    } catch { toast.error('Failed to update status'); }
  };

  const filtered = filter ? orders.filter(o => o.status === filter) : orders;

  return (
    <div>
      <div className="admin-header">
        <h1>Orders</h1>
        <p style={{ color:'var(--text-light)', fontSize:'0.9rem' }}>{orders.length} total orders</p>
      </div>

      <div style={{ display:'flex', gap:'0.5rem', marginBottom:'1.5rem', flexWrap:'wrap' }}>
        <button className={`btn btn-sm ${!filter ? 'btn-primary' : 'btn-outline'}`} onClick={()=>setFilter('')}>All</button>
        {STATUSES.map(s => (
          <button key={s} className={`btn btn-sm ${filter===s ? 'btn-primary' : 'btn-outline'}`} onClick={()=>setFilter(s)}>{s}</button>
        ))}
      </div>

      {loading ? <div className="loader-wrap"><div className="loader" /></div> : (
        <div className="data-table">
          <table>
            <thead>
              <tr><th>Order ID</th><th>Customer</th><th>Phone</th><th>City</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign:'center', color:'var(--text-light)' }}>No orders found</td></tr>
              ) : filtered.map(order => (
                <tr key={order._id}>
                  <td style={{ fontWeight:600 }}>#{order._id.slice(-8).toUpperCase()}</td>
                  <td>{order.user?.name || order.guestInfo?.name || 'Guest'}</td>
                  <td>{order.shippingAddress?.phone}</td>
                  <td>{order.shippingAddress?.city}</td>
                  <td>{order.items?.length} item(s)</td>
                  <td style={{ fontWeight:700, color:'var(--primary)' }}>Rs. {order.totalPrice?.toLocaleString()}</td>
                  <td><span style={{ background:'var(--primary-xlight)', color:'var(--primary)', padding:'0.2rem 0.6rem', borderRadius:'20px', fontSize:'0.75rem', fontWeight:600 }}>{order.paymentMethod}</span></td>
                  <td>
                    <select
                      value={order.status}
                      onChange={e => updateStatus(order._id, e.target.value)}
                      className={`status-badge status-${order.status?.toLowerCase()}`}
                      style={{ border:'none', cursor:'pointer', fontWeight:600, padding:'0.25rem 0.5rem' }}
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString('en-PK')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
