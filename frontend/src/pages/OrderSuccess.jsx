import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function OrderSuccess() {
  const { id } = useParams();
  useEffect(() => { document.title = 'Order Placed — Al Rasheed Pure Herbs'; }, []);
  return (
    <div className="container">
      <div className="order-success" style={{ paddingTop:'6rem', paddingBottom:'6rem' }}>
        <div className="order-success-icon">🎉</div>
        <h2 style={{ color:'var(--primary-dark)', marginBottom:'0.75rem' }}>Order Placed Successfully!</h2>
        <p style={{ color:'var(--text-medium)', fontSize:'1rem', marginBottom:'0.5rem' }}>Thank you for shopping with Al Rasheed Pure Herbs</p>
        <p style={{ color:'var(--text-light)', fontSize:'0.875rem', marginBottom:'2rem' }}>
          Order ID: <strong style={{ color:'var(--primary)' }}>#{id?.slice(-8).toUpperCase()}</strong><br />
          Our team will contact you shortly to confirm your order.<br />
          Estimated delivery: 3-5 business days.
        </p>
        <div style={{ background:'var(--primary-xlight)', borderRadius:'var(--radius-md)', padding:'1.25rem', marginBottom:'2rem', border:'1px solid rgba(45,106,79,0.2)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', color:'var(--primary-dark)', fontWeight:600 }}>
            💵 Payment Method: Cash on Delivery (COD)
          </div>
          <p style={{ fontSize:'0.85rem', color:'var(--text-medium)', marginTop:'0.4rem' }}>Please have the exact amount ready when your order arrives.</p>
        </div>
        <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/shop" className="btn btn-primary btn-lg">Continue Shopping 🌿</Link>
          <Link to="/my-orders" className="btn btn-outline">View My Orders</Link>
        </div>
      </div>
    </div>
  );
}
