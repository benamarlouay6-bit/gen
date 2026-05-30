import { Home, MapPin, MenuIcon, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';

export function MobileNav() {
  const location = useLocation();
  const { cartCount, setIsCartOpen } = useCart();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Menu', path: '/menu', icon: MenuIcon },
    { name: 'Visit', path: '/contact', icon: MapPin },
    { name: 'Cart', action: 'cart', icon: ShoppingCart },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/8 bg-[rgba(10,8,7,0.94)] backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-around px-2 py-3">
        {navItems.map((item) => {
          if (item.action === 'cart') {
            return (
              <button
                key={item.name}
                onClick={() => setIsCartOpen(true)}
                className="relative flex flex-col items-center gap-1 py-2 px-4"
              >
                <item.icon className="h-5 w-5 text-stone-300" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-2 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground"
                  >
                    {cartCount}
                  </motion.span>
                )}
                <span className="text-xs text-stone-400">{item.name}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path!}
              className="relative flex flex-col items-center gap-1 py-2 px-4"
            >
              <item.icon
                className={`h-5 w-5 ${
                  isActive(item.path!) ? 'text-primary' : 'text-stone-300'
                }`}
              />
              <span
                className={`text-xs ${
                  isActive(item.path!) ? 'text-primary' : 'text-stone-400'
                }`}
              >
                {item.name}
              </span>
              {isActive(item.path!) && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-0 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
