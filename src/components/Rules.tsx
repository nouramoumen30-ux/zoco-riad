export default function Rules() {
  return (
    <section className="section-container" id="rules">
      <h2 className="section-title">House Rules</h2>
      <p style={{ textAlign: 'center', fontWeight: 300, marginTop: '-30px', marginBottom: '30px' }}>
        Zoco Riad gladly accommodates special requests. Add yours during the next booking step!
      </p>
      
      <div className="rules-table">
        <div className="rules-row">
          <div className="rules-label">🧳 Check-In</div>
          <div className="rules-value">From 14:00 to 22:00</div>
        </div>
        <div className="rules-row">
          <div className="rules-label">🚪 Check-Out</div>
          <div className="rules-value">Available 24 hours a day</div>
        </div>
        <div className="rules-row">
          <div className="rules-label">ℹ️ Cancellation / Prepayment</div>
          <div className="rules-value">Cancellation and prepayment conditions vary based on your selected accommodation typology. Please verify the specific conditions that apply to each option when making your choice.</div>
        </div>
        <div className="rules-row">
          <div className="rules-label">👨‍👩‍👧‍👦 Children and Beds</div>
          <div className="rules-value">
            <div className="rules-sub-title">Child Policies</div>
            <p style={{ marginBottom: '12px' }}>Children of 1 year and older are welcome at the property. To view accurate pricing structures and occupancy data relative to your group size, please add the exact number of children and their corresponding ages to your availability search parameters.</p>
            <div className="rules-sub-title">Crib and Extra Bed Policies</div>
            <p>The total number of cribs permitted depends entirely on the specific room option chosen. Please consult your selected room unit details for more information. This establishment does not provide extra beds. All cribs remain strictly subject to real-time availability.</p>
          </div>
        </div>
        <div className="rules-row">
          <div className="rules-label">🔞 Age Restrictions</div>
          <div className="rules-value">There are no minimum age restrictions relative to check-in or registration.</div>
        </div>
        <div className="rules-row">
          <div className="rules-label">🐾 Pets</div>
          <div className="rules-value">Pets and domestic animals are strictly not permitted within the hotel premises.</div>
        </div>
        <div className="rules-row">
          <div className="rules-label">🚭 Smoking Parameters</div>
          <div className="rules-value">This boutique accommodation is strictly non-smoking across all rooms and interior structures.</div>
        </div>
        <div className="rules-row">
          <div className="rules-label">🎉 Gatherings & Parties</div>
          <div className="rules-value">Social parties, celebratory events, and large gatherings are strictly prohibited.</div>
        </div>
      </div>
    </section>
  );
}
