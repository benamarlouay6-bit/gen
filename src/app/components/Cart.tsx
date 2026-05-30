import { X, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useCart } from '../context/CartContext';
import { Button } from './ui/button';

export function Cart() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
  } = useCart();

  const serviceFee = cartItems.length > 0 ? 4 : 0;
  const taxes = cartTotal * 0.08875;
  const grandTotal = cartTotal + serviceFee + taxes;

  const handleCheckout = () => {
    toast.success('Checkout started', {
      description: 'Your Gen order summary is ready for pickup or delivery.',
    });
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-[#120f0d] shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          >
            <div className="border-b border-white/10 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-stone-300">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    Order summary
                  </div>
                  <h2 className="text-2xl text-white">Your table-side cart</h2>
                  <p className="mt-1 text-sm text-stone-400">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'} ready for checkout
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-full border border-white/10 p-2 text-stone-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center">
                  <ShoppingBag className="mb-4 h-14 w-14 text-stone-500" />
                  <p className="text-lg text-stone-200">Your cart is empty</p>
                  <p className="mt-2 text-sm leading-6 text-stone-400">
                    Add Gen favorites from the menu to build your dinner.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 60 }}
                        className="flex gap-4 rounded-[1.5rem] border border-white/8 bg-white/[0.04] p-4"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ objectPosition: item.imagePosition ?? 'center center' }}
                          className="h-20 w-20 rounded-2xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-sm text-white">{item.name}</h3>
                              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-stone-500">
                                {item.category}
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="rounded-full p-1.5 text-stone-400 transition-colors hover:bg-destructive/10 hover:text-destructive"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-2 text-sm text-primary">${item.price.toFixed(0)}</p>
                          <div className="mt-3 flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="rounded-full border border-white/10 p-1.5 text-stone-300 transition-colors hover:bg-white/5"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-5 text-center text-sm text-stone-200">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="rounded-full border border-white/10 p-1.5 text-stone-300 transition-colors hover:bg-white/5"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-white/10 bg-black/20 p-6">
                <div className="mb-5 rounded-[1.5rem] border border-white/8 bg-white/[0.04] p-4 text-sm text-stone-300">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span>Service & packing</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span>Estimated tax</span>
                    <span>${taxes.toFixed(2)}</span>
                  </div>
                  <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-base text-white">
                    <span>Total</span>
                    <span className="text-primary">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>
                <Button
                  onClick={handleCheckout}
                  className="h-12 w-full rounded-full bg-primary text-sm uppercase tracking-[0.28em] text-primary-foreground hover:bg-primary/90"
                >
                  Checkout
                </Button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-3 w-full text-sm text-stone-400 transition-colors hover:text-white"
                >
                  Continue browsing
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
