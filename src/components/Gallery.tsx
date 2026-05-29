import { useState } from 'react';

const galleryItems = [
  { category: 'interior', src: "https://i.postimg.cc/DySqyYpb/625368336.jpg", alt: "Zoco Riad design" },
  { category: 'interior', src: "https://i.postimg.cc/5tSzRcyr/550691611.jpg", alt: "Zoco Riad corridor" },
  { category: 'rooms', src: "https://i.postimg.cc/TPD2HnPL/tangier-zoco-riad-image-20.jpg", alt: "Deluxe Room View 3" },
  { category: 'rooms', src: "https://i.postimg.cc/SKCqGqZ8/bhgq9nevjergetj66qvv.jpg", alt: "Standard Room View 4" },
  { category: 'rooftop', src: "https://i.postimg.cc/rpH0D5nw/caption.jpg", alt: "Panoramic Rooftop Over Tangier 5" },
  { category: 'interior', src: "https://i.postimg.cc/rsMQH6SR/Zoco-Riad-Tangier-Room.jpg", alt: "Lobby Detail 6" },
  { category: 'rooms', src: "https://i.postimg.cc/mDjvdr7n/tangier-zoco-riad-image-35.jpg", alt: "Polished Bathroom Setup 7" },
  { category: 'rooftop', src: "https://i.postimg.cc/6QFrksNp/1630993833.jpg", alt: "Terrace Layout Spot 8" },
  { category: 'interior', src: "https://i.postimg.cc/T2JkDwx8/8cc918d6.webp", alt: "Moroccan Lounge Arches 9" },
  { category: 'rooms', src: "https://i.postimg.cc/TPqFwPNK/627379781.jpg", alt: "Medina Suite Alcove Bedding 10" },
  { category: 'rooftop', src: "https://i.postimg.cc/vm78s9JK/b5eb0436-bc69-41d6-bce6-7b6ec5a9fcc1.avif", alt: "Sunset Over Straits 11" },
  { category: 'interior', src: "https://i.postimg.cc/zBXNYQSX/caption-(2).jpg", alt: "Tile Flooring Detail 12" },
  { category: 'rooms', src: "https://i.postimg.cc/7h5yfTWp/627382259.jpg", alt: "Suite Seating Desk 13" },
  { category: 'rooftop', src: "https://i.postimg.cc/bNKqS38t/efcd3789.avif", alt: "Rooftop Pergola Seating 14" },
  { category: 'interior', src: "https://i.postimg.cc/kMSC3WWn/caption-(3).jpg", alt: "Patio Central Fountain Unit 15" },
  { category: 'rooms', src: "https://i.postimg.cc/nrhq7n4w/1630993865.jpg", alt: "Vanity Space 16" },
  { category: 'breakfast', src: "https://i.postimg.cc/BbRt63MT/caption-(6).jpg", alt: "Terrace breakfast 17" },
  { category: 'interior', src: "https://i.postimg.cc/qMp5bKLP/6a98cda5.avif", alt: "Corridor Lighting 18" },
  { category: 'rooms', src: "https://i.postimg.cc/5Njw2NNg/images-(3).jpg", alt: "Superior Room Architecture 19" },
  { category: 'breakfast', src: "https://i.postimg.cc/LXXs35Wf/1630993861.jpg", alt: "breakfast  Ambiance 20" },
  { category: 'breakfast', src: "https://i.postimg.cc/XNBCR12z/44bf4a7a.avif", alt: "breakfast 20" },
  { category: 'breakfast', src: "https://i.postimg.cc/5tGtpbWn/caption-(4).jpg", alt: "breakfast 20" },
  { category: 'breakfast', src: "https://i.postimg.cc/DwwyT82B/caption-(5).jpg", alt: "breakfast 20" }
];

export default function Gallery() {
  const [filter, setFilter] = useState('all');

  const filteredItems = galleryItems.filter(item => filter === 'all' || item.category === filter);

  return (
    <section className="section-container" id="gallery">
      <h2 className="section-title">The Gallery</h2>
      <div className="gallery-filter-menu">
        <button className={`gallery-filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Views</button>
        <button className={`gallery-filter-btn ${filter === 'interior' ? 'active' : ''}`} onClick={() => setFilter('interior')}>Design</button>
        <button className={`gallery-filter-btn ${filter === 'rooms' ? 'active' : ''}`} onClick={() => setFilter('rooms')}>Rooms</button>
        <button className={`gallery-filter-btn ${filter === 'rooftop' ? 'active' : ''}`} onClick={() => setFilter('rooftop')}>Rooftop</button>
        <button className={`gallery-filter-btn ${filter === 'breakfast' ? 'active' : ''}`} onClick={() => setFilter('breakfast')}>breakfast</button>
      </div>

      <div className="gallery-masonry-grid">
        {filteredItems.map((item, index) => (
          <div key={index} className="gallery-image-wrapper">
            <img src={item.src} alt={item.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
