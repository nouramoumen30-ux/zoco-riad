import { useState } from 'react';

const room1Images = [
  "https://i.postimg.cc/TPD2HnPL/tangier-zoco-riad-image-20.jpg",
  "https://i.postimg.cc/Y9T9C8sB/tangier-zoco-riad-image-14.jpg",
  "https://i.postimg.cc/SKCqGqZ8/bhgq9nevjergetj66qvv.jpg"
];

const room2Images = [
  "https://i.postimg.cc/mDjvdr7n/tangier-zoco-riad-image-35.jpg",
  "https://i.postimg.cc/TPqFwPNK/627379781.jpg",
  "https://i.postimg.cc/ZRWQLLKY/627380202.jpg"
];

export default function Rooms() {
  const [room1Index, setRoom1Index] = useState(0);
  const [room2Index, setRoom2Index] = useState(0);

  const moveRoom1 = (dir: number) => {
    setRoom1Index((prev) => (prev + dir + room1Images.length) % room1Images.length);
  };

  const moveRoom2 = (dir: number) => {
    setRoom2Index((prev) => (prev + dir + room2Images.length) % room2Images.length);
  };

  return (
    <section className="section-container" id="rooms">
      <h2 className="section-title">The Rooms & Suites</h2>
      <p style={{ textAlign: 'center', fontWeight: 300, marginTop: '-40px', marginBottom: '40px', color: '#666' }}>
        Staying in one of the 7 beautifully curated rooms of Zoco Riad, guests enjoy access to a bright central patio. All rooms feature private ensuite setups.
      </p>
      
      <div className="rooms-detailed-flex">
        {/* CATEGORY 1: DELUXE DOUBLE OR TWIN ROOM */}
        <div className="room-detailed-row" id="room-type-1">
          <div className="room-gallery-container">
            <button className="slider-arrow arrow-left" onClick={() => moveRoom1(-1)}>&#10094;</button>
            <div className="room-slider">
              {room1Images.map((src, idx) => (
                <div key={idx} className={`room-slide ${idx === room1Index ? 'active' : ''}`}>
                  <img src={src} alt={`Room detail ${idx}`} />
                </div>
              ))}
            </div>
            <button className="slider-arrow arrow-right" onClick={() => moveRoom1(1)}>&#10095;</button>
          </div>
          
          <div className="room-info-box">
            <div className="room-info-header">
              <h3>Deluxe Double or Twin Room</h3>
              <div className="features-badges">
                <span className="badge-item">📐 16 m²</span>
                <span className="badge-item">❅ Air Conditioning</span>
                <span className="badge-item">🪟 Patio Access</span>
                <span className="badge-item">🚿 Private Bathroom</span>
                <span className="badge-item">📺 Flat-screen TV</span>
              </div>
            </div>
            <div className="room-info-body">
              <div className="spec-group"><div className="spec-label">Capacity</div><div className="spec-value">Up to 3 Guests (🛏️🛏️🛏️)</div></div>
              <div className="spec-group"><div className="spec-label">Bed Configuration</div><div className="spec-value">1 Single Bed & 1 Double Bed</div></div>
              <div className="spec-group">
                <div className="spec-label">Bathroom Amenities:</div>
                <ul className="info-list">
                  <li>Complimentary toiletries</li>
                  <li>Hairdryer & fresh towels</li>
                  <li>Shower or Bathtub setup</li>
                  <li>Separate toilet features</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORY 2: DOUBLE ROOM */}
        <div className="room-detailed-row" id="room-type-2">
          <div className="room-gallery-container">
            <button className="slider-arrow arrow-left" onClick={() => moveRoom2(-1)}>&#10094;</button>
            <div className="room-slider">
              {room2Images.map((src, idx) => (
                <div key={idx} className={`room-slide ${idx === room2Index ? 'active' : ''}`}>
                  <img src={src} alt={`Double Room detail ${idx}`} />
                </div>
              ))}
            </div>
            <button className="slider-arrow arrow-right" onClick={() => moveRoom2(1)}>&#10095;</button>
          </div>
          
          <div className="room-info-box">
            <div className="room-info-header">
              <h3>Standard Double Room</h3>
              <div className="features-badges">
                <span className="badge-item">📐 12 m²</span>
                <span className="badge-item">❅ Air Conditioning</span>
                <span className="badge-item">🚿 Ensuite Bathroom</span>
                <span className="badge-item">📶 Free Wi-Fi</span>
              </div>
            </div>
            <div className="room-info-body">
              <div className="spec-group"><div className="spec-label">Capacity</div><div className="spec-value">Up to 2 Guests (🛏️🛏️)</div></div>
              <div className="spec-group"><div className="spec-label">Bed Configuration</div><div className="spec-value">1 Double Bed or Single Bed Variants</div></div>
              <div className="spec-group">
                <div className="spec-label">Bathroom & Amenities:</div>
                <ul className="info-list">
                  <li>Clean bathroom sheets</li>
                  <li>Shower & toilet config</li>
                  <li>Hairdryer available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
