import { Plus } from 'lucide-react';
import { MenuItem } from '../context/CartContext';
import { motion } from 'motion/react';

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuCard({ item, onAddToCart }: MenuCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {item.special && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs tracking-wider uppercase rounded-full">
            Chef's Special
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-base tracking-wide">{item.name}</h3>
          <span className="text-primary tracking-wide ml-3 shrink-0">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {item.description}
        </p>
        <button
          onClick={() => onAddToCart(item)}
          className="w-full py-2.5 px-4 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn"
        >
          <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300" />
          <span className="text-sm tracking-wide">Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
}
