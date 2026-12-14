'use client';

import { openQuickBookingModal } from '@/components/QuickBookingModal';

export default function QuickBookButton({
  label = 'Quick Book Callback',
  variant = 'secondary',
}: {
  label?: string;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <button
      type="button"
      onClick={openQuickBookingModal}
      className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'}`}
    >
      <i className="fas fa-bolt" /> {label}
    </button>
  );
}

