'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

// --- Type Definitions ---
interface NavLinkItem {
  href: string;
  label: string;
  isDropdown?: false;
}
interface NavDropdownItem {
  label: string;
  isDropdown: true;
  submenu: NavLinkItem[];
}
type NavItem = NavLinkItem | NavDropdownItem;

// --- Main Header Component ---
export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavItem[] = [
    { href: "/about", label: "About" },
    { href: "/developments", label: "Developments" },
    {
      label: "Services",
      isDropdown: true,
      submenu: [
        { href: "/services/digital-certification", label: "Digital Certification" },
        { href: "/services/ai-valuation", label: "AI Valuation" },
        { href: "/services/fraud-detection", label: "Fraud Detection" },
        { href: "/services/asset-financing", label: "Asset Financing" },
        { href: "/services/global-marketplace", label: "Global Marketplace" },
        { href: "/services/insurance-solutions", label: "Insurance Solutions" },
        { href: "/services/fractional-ownership", label: "Fractional Ownership" },
      ]
    },
    { href: "/investment-portal", label: "Invest" },
    { href: "/blog", label: "Insights" },
  ];
  
  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMobileMenuOpen]);

  return (
    <header className={`fixed w-full top-0 z-50 transition-colors duration-300 ${hasScrolled ? 'header-scrolled' : 'header-transparent'}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="z-50">
          <Image src="/logo.png" alt="Vouchlux Logo" width={120} height={30} priority />
        </Link>

        {/* --- Desktop Navigation --- */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link, index) =>
            link.isDropdown ? (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setIsServicesDropdownOpen(true)}
                onMouseLeave={() => setIsServicesDropdownOpen(false)}
              >
                <button className="flex items-center hover:text-[#cea24a] transition-colors duration-300">
                  {link.label} <FiChevronDown size={16} className="ml-1" />
                </button>
                <AnimatePresence>
                  {isServicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      style={{ backgroundColor: '#22266d', borderColor: '#3746d3' }}
                      className="absolute z-10 top-full left-0 w-56 rounded-md shadow-lg py-1 border-t-2"
                    >
                      {link.submenu.map((subLink, subIndex) => (
                        <Link key={subIndex} href={subLink.href} className="block px-4 py-2 text-sm text-white hover:bg-[#3746d3] transition-colors duration-300">
                          {subLink.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={index} href={link.href} className="hover:text-[#cea24a] transition-colors duration-300">
                {link.label}
              </Link>
            )
          )}
          <Link href="/contact" className="btn btn-primary ml-4 !px-4 !py-2">
            Contact
          </Link>
        </div>

        {/* --- Mobile Menu Button --- */}
        <div className="md:hidden z-50">
          <AnimatedHamburgerButton isOpen={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        </div>
      </nav>
      
      {/* --- Full-Screen Mobile Menu --- */}
      <AnimatePresence>
        {isMobileMenuOpen && <MobileMenu navLinks={navLinks} onClose={() => setIsMobileMenuOpen(false)} />}
      </AnimatePresence>
    </header>
  );
}

// --- Animated Hamburger Icon Component ---
const AnimatedHamburgerButton = ({ isOpen, onClick }) => (
  <button onClick={onClick} className="w-6 h-6 relative focus:outline-none" aria-label="Toggle Menu">
    <motion.div
      animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-0.5 bg-white absolute"
      style={{ top: '35%' }}
    />
    <motion.div
      animate={{ opacity: isOpen ? 0 : 1 }}
      transition={{ duration: 0.15 }}
      className="w-full h-0.5 bg-white absolute"
      style={{ top: '50%' }}
    />
    <motion.div
      animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-0.5 bg-white absolute"
      style={{ top: '65%' }}
    />
  </button>
);

// --- Full-Screen Mobile Menu Component ---
const MobileMenu = ({ navLinks, onClose }) => {
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  
  const menuVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
  };
  
  const listVariants = {
    hidden: { },
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      className="fixed inset-0 bg-[#22266d] text-white flex flex-col items-center justify-center z-40"
    >
      <motion.nav variants={listVariants} initial="hidden" animate="visible" className="flex flex-col items-center space-y-6 text-2xl">
        {navLinks.map((link) => (
          link.isDropdown ? (
            <motion.div key={link.label} variants={itemVariants} className="flex flex-col items-center">
              <button onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)} className="flex items-center">
                {link.label} <FiChevronDown className={`ml-2 transform transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isMobileServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex flex-col items-center space-y-4 mt-4 text-xl"
                  >
                    {link.submenu.map((subLink) => (
                      <Link key={subLink.href} href={subLink.href} onClick={onClose} className="text-gray-300 hover:text-[#cea24a]">
                        {subLink.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div key={link.href} variants={itemVariants}>
              <Link href={link.href} onClick={onClose} className="hover:text-[#cea24a]">
                {link.label}
              </Link>
            </motion.div>
          )
        ))}
        <motion.div variants={itemVariants}>
          <Link href="/contact" onClick={onClose} className="btn btn-primary mt-4">
            Contact
          </Link>
        </motion.div>
      </motion.nav>
    </motion.div>
  );
};
