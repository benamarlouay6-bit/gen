import { Home, MenuIcon, ShoppingCart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export function MobileNav() {
  const location = useLocation();
  const { cartCount, setIsCartOpen } = useCart();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Menu', path: '/menu', icon: MenuIcon },
    { name: 'Cart', action: 'cart', icon: ShoppingCart },
    { name: 'Account', path: '/about', icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border">
      <div className="flex items-center justify-around px-2 py-3">
        {navItems.map((item) => {
          if (item.action === 'cart') {
            return (
              <button
                key={item.name}
                onClick={() => setIsCartOpen(true)}
                className="relative flex flex-col items-center gap-1 py-2 px-4"
              >
                <item.icon className="w-5 h-5 text-muted-foreground" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-0 right-2 w-4 h-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs"
                  >
                    {cartCount}
                  </motion.span>
                )}
                <span className="text-xs text-muted-foreground">{item.name}</span>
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
                className={`w-5 h-5 ${
                  isActive(item.path!) ? 'text-primary' : 'text-muted-foreground'
                }`}
              />
              <span
                className={`text-xs ${
                  isActive(item.path!) ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {item.name}
              </span>
              {isActive(item.path!) && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
