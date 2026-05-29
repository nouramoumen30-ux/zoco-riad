import { useState } from 'react';

const faqs = [
  {
    question: "What type of breakfast does Zoco Riad serve?",
    answer: <>
      Guests who have stayed at Zoco Riad have given our breakfast a highly exceptional rating of **9.9**. 
      <br/><br/>The property serves the following breakfast options:
      <ul>
          <li>Buffet style breakfast</li>
      </ul>
    </>
  },
  {
    question: "What room options can I book at Zoco Riad?",
    answer: <>
      Zoco Riad offers the following distinct accommodation options for guests:
      <ul>
          <li>Double Room settings</li>
          <li>Twin or Double Room settings</li>
          <li>Twin Room layouts</li>
      </ul>
    </>
  },
  {
    question: "What are the check-in and check-out hours?",
    answer: "Check-in registration at Zoco Riad is open starting from **14:00 onwards**, and departure/check-out configurations are available up until **12:00 noon**."
  },
  {
    question: "How much does a stay at Zoco Riad cost?",
    answer: "The dynamic rates fixed by Zoco Riad can vary depending on your specific stay conditions (e.g., the dates you have selected, room constraints, hotel booking parameters, etc.). Please select your exact calendar dates above to quickly view current real-time prices."
  },
  {
    question: "Is Zoco Riad located near the Tangier city center?",
    answer: "Zoco Riad is ideally situated just **200 meters away** from the absolute heart and cultural center of Tangier."
  },
  {
    question: "Is Zoco Riad located close to the beach?",
    answer: "The nearest swimming and scenic coastline beach is located just **1,000 meters (1 km) away** from the Zoco Riad premises."
  }
];

export default function Faq() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    if (openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter(i => i !== index));
    } else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  return (
    <section className="section-container faq-section" id="faq">
      <h2 className="section-title">FAQ about Zoco Riad</h2>
      
      <div className="faq-grid">
        <div className="faq-column">
          {faqs.slice(0, 3).map((faq, i) => (
            <div key={i} className={`faq-card ${openIndexes.includes(i) ? 'active' : ''}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(i)}>{faq.question}</button>
              <div className="faq-panel" style={{ maxHeight: openIndexes.includes(i) ? '500px' : '0' }}>
                <div className="faq-content">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-column">
          {faqs.slice(3).map((faq, i) => (
            <div key={i + 3} className={`faq-card ${openIndexes.includes(i + 3) ? 'active' : ''}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(i + 3)}>{faq.question}</button>
              <div className="faq-panel" style={{ maxHeight: openIndexes.includes(i + 3) ? '500px' : '0' }}>
                <div className="faq-content">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
