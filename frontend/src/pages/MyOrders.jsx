import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiPackage, FiClock, FiTruck, FiCheckCircle, FiXCircle, FiArrowRight } from 'react-icons/fi';
import axios from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { API_ORIGIN } from '../api/config';

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const statusStyle = (status) => {
  switch (status) {
    case 'Delivered':
      return { bg: '#d8f3dc', color: '#1b4332', icon: <FiCheckCircle size={14} /> };
    case 'Shipped':
      return { bg: '#e0f2fe', color: '#0369a1', icon: <FiTruck size={14} /> };
    case 'Processing':
      return { bg: '#fef3c7', color: '#92400e', icon: <FiPackage size={14} /> };
    case 'Cancelled':
      return { bg: '#fee2e2', color: '#991b1b', icon: <FiXCircle size={14} /> };
    default:
      return { bg: '#f3f4f6', color: '#374151', icon: <FiClock size={14} /> };
  }
};

export default function MyOrders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'My Orders — Al Rasheed Pure Herbs';
    if (!user) {
      navigate('/login?redirect=/my-orders', { replace: true });
      return;
    }
    axios
      .get('/orders/myorders')
      .then((r) => setOrders(r.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (!user) return null;

  return (
    <>
      <div className="shop-header">
        <div className="container">
          <h1>My Orders</h1>
          <p>Track your herbal orders and delivery status</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>My Orders</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '3rem 1.5rem 5rem' }}>
        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 1.5rem', background: 'var(--white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>📦</div>
            <h3 style={{ marginBottom: '0.5rem' }}>No Orders Yet</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              You haven&apos;t placed any orders yet. Explore our pure herbs and place your first order!
            </p>
            <Link to="/shop" className="btn btn-primary btn-lg">
              Start Shopping <FiArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map((order) => {
              const st = statusStyle(order.status);
              const currentStep = STATUS_STEPS.indexOf(order.status);
              return (
                <div
                  key={order._id}
                  style={{
                    background: 'var(--white)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    padding: '1.5rem',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                        Order #{order._id.slice(-8).toUpperCase()} • {new Date(order.createdAt).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary-dark)', marginTop: '0.2rem' }}>
                        Rs. {order.totalPrice.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-light)' }}>({order.paymentMethod || 'COD'})</span>
                      </div>
                    </div>

                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 0.9rem', borderRadius: '999px', background: st.bg, color: st.color, fontWeight: 600, fontSize: '0.85rem' }}>
                      {st.icon} {order.status}
                    </div>
                  </div>

                  {order.status !== 'Cancelled' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', margin: '1.25rem 0' }}>
                      {STATUS_STEPS.map((step, idx) => {
                        const active = currentStep >= idx;
                        return (
                          <div key={step} style={{ textAlign: 'center' }}>
                            <div style={{ height: '6px', borderRadius: '999px', background: active ? 'var(--primary)' : 'var(--beige-dark)', marginBottom: '0.4rem' }} />
                            <span style={{ fontSize: '0.75rem', fontWeight: active ? 600 : 400, color: active ? 'var(--primary-dark)' : 'var(--text-light)' }}>
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                    {order.items.map((item, i) => {
                      const img = item.image ? (item.image.startsWith('http') ? item.image : `${API_ORIGIN}${item.image}`) : 'https://placehold.co/60x60/d8f3dc/1b4332?text=🌿';
                      return (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                          <img src={img} alt={item.name} style={{ width: '52px', height: '52px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border)' }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                              Qty: {item.quantity} × Rs. {item.price.toLocaleString()}
                            </div>
                          </div>
                          <div style={{ fontWeight: 600, color: 'var(--text-dark)' }}>
                            Rs. {(item.price * item.quantity).toLocaleString()}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {order.shippingAddress && (
                    <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--border)', fontSize: '0.82rem', color: 'var(--text-medium)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <span>
                        📍 Deliver to: <strong>{order.shippingAddress.fullName}</strong> — {order.shippingAddress.street}, {order.shippingAddress.city} ({order.shippingAddress.phone})
                      </span>
                      <Link to={`/order-success/${order._id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                        View Receipt →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
