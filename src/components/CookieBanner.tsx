import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('zoco_digital_cookies')) {
      setShow(true);
    }
  }, []);

  const setCookieState = (state: string) => {
    localStorage.setItem('zoco_digital_cookies', state);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div id="cookie-banner" style={{ display: 'flex' }}>
      <div>We process platform metrics following Law 09-08 and international privacy mandates to optimize your browsing journey.</div>
      <div className="cookie-buttons">
        <button className="cookie-btn decline" onClick={() => setCookieState('declined')}>Decline</button>
        <button className="cookie-btn accept" onClick={() => setCookieState('accepted')}>Accept</button>
      </div>
    </div>
  );
}
