import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Clock3, MapPin, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Hero } from '../components/Hero';
import { MenuCard } from '../components/MenuCard';
import { menuData } from '../data/menuData';
import {
  experienceGallery,
  menuBoardImages,
  serviceMoments,
  siteAssets,
  siteDetails,
} from '../data/siteContent';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { addToCart } = useCart();

  const featuredItems = menuData.filter((item) => item.featured).slice(0, 4);
  const specialItems = menuData.filter((item) => item.special).slice(0, 3);

  const handleAddToCart = (item: (typeof menuData)[number]) => {
    addToCart(item);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Built from Gen</p>
            <h2 className="mt-4 max-w-xl text-5xl text-white md:text-6xl">
              A warm Japanese dining story, not a generic restaurant template.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-400">{siteDetails.story}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs uppercase tracking-[0.28em]">Neighborhood</span>
                </div>
                <p className="text-sm leading-7 text-stone-300">
                  {siteDetails.addressLine1}
                  <br />
                  {siteDetails.addressLine2}
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-5">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <Clock3 className="h-4 w-4" />
                  <span className="text-xs uppercase tracking-[0.28em]">Hours</span>
                </div>
                <p className="text-sm leading-7 text-stone-300">{siteDetails.deliveryHours}</p>
                <p className="text-sm leading-7 text-stone-300">{siteDetails.weekendHours}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid gap-5 md:grid-cols-2"
          >
            {menuBoardImages.map((board, index) => (
              <article
                key={board.title}
                className={`overflow-hidden rounded-[2rem] border border-white/8 bg-[#14100e] ${
                  index === 0 ? 'md:translate-y-10' : ''
                }`}
              >
                <img
                  src={board.image}
                  alt={board.title}
                  className="h-[420px] w-full object-cover object-top"
                />
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-stone-500">{board.title}</p>
                  <p className="mt-2 text-sm leading-7 text-stone-300">{board.subtitle}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-primary">Featured Dishes</p>
              <h2 className="mt-4 text-5xl text-white md:text-6xl">
                Signature plates with real Gen imagery.
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.26em] text-stone-300 transition-colors hover:text-white"
            >
              View full menu
              <ArrowRight className="h-4 w-4 text-primary" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <MenuCard item={item} onAddToCart={handleAddToCart} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Experience</p>
            <h2 className="mt-4 text-5xl text-white md:text-6xl">
              From storefront to table, the atmosphere stays personal.
            </h2>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-12">
            {experienceGallery.map((entry, index) => (
              <motion.article
                key={entry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className={`group overflow-hidden rounded-[2rem] border border-white/8 bg-[#14100e] ${
                  index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                } ${index === 1 ? 'lg:col-span-5' : ''} ${index === 2 ? 'lg:col-span-4' : ''} ${
                  index === 3 ? 'lg:col-span-8' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    style={{ objectPosition: entry.imagePosition }}
                    className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-white">{entry.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-stone-400">{entry.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-28 rounded-[2.25rem] border border-white/8 bg-[#120f0d] p-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.3em] text-stone-300">
              <Sparkles className="h-4 w-4 text-primary" />
              Ordering UX
            </div>
            <h2 className="mt-6 text-5xl text-white">A cleaner flow for pickup, delivery, and checkout.</h2>
            <div className="mt-8 space-y-5">
              {serviceMoments.map((moment) => (
                <div
                  key={moment.title}
                  className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5"
                >
                  <h3 className="text-lg text-white">{moment.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-400">{moment.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {specialItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <MenuCard item={item} onAddToCart={handleAddToCart} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto grid max-w-[1440px] gap-8 overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#14100e] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 md:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Visit Gen</p>
            <h2 className="mt-4 text-5xl text-white md:text-6xl">
              Plan a dinner that feels intimate from the first click.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-400">
              Use the menu to build your order, then visit for dine-in, pickup, or delivery within
              Gen&apos;s evening window.
            </p>
            <div className="mt-8 space-y-3 text-stone-300">
              <p>{siteDetails.addressLine1}</p>
              <p>{siteDetails.addressLine2}</p>
              <p>{siteDetails.phone}</p>
              <p>{siteDetails.email}</p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm uppercase tracking-[0.28em] text-primary-foreground"
              >
                Reserve a visit
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-sm uppercase tracking-[0.28em] text-white"
              >
                Explore the menu
              </Link>
            </div>
          </div>
          <div className="min-h-[320px]">
            <img
              src={siteAssets.storefrontImage}
              alt="Gen Japanese Restaurant storefront"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
