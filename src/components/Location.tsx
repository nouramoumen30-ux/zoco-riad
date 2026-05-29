export default function Location() {
  return (
    <section className="section-container location-section" id="location">
      <h2 className="section-title">Location & Proximity</h2>
      <p style={{ textAlign: 'center', fontWeight: 300, marginTop: '-40px', marginBottom: '20px', color: '#666' }}>
        📍 48, Rue Mostapha Doukkali, Tanger 90030, Maroc-Close to the Museum
      </p>

      <div className="location-wrapper">
        <div className="map-frame-box">
          <iframe 
            src="https://www.openstreetmap.org/export/embed.html?bbox=-5.8150632%2C35.7827630%2C-5.8070632%2C35.7907630&layer=mapnik&marker=35.7867630%2C-5.8110632" 
            title="Map Location"
            allowFullScreen
          />
        </div>
        
        <div className="proximity-panel">
          <h3>Nearby Places</h3>
          
          <div className="location-item">
            <div className="loc-details">
              <h5>Port of Tangier Ville</h5>
              <span>Cruise terminal</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">960 m</span>
              <span className="walk-time">🚶 12 min</span>
            </div>
          </div>

          <div className="location-item">
            <div className="loc-details">
              <h5>American Legation Museum</h5>
              <span>Art and History Museum</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">400 m</span>
              <span className="walk-time">🚶 5 min</span>
            </div>
          </div>

          <div className="location-item">
            <div className="loc-details">
              <h5>The Kasbah of Tangier</h5>
              <span>Museum, Curiosities & Landmarks</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">240 m</span>
              <span className="walk-time">🚶 3 min</span>
            </div>
          </div>

          <div className="location-item">
            <div className="loc-details">
              <h5>Petit Socco</h5>
              <span>Curiosities & Historical Landmark</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">140 m</span>
              <span className="walk-time">🚶 2 min</span>
            </div>
          </div>

          <div className="location-item">
            <div className="loc-details">
              <h5>Cervantes Theatre</h5>
              <span>Historic Theatre</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">520 m</span>
              <span className="walk-time">🚶 7 min</span>
            </div>
          </div>

          <div className="location-item">
            <div className="loc-details">
              <h5>The Tomb of Ibn Battouta</h5>
              <span>Historical Landmark</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">210 m</span>
              <span className="walk-time">🚶 3 min</span>
            </div>
          </div>

          <div className="location-item">
            <div className="loc-details">
              <h5>Museum of Moroccan Arts</h5>
              <span>Museum, Gallery & History</span>
            </div>
            <div className="loc-metrics">
              <span className="dist">250 m</span>
              <span className="walk-time">🚶 4 min</span>
            </div>
          </div>
        </div>
      </div>

      <div className="interest-box">
        <div className="interest-row">
          <div className="interest-label">👁️ Points of Interest</div>
          <ul className="interest-list-group">
            <li>Grand 9 Avril 1947 Square <span>400 m</span></li>
            <li>Traditional Art Gallery <span>120 m</span></li>
            <li>La Mendoubia Gardens <span>500 m</span></li>
            <li>Carmen-Macein Museum <span>200 m</span></li>
            <li>Bleu de Fes <span>33 m</span></li>
            <li>Kasbah Museum <span>250 m</span></li>
            <li>Grand Mosque of Tangier <span>230 m</span></li>
          </ul>
        </div>
        <div className="interest-row">
          <div className="interest-label">✈️ Airports</div>
          <ul className="interest-list-group">
            <li>Tangier-Ibn Battouta International Airport <span>11 km</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
