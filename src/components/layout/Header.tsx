import { useState, useEffect } from 'react';
import Container from './Container';
import logo from './logo.jpg';

/**
 * Header component with sticky navigation
 * Features clean Microsoft/AWS-style navigation with subtle shadow on scroll
 */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'Cloud Services', href: '#cloud-services' },
    { label: 'Infrastructure', href: '#infrastructure' },
    { label: 'AI & Automation', href: '#ai-infrastructure' },
    { label: 'Products', href: '#products' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-gradient-to-r from-blue-600 to-blue-700'
      }`}
    >
      <Container>
        <nav className="flex items-center justify-between h-16">
          {/* Logo - Blended into blue ribbon */}
          <a href="#hero" className="flex items-center gap-2.5 hover:opacity-90 transition-all duration-300">
            <div className={`rounded-md p-1 transition-all duration-300 ${
              isScrolled ? 'bg-blue-600' : 'bg-blue-800/40'
            }`}>
              <img src={logo} alt="GlobalTechnoCorp" className="h-8 w-auto" />
            </div>
            <span className={`text-lg font-semibold tracking-tight ${
              isScrolled 
                ? 'text-blue-700' 
                : 'text-white'
            }`}>
              GlobalTechnoCorp
            </span>
          </a>

          {/* Desktop Navigation - Enterprise Style */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`relative transition-all duration-200 px-4 py-2 text-sm font-medium group ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-blue-600' 
                    : 'text-white hover:text-blue-100'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-200 ${
                  isScrolled ? 'bg-blue-600' : 'bg-white'
                }`}></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-2 text-gray-700 hover:text-blue-accent transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </Container>
    </header>
  );
};

export default Header;
