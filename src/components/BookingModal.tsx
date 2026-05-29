import { BookingDetails } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingDetails: BookingDetails | null;
}

export default function BookingModal({ isOpen, onClose, bookingDetails }: BookingModalProps) {
  if (!isOpen) return null;

  const handleConfirm = () => {
    alert('Direct room inventory assignment initialized smoothly.');
    onClose();
  };

  return (
    <div className="engine-modal-overlay" id="custom-booking-engine-overlay">
      <div className="engine-modal-box">
        <span className="engine-close-trigger" onClick={onClose}>&times;</span>
        <h3>Zoco Riad Booking Engine</h3>
        <p style={{ fontSize: '12px', color: '#666', marginBottom: '20px', fontWeight: 300 }}>
          Direct Channel Reservation Desk
        </p>
        <div style={{ textAlign: 'left', background: '#fff', padding: '20px', border: '1px solid var(--color-nude)', fontSize: '13px', fontWeight: 300 }}>
          <p style={{ marginBottom: '10px' }}>
            <strong>Check-In Parameter:</strong> <span>{bookingDetails?.checkin || 'Not selected'}</span>
          </p>
          <p style={{ marginBottom: '10px' }}>
            <strong>Check-Out Parameter:</strong> <span>{bookingDetails?.checkout || 'Not selected'}</span>
          </p>
          <p style={{ marginBottom: '15px' }}>
            <strong>Total Guest Volume:</strong> <span>{bookingDetails?.guests || '2'}</span> Adults
          </p>
          <div style={{ borderTop: '1px dashed var(--color-nude)', paddingTop: '15px', color: '#007A33', fontWeight: 500 }}>
            ✓ Guaranteed Real-Time Direct Rate Parity Applied.
          </div>
        </div>
        <button 
          className="cta-btn" 
          style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)', width: '100%', marginTop: '25px', border: 'none', padding: '12px' }} 
          onClick={handleConfirm}
        >
          Confirm Direct Reservation
        </button>
      </div>
    </div>
  );
}
