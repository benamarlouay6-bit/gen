import { motion } from 'motion/react';
import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { siteAssets, siteDetails } from '../data/siteContent';

export default function Contact() {
  return (
    <div className="min-h-screen pt-20">
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 max-w-3xl"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Visit Gen</p>
            <h1 className="mt-4 text-5xl text-white md:text-7xl">
              Plan a visit, pickup, or delivery night.
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-400">
              Everything here points back to the real restaurant: the Washington Avenue storefront,
              the printed menu, and the hours listed on Gen’s materials.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-[2.5rem] border border-white/8 bg-[#14100e] p-8"
            >
              <h2 className="text-3xl text-white">Reservation request</h2>
              <form className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <input
                    type="text"
                    placeholder="First name"
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-stone-100 outline-none focus:border-primary/40"
                  />
                  <input
                    type="text"
                    placeholder="Last name"
                    className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-stone-100 outline-none focus:border-primary/40"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-stone-100 outline-none focus:border-primary/40"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-stone-100 outline-none focus:border-primary/40"
                />
                <textarea
                  rows={5}
                  placeholder="Tell us if you’re planning dine-in, pickup, or a special occasion."
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-stone-100 outline-none focus:border-primary/40"
                />
                <Button className="h-12 rounded-full bg-primary px-6 text-sm uppercase tracking-[0.28em] text-primary-foreground hover:bg-primary/90">
                  Send request
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <div className="overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#14100e]">
                <img
                  src={siteAssets.storefrontImage}
                  alt="Gen Japanese Restaurant storefront"
                  className="h-72 w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
                    Neighborhood Location
                  </p>
                  <p className="mt-3 text-sm leading-7 text-stone-300">
                    A Washington Avenue storefront that feels grounded, local, and welcoming.
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[2rem] border border-white/8 bg-[#14100e] p-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 text-primary" />
                    <div className="text-sm leading-7 text-stone-300">
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">Address</p>
                      <p className="mt-2">{siteDetails.addressLine1}</p>
                      <p>{siteDetails.addressLine2}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[2rem] border border-white/8 bg-[#14100e] p-6">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-5 w-5 text-primary" />
                    <div className="text-sm leading-7 text-stone-300">
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">Phone</p>
                      <p className="mt-2">{siteDetails.phone}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[2rem] border border-white/8 bg-[#14100e] p-6">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 text-primary" />
                    <div className="text-sm leading-7 text-stone-300">
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">Email</p>
                      <p className="mt-2">{siteDetails.email}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-[2rem] border border-white/8 bg-[#14100e] p-6">
                  <div className="flex items-start gap-3">
                    <Clock3 className="mt-1 h-5 w-5 text-primary" />
                    <div className="text-sm leading-7 text-stone-300">
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">Hours</p>
                      <p className="mt-2">{siteDetails.deliveryHours}</p>
                      <p>{siteDetails.dineInHours}</p>
                      <p>{siteDetails.weekendHours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
