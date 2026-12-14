'use client';

import { useState } from 'react';
import { showToast } from '@/lib/toast';

export default function WhatsAppForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [gpsState, setGpsState] = useState<'idle' | 'locating' | 'captured'>('idle');

  const detectCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser.', 'error');
      return;
    }

    setGpsState('locating');
    showToast('Detecting your GPS location...', 'success');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lng = position.coords.longitude.toFixed(6);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        setAddress(`GPS: ${lat}, ${lng} (${mapsUrl})`);
        setGpsState('captured');
        showToast('GPS coordinates captured! You can now send to WhatsApp.', 'success');
        window.setTimeout(() => setGpsState('idle'), 4000);
      },
      (error) => {
        let msg = 'Could not retrieve your location.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Location permission denied. Please enter address manually.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'Location unavailable. Please type your location.';
        } else if (error.code === error.TIMEOUT) {
          msg = 'Location request timed out. Please try again.';
        }
        showToast(msg, 'error');
        setGpsState('idle');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const shareAddress = () => {
    const n = name.trim();
    const p = phone.trim();
    const a = address.trim();

    if (!n || !p || !a) {
      showToast('Please provide your name, contact, and address to proceed.', 'error');
      return;
    }
    if (!/^\d{10,12}$/.test(p)) {
      showToast('Please enter a valid 10-12 digit phone number.', 'error');
      return;
    }

    const businessNumber = '918220296610';
    const message = encodeURIComponent(
      `⚡ Premium Project Consultation Request\n\n👤 Name: ${n}\n📞 Contact: ${p}\n📍 Location: ${a}\n\nLooking forward to discussing our project!`
    );
    window.open(`https://wa.me/${businessNumber}?text=${message}`, '_blank', 'noopener,noreferrer');

    showToast('Opening WhatsApp... We will be in touch shortly!', 'success');
    setName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div className="contact-form-wrapper glass-card reveal-right delay-1">
      <h3>Share Location via WhatsApp</h3>
      <p>Instantly send us your project coordinates for a streamlined process.</p>
      <div className="premium-form">
        <div className="input-group">
          <i className="fas fa-user" />
          <input
            type="text"
            id="userName"
            placeholder="Your Name"
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="input-highlight" />
        </div>
        <div className="input-group">
          <i className="fas fa-phone" />
          <input
            type="text"
            id="userPhone"
            placeholder="Contact Number"
            autoComplete="off"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <div className="input-highlight" />
        </div>
        <div className="input-group">
          <i className="fas fa-map-marker-alt" />
          <input
            type="text"
            id="userAddress"
            placeholder="Address or Maps Link"
            autoComplete="off"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <div className="input-highlight" />
        </div>
        <div
          className="form-action-row"
          style={{
            marginTop: '-12px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <button
            type="button"
            id="detectLocationBtn"
            onClick={detectCurrentLocation}
            disabled={gpsState === 'locating'}
            className="btn-input-gps"
          >
            {gpsState === 'locating' ? (
              <>
                <i className="fas fa-spinner fa-spin" /> Locating...
              </>
            ) : gpsState === 'captured' ? (
              <>
                <i className="fas fa-check" /> Captured
              </>
            ) : (
              <>
                <i className="fas fa-location-arrow" /> Use Current Location (GPS)
              </>
            )}
          </button>
        </div>
        <button type="button" onClick={shareAddress} className="btn btn-primary glow-btn w-100">
          <i className="fab fa-whatsapp" /> Send Location Details
        </button>
      </div>
    </div>
  );
}

