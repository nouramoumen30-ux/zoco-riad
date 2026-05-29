import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingModal from './components/BookingModal';
import About from './components/About';
import Rooms from './components/Rooms';
import Gallery from './components/Gallery';
import GuestPortal from './components/GuestPortal';
import Location from './components/Location';
import Facilities from './components/Facilities';
import Rules from './components/Rules';
import Faq from './components/Faq';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import SocialBar from './components/SocialBar';
import CookieBanner from './components/CookieBanner';
import { BookingDetails } from './types';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);

  const handleCheckAvailability = (details: BookingDetails) => {
    setBookingDetails(details);
    setIsBookingOpen(true);
  };

  const handleBookClick = () => {
    setIsBookingOpen(true);
  };

  return (
    <>
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        bookingDetails={bookingDetails} 
      />
      <SocialBar />
      <Header onBookClick={handleBookClick} />
      <Hero onCheckAvailability={handleCheckAvailability} />
      <About />
      <Rooms />
      <Gallery />
      <GuestPortal />
      <Location />
      <Facilities />
      <Rules />
      <Faq />
      <Reviews />
      <CookieBanner />
      <Footer />
    </>
  );
}
