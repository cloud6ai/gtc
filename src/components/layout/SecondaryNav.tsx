import { useState, useEffect } from 'react';

/**
 * Secondary sticky navigation like Microsoft Cloud website
 * Appears below hero with smooth scroll links
 */
const SecondaryNav = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Overview', href: '#cloud-services' },
    { label: 'AI & Automation', href: '#ai-infrastructure' },
    { label: 'Customer Stories', href: '#products' },
    { label: 'Industry Solutions', href: '#infrastructure' },
    { label: 'Resources', href: '#about' },
  ];

  return (
    <nav
      className={`sticky top-16 z-40 bg-white border-b border-gray-200 transition-all duration-300 ${
        isSticky ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center overflow-x-auto">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-6 py-4 text-sm font-medium text-gray-700 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default SecondaryNav;
