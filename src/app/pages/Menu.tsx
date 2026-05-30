import { useState } from 'react';
import { Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { MenuCard } from '../components/MenuCard';
import { useCart } from '../context/CartContext';
import { categories, menuData } from '../data/menuData';
import { menuBoardImages } from '../data/siteContent';

export default function Menu() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddToCart = (item: (typeof menuData)[number]) => {
    addToCart(item);
    toast.success(`${item.name} added to cart`);
  };

  const filteredItems = menuData.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query.length === 0 ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-20">
      <section className="border-b border-white/8 px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 max-w-3xl"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Real Menu Boards</p>
            <h1 className="mt-4 text-5xl text-white md:text-7xl">
              The Gen menu, reimagined for ordering.
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-400">
              Browse a modern card-based layout informed by Gen&apos;s actual printed menu and
              matched to the dish images you provided.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative max-w-xl">
              <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                placeholder="Search rolls, sashimi, desserts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-white/10 bg-white/[0.04] py-4 pl-14 pr-5 text-stone-100 outline-none transition-colors focus:border-primary/40"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {menuBoardImages.map((board) => (
                <article
                  key={board.title}
                  className="overflow-hidden rounded-[2rem] border border-white/8 bg-[#14100e]"
                >
                  <img
                    src={board.image}
                    alt={board.title}
                    className="h-64 w-full object-cover object-top"
                  />
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-[0.3em] text-stone-500">{board.title}</p>
                    <p className="mt-2 text-sm leading-7 text-stone-300">{board.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-20 z-40 border-b border-white/8 bg-[rgba(10,8,7,0.92)] backdrop-blur-xl">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-5 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm whitespace-nowrap uppercase tracking-[0.22em] transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-white/10 bg-white/[0.04] text-stone-300 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          {filteredItems.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-white/10 bg-white/[0.03] py-20 text-center">
              <p className="text-lg text-stone-300">No dishes matched your search.</p>
              <p className="mt-2 text-sm text-stone-500">Try another category or broader keyword.</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
