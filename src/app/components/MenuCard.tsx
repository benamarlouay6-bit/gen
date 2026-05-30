import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { MenuItem } from '../context/CartContext';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuCard({ item, onAddToCart }: MenuCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-[1.75rem] border border-white/8 bg-[linear-gradient(180deg,rgba(25,20,17,0.96),rgba(16,13,11,0.96))] shadow-[0_18px_60px_rgba(0,0,0,0.28)] transition-all duration-300 hover:border-primary/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          style={{ objectPosition: item.imagePosition ?? 'center center' }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full border border-white/12 bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-stone-100">
            {item.category}
          </span>
          {item.special && (
            <span className="rounded-full bg-primary px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-primary-foreground">
              Chef&apos;s Pick
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-xl leading-tight text-white">{item.name}</h3>
          <span className="shrink-0 text-base tracking-[0.12em] text-primary">
            ${item.price.toFixed(0)}
          </span>
        </div>
        <p className="mb-5 line-clamp-3 text-sm leading-6 text-stone-400">{item.description}</p>
        <button
          onClick={() => onAddToCart(item)}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-sm uppercase tracking-[0.24em] text-stone-100 transition-all duration-300 hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
        >
          <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
          Add to cart
        </button>
      </div>
    </motion.div>
  );
}
