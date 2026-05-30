import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, Phone, ShoppingCart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { siteDetails } from '../data/siteContent';

export function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Story', path: '/about' },
    { name: 'Visit', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[rgba(10,8,7,0.84)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <div className="text-2xl tracking-[0.2em] text-white">
              GEN <span className="text-primary">{siteDetails.mark}</span>
            </div>
            <div className="hidden text-xs uppercase tracking-[0.3em] text-stone-500 lg:block">
              Japanese Restaurant
            </div>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm uppercase tracking-[0.26em] transition-colors ${
                  isActive(link.path) ? 'text-white' : 'text-stone-400 hover:text-white'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-[29px] left-0 right-0 h-px bg-primary"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:7183983550"
              className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-stone-200 transition-colors hover:border-primary/40 hover:text-white lg:flex"
            >
              <Phone className="h-4 w-4 text-primary" />
              {siteDetails.phone}
            </a>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-full border border-white/10 p-2.5 text-stone-200 transition-colors hover:border-primary/40 hover:text-white"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="rounded-full border border-white/10 p-2.5 text-stone-200 transition-colors hover:border-primary/40 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed left-0 right-0 top-20 z-40 border-b border-white/8 bg-[#120f0d] md:hidden"
          >
            <div className="space-y-5 px-6 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-lg ${
                    isActive(link.path) ? 'text-primary' : 'text-stone-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:7183983550"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm uppercase tracking-[0.22em] text-stone-200"
              >
                <Phone className="h-4 w-4 text-primary" />
                {siteDetails.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
