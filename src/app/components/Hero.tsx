import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Clock3, MapPin, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { siteAssets, siteDetails } from '../data/siteContent';

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={siteAssets.specialsGridImage}
          alt="Signature dishes from Gen Japanese Restaurant"
          className="h-full w-full object-cover object-[65%_12%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,8,7,0.92)_0%,rgba(10,8,7,0.72)_42%,rgba(10,8,7,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,164,106,0.2),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(172,80,44,0.18),transparent_30%)]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1440px] items-center px-6 pb-16 pt-28 lg:px-8">
        <div className="grid w-full gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-stone-200 backdrop-blur-sm"
            >
              <span className="text-primary">Comfort Japanese</span>
              <span className="h-1 w-1 rounded-full bg-white/40" />
              <span>Built from Gen&apos;s real menu and dining imagery</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="mb-4 text-sm uppercase tracking-[0.45em] text-stone-400">
                {siteDetails.tagline}
              </p>
              <h1 className="max-w-4xl text-6xl leading-[0.95] text-white md:text-7xl lg:text-8xl">
                {siteDetails.shortName}
                <span className="ml-4 text-primary">{siteDetails.mark}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300 md:text-xl">
                Premium Japanese dining shaped by real dishes, a neighborhood storefront, and the
                calm, warm mood of an established Brooklyn favorite.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link to="/menu">
                <Button className="h-[52px] rounded-full bg-primary px-7 text-sm uppercase tracking-[0.28em] text-primary-foreground hover:bg-primary/90">
                  Start Order
                  <ShoppingBag className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  variant="outline"
                  className="h-[52px] rounded-full border-white/20 bg-black/20 px-7 text-sm uppercase tracking-[0.28em] text-white hover:bg-white/10"
                >
                  Plan Your Visit
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 grid gap-4 text-sm text-stone-200 sm:grid-cols-2"
            >
              <div className="rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <MapPin className="h-4 w-4" />
                  <span className="uppercase tracking-[0.24em]">Address</span>
                </div>
                <p>{siteDetails.addressLine1}</p>
                <p>{siteDetails.addressLine2}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <Clock3 className="h-4 w-4" />
                  <span className="uppercase tracking-[0.24em]">Tonight</span>
                </div>
                <p>{siteDetails.deliveryHours}</p>
                <p>{siteDetails.dineInHours}</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="hidden lg:block"
          >
            <div className="ml-auto max-w-md space-y-5">
              <div className="rounded-[2rem] border border-white/10 bg-[#15110f]/85 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.35em] text-stone-400">
                  Signature Focus
                </p>
                <p className="mt-3 text-2xl text-white">
                  Dragon Roll, sashimi, karaage, and matcha desserts.
                </p>
                <img
                  src={siteAssets.smallPlatesGridImage}
                  alt="Gen dessert and small plate details"
                  className="mt-5 h-56 w-full rounded-[1.5rem] object-cover object-top"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="rounded-[1.75rem] border border-white/10 bg-black/35 p-4 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Service</p>
                  <p className="mt-3 text-lg text-white">Pickup, dine in, and evening delivery.</p>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-black/35 p-4 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Mood</p>
                  <p className="mt-3 text-lg text-white">Dark, warm, intimate, and neighborhood-led.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
