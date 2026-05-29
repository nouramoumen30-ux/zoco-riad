export default function Facilities() {
  return (
    <section className="section-container facilities-section" id="facilities">
      <h2 className="section-title">Property Facilities</h2>
      
      <div className="highlights-bar">
        <span>Free High-Speed Wi-Fi Connection</span>
        <span>Exceptional Daily Breakfast</span>
        <span style={{ color: '#222', fontWeight: 600 }}>Overall Facility Quality Rating: 8.6 / 10</span>
      </div>

      <div className="facilities-grid">
        <div className="facility-col">
          <h4>Ideal for Your Stay</h4>
          <ul className="info-list">
            <li>Private Bathroom</li>
            <li>Air Conditioning</li>
            <li>Free Wi-Fi</li>
            <li>Flat-screen TV</li>
            <li>Shuttle Service</li>
            <li>Shower Access</li>
          </ul>
        </div>
        
        <div className="facility-col">
          <h4>Bathroom Details</h4>
          <ul className="info-list">
            <li>Toilet Paper</li>
            <li>Fresh Towels</li>
            <li>Bathtub or Shower</li>
            <li>Private Bathroom</li>
            <li>Toilets</li>
            <li>Free Toiletries</li>
            <li>Hairdryer</li>
          </ul>
        </div>

        <div className="facility-col">
          <h4>Outdoors & Tech</h4>
          <div className="spec-label">Outdoor Spaces</div>
          <ul className="info-list" style={{ gridTemplateColumns: '1fr', marginBottom: '15px' }}>
            <li>Central Inner Patio</li>
            <li>Open Terrace Platform</li>
          </ul>
          <div className="spec-label">High-Tech Media</div>
          <ul className="info-list" style={{ gridTemplateColumns: '1fr' }}>
            <li>Flat-screen TV units</li>
          </ul>
        </div>

        <div className="facility-col">
          <h4>General Parameters</h4>
          <ul className="info-list" style={{ gridTemplateColumns: '1fr', marginBottom: '15px' }}>
            <li>100% Smoke-free Hotel</li>
            <li>Heating Infrastructure</li>
            <li>Air Conditioning</li>
          </ul>
          <div className="spec-label">Spoken Languages</div>
          <ul className="info-list" style={{ gridTemplateColumns: '1fr' }}>
            <li>Arabic</li>
            <li>English</li>
            <li>Spanish</li>
            <li>French</li>
          </ul>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--color-nude)', paddingTop: '30px', fontSize: '14px' }}>
        <div><strong>Parking:</strong> The establishment does not feature an independent private parking lot.</div>
        <div><strong>Services:</strong> Airport/city shuttle transit options are available (Additional charges apply).</div>
      </div>
    </section>
  );
}
