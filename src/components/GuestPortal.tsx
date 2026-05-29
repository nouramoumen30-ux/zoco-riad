import { useState } from 'react';

export default function GuestPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  const handleLogOut = () => {
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  return (
    <section className="section-container" style={{ backgroundColor: '#FAF8F5', borderTop: '1px solid var(--color-nude)' }} id="guest-portal">
      <h2 className="section-title">Guest Space</h2>
      <p style={{ textAlign: 'center', fontWeight: 300, marginTop: '-30px', marginBottom: '35px', color: '#666' }}>
        Access your automated direct account parameters to reveal personalized itineraries and unique booking upgrades.
      </p>
      
      <div className="guest-portal-box">
        {!isAuthenticated ? (
          <div id="portal-login-gate-view">
            <form id="native-portal-auth-trigger" onSubmit={handleLogin}>
              <div className="portal-form-group">
                <label htmlFor="portal-email">Direct Booking Email</label>
                <input 
                  type="email" 
                  id="portal-email" 
                  placeholder="example@domain.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="portal-form-group">
                <label htmlFor="portal-pass">Password / Code</label>
                <input 
                  type="password" 
                  id="portal-pass" 
                  placeholder="••••••••" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="cta-btn" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)', width: '100%', border: 'none', padding: '12px' }}>
                Sign In to Guest Space
              </button>
            </form>
          </div>
        ) : (
          <div className="dashboard-layout-view active" id="portal-auth-dashboard-view">
            <div className="dashboard-header-greet">
              <h3>Welcome Back, Guest</h3>
              <p style={{ fontSize: '12px', color: '#777', fontWeight: 300, marginTop: '2px' }}>
                Your verified reservation profile parameters are fully synchronized.
              </p>
            </div>
            <div className="dashboard-panel-grid">
              <div className="dashboard-card-unit">
                <h5>Direct Benefits</h5>
                <p style={{ fontSize: '13px', fontWeight: 400, color: 'var(--color-charcoal)' }}>✦ Free Welcome Mint Tea</p>
                <p style={{ fontSize: '12px', fontWeight: 300, color: '#555', marginTop: '4px' }}>
                  Complimentary priority early check-in allocated via direct web profile activation.
                </p>
              </div>
              <div className="dashboard-card-unit">
                <h5>Your Stay Matrix</h5>
                <p style={{ fontSize: '13px', fontWeight: 300, color: '#444' }}>
                  Status: <strong style={{ color: '#007A33' }}>Verified</strong>
                </p>
                <p style={{ fontSize: '12px', fontWeight: 300, color: '#666', marginTop: '4px' }}>
                  Location Mapping: Kasbah Upper Sector.<br/>Breakfast token included (9.9 Score).
                </p>
              </div>
            </div>
            <button 
              onClick={handleLogOut} 
              className="cta-btn" 
              style={{ backgroundColor: 'transparent', color: '#aa2222', border: '1px solid #ffcccc', width: '100%', marginTop: '25px', fontSize: '11px' }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
