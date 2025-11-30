'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { motion } from 'framer-motion';
import VouchBotIcon from './VouchBotIcon';

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#cea24a] transition-colors duration-300">
    {icon}
  </a>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setMessage(''); // Clear message on input change
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage('');

    // Basic email validation
    if (!email) {
      setMessage('Email is required.');
      setMessageType('error');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage('Please enter a valid email address.');
      setMessageType('error');
      return;
    }

    // Simulate API call
    console.log('Submitting email:', email);
    // In a real app, you would send this to your backend
    setTimeout(() => {
      setMessage('Thank you for subscribing!');
      setMessageType('success');
      setEmail(''); // Clear email input
    }, 1000);
  };

  return (
    <footer className="bg-[#22266d] text-white">
      <div className="container mx-auto px-6 pt-20 pb-12">
        
        {/* Top Section: Logo, Links, and Socials */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Column 1: Logo & Tagline */}
          <div className="md:col-span-4 text-center md:text-left">
            <Link href="/" className="inline-block mb-4">
              <Image src="/logo.png" alt="Vouchlux Logo" width={140} height={35} />
            </Link>
            <p className="text-sm text-gray-300 max-w-xs mx-auto md:mx-0">
              Where trust becomes home. We build functional, durable, and luxurious smart homes.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-lg mb-4 text-[#cea24a]">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[#cea24a]">About Us</Link></li>
              <li><Link href="/developments" className="hover:text-[#cea24a]">Developments</Link></li>
              <li><Link href="/blog" className="hover:text-[#cea24a]">Insights</Link></li>
              <li><Link href="/contact" className="hover:text-[#cea24a]">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-lg mb-4 text-[#cea24a]">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/digital-certification" className="hover:text-[#cea24a]">Digital Certification</Link></li>
              <li><Link href="/services/ai-valuation" className="hover:text-[#cea24a]">AI Valuation</Link></li>
              <li><Link href="/services/global-marketplace" className="hover:text-[#cea24a]">Global Marketplace</Link></li>
              <li><Link href="/investment-portal" className="hover:text-[#cea24a]">Investment Portal</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="md:col-span-3 text-center md:text-left">
            <h4 className="font-bold text-lg mb-4 text-[#cea24a]">Get our Investor Report</h4>
            <form onSubmit={handleSubmit} className="flex w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-l-md text-sm placeholder-gray-500 text-[#22266d] focus:outline-none"
                value={email}
                onChange={handleChange}
                required
              />
              <button type="submit" className="bg-[#cea24a] text-[#22266d] font-bold px-4 py-2 rounded-r-md hover:bg-opacity-90 transition-colors">
                Sign Up
              </button>
            </form>
            {message && (
              <p className={`mt-2 text-sm ${messageType === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                {message}
              </p>
            )}
            <div className="mt-6">
              <h5 className="font-bold mb-3 text-center md:text-left">Follow Us</h5>
              <div className="flex justify-center md:justify-start space-x-5 text-xl">
                <SocialIcon href="https://facebook.com/vouchlux" icon={<FaFacebookF />} />
                <SocialIcon href="https://twitter.com/vouchlux" icon={<FaTwitter />} />
                <SocialIcon href="https://instagram.com/vouchlux" icon={<FaInstagram />} />
                <SocialIcon href="https://linkedin.com/company/vouchlux" icon={<FaLinkedinIn />} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Affiliations */}
        <div className="border-t border-white/20 pt-8 mt-8 text-center text-sm text-gray-400">
          <div className="flex justify-center items-center space-x-2 md:space-x-6 mb-4">
            <span className="font-bold">In affiliation with:</span>
            <span>REDAN</span>
            <span>LASRERA</span>
            <span>SCUML</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Vouchlux. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
