import { useState, useEffect } from 'react';
import { FiPhone, FiMapPin, FiMail, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function Contact() {
  useEffect(() => { document.title = 'Contact Us — Al Rasheed Pure Herbs'; }, []);
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success('Message sent! We\'ll get back to you soon 🌿');
      setForm({ name:'', email:'', phone:'', subject:'', message:'' });
      setLoading(false);
    }, 1200);
  };

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you. Reach out to us for product inquiries, orders, or any questions.</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-grid">
          <div>
            <h3 style={{ color:'var(--primary-dark)', marginBottom:'1.5rem' }}>Contact Information</h3>
            {[
              { icon:<FiPhone/>, title:'Phone', value:'+92-300-0000000' },
              { icon:<FiMail/>, title:'Email', value:'info@alrasheedherbals.com' },
              { icon:<FiMapPin/>, title:'Address', value:'2223 Sample Address, Pakistani Fatown' },
              { icon:<FiClock/>, title:'Working Hours', value:'Mon-Sat: 9:00 AM - 8:00 PM' },
            ].map(({icon,title,value}) => (
              <div key={title} className="contact-info-card">
                <div className="contact-info-icon">{icon}</div>
                <div>
                  <div className="contact-info-title">{title}</div>
                  <div className="contact-info-value">{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-card">
            <h3 style={{ color:'var(--primary-dark)', marginBottom:'1.5rem' }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                {[['name','Full Name','text','Your name'],['email','Email','email','you@email.com'],['phone','Phone','tel','+92-...'],['subject','Subject','text','How can we help?']].map(([key,label,type,ph]) => (
                  <div key={key} className="form-group">
                    <label className="form-label">{label}</label>
                    <input type={type} className="form-input" value={form[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} placeholder={ph} required={key!=='phone'} id={`contact-${key}`} />
                  </div>
                ))}
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" rows={5} value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} placeholder="Write your message here..." required style={{ resize:'vertical' }} id="contact-message" />
              </div>
              <button type="submit" className="btn btn-primary btn-full btn-lg" disabled={loading} id="contact-submit">
                {loading ? '⏳ Sending...' : '📩 Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
