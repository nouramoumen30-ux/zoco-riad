import { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const changeLanguage = (lang: string, e: React.MouseEvent) => {
    e.preventDefault();
    alert("Language swap sequence triggered natively for segment: " + lang);
    setIsLangOpen(false);
  };

  return (
    <header id="global-header">
      <div className="menu-container">
        <a href="#" className="logo-link" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}) }}>
          <img src="https://i.ibb.co/35C15Y8f/image-c83568.png" alt="Zoco Riad Logo" className="logo-img" />
        </a>
        
        <nav>
          <ul>
            <li><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}) }}>Home</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About</a></li>
            <li><a href="#rooms" onClick={(e) => { e.preventDefault(); scrollToSection('rooms') }}>Our Rooms</a></li>
            <li><a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery') }}>Gallery</a></li>
            <li><a href="#location" onClick={(e) => { e.preventDefault(); scrollToSection('location') }}>Location</a></li>
            <li><a href="#facilities" onClick={(e) => { e.preventDefault(); scrollToSection('facilities') }}>Facilities</a></li>
            <li><a href="#rules" onClick={(e) => { e.preventDefault(); scrollToSection('rules') }}>House Rules</a></li>
            <li><a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq') }}>FAQ</a></li>
            <li><a href="#guest-portal" onClick={(e) => { e.preventDefault(); scrollToSection('guest-portal') }}>Guest Space</a></li>
            <li><a href="#reviews" onClick={(e) => { e.preventDefault(); scrollToSection('reviews') }}>Reviews</a></li>
          </ul>
        </nav>
        
        <div className="nav-right-block">
          <div className="lang-selector-wrapper" ref={langRef}>
            <button className="lang-select-btn" onClick={() => setIsLangOpen(!isLangOpen)}>
              EN ▾
            </button>
            <ul className={`lang-dropdown-menu ${isLangOpen ? 'show' : ''}`} id="lang-dropdown">
              <li><a href="#" onClick={(e) => changeLanguage('en', e)}>English</a></li>
              <li><a href="#" onClick={(e) => changeLanguage('fr', e)}>Français</a></li>
            </ul>
          </div>
          <span className="guest-portal-trigger" onClick={() => scrollToSection('guest-portal')}>Sign In</span>
          <button className="cta-btn" onClick={onBookClick}>Book</button>
        </div>
      </div>
    </header>
  );
}
