'use client';

import { useEffect, useState } from 'react';
import { showToast } from '@/lib/toast';

export function openQuickBookingModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-quick-booking'));
  }
}

export default function QuickBookingModal() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [issue, setIssue] = useState('Short Circuit / Fault Repair');
  const [urgency, setUrgency] = useState('Emergency (Today)');
  const [area, setArea] = useState('Nagercoil');

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('open-quick-booking', onOpen);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('open-quick-booking', onOpen);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.trim();
    if (!/^\d{10,12}$/.test(cleaned)) {
      showToast('Please enter a valid 10-12 digit mobile number.', 'error');
      return;
    }

    const msg = encodeURIComponent(
      `⚡ Quick Service Booking / Callback\n\n🛠️ Service: ${issue}\n🚨 Priority: ${urgency}\n📍 Location: ${area.trim() || 'Nagercoil'}\n📞 Phone: ${cleaned}`
    );
    window.open(`https://wa.me/918220296610?text=${msg}`, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your booking details!', 'success');
    setPhone('');
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="quick-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="quick-modal glass-card" role="dialog" aria-modal="true" aria-label="Quick Service Booking">
        <button
          type="button"
          className="quick-modal-close"
          aria-label="Close booking dialog"
          onClick={() => setOpen(false)}
        >
          <i className="fas fa-times" />
        </button>

        <span className="eyebrow">Instant Callback &amp; Booking</span>
        <h3 style={{ fontSize: '1.5rem', marginBottom: 6 }}>Book an Electrician</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: 20 }}>
          Select your service type and enter your number for a fast callback or WhatsApp dispatch.
        </p>

        <form onSubmit={handleSubmit} className="quick-booking-form">
          <div className="qb-field">
            <label htmlFor="qb-issue">Service / Issue Type</label>
            <select id="qb-issue" value={issue} onChange={(e) => setIssue(e.target.value)}>
              <option value="Short Circuit / Fault Repair">Short Circuit / Fault Repair</option>
              <option value="New House Wiring">New House Wiring</option>
              <option value="Home Automation / Smart Switches">Home Automation / Smart Switches</option>
              <option value="Control Panel / 3-Phase Work">Control Panel / 3-Phase Work</option>
              <option value="Inverter / Solar / Earthing">Inverter / Solar / Earthing</option>
              <option value="Church / Commercial Lighting">Church / Commercial Lighting</option>
            </select>
          </div>

          <div className="qb-row">
            <div className="qb-field">
              <label htmlFor="qb-urgency">Priority</label>
              <select id="qb-urgency" value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                <option value="Emergency (Today)">Emergency (Today)</option>
                <option value="Site Visit (This Week)">Site Visit (This Week)</option>
                <option value="Free Estimate">Free Estimate</option>
              </select>
            </div>
            <div className="qb-field">
              <label htmlFor="qb-area">Area / Town</label>
              <input
                id="qb-area"
                type="text"
                placeholder="e.g. Nagercoil"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
            </div>
          </div>

          <div className="qb-field">
            <label htmlFor="qb-phone">Your Mobile Number</label>
            <input
              id="qb-phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            <i className="fab fa-whatsapp" /> Request Instant Callback
          </button>
        </form>
      </div>
    </div>
  );
}

