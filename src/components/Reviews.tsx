export default function Reviews() {
  return (
    <section className="reviews-section" id="reviews">
      <div className="score-badge" style={{ fontSize: '24px', fontWeight: 600, color: 'var(--color-charcoal)' }}>9.4 / 10</div>
      <div className="score-sub" style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>Top Rated Customer Experiences</div>
      
      <div className="reviews-grid-panel">
        {/* Review 1: Anne */}
        <div className="review-card-item">
          <div>
            <div className="reviewer-meta">
              <div className="reviewer-avatar anne">A</div>
              <div className="reviewer-info">
                <h5>Anne</h5>
                <span>🇫🇷 France</span>
              </div>
            </div>
            <p>"My stay at Zoco Riad in the heart of the Tangier Medina went exceptionally well. Everything came together perfectly to make me feel completely comfortable, offering a particularly pleasant and polished atmosphere. The breakfast was an absolute highlight..."</p>
          </div>
          <a href="#" className="review-link" onClick={(e) => e.preventDefault()}>Learn more</a>
        </div>

        {/* Review 2: Alexandra */}
        <div className="review-card-item">
          <div>
            <div className="reviewer-meta">
              <div className="reviewer-avatar alex">A</div>
              <div className="reviewer-info">
                <h5>Alexandra</h5>
                <span>🇫🇷 France</span>
              </div>
            </div>
            <p>"The staff is incredibly kind and helpful! Excellent homemade breakfast. Pristine, clean rooms. Perfectly ideal location to explore and visit all the iconic, landmark spots in the city."</p>
          </div>
          <a href="#" className="review-link" onClick={(e) => e.preventDefault()}>Learn more</a>
        </div>

        {/* Review 3: Louise */}
        <div className="review-card-item">
          <div>
            <div className="reviewer-meta">
              <div className="reviewer-avatar louise">L</div>
              <div className="reviewer-info">
                <h5>Louise</h5>
                <span>🇫🇷 France</span>
              </div>
            </div>
            <p>"Super friendly and highly available staff ready to assist at any moment (even during the holy month of Ramadan). A breakfast fit for royalty. Incredibly charming rooms and extremely comfortable beds. Unmatched, breathtaking vistas straight from the rooftop terrace."</p>
          </div>
          <a href="#" className="review-link" onClick={(e) => e.preventDefault()}>Learn more</a>
        </div>
      </div>
    </section>
  );
}
