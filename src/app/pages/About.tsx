import { motion } from 'motion/react';
import { HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import { experienceGallery, siteAssets, siteDetails } from '../data/siteContent';

export default function About() {
  const values = [
    {
      title: 'Comfort First',
      description:
        'Gen’s story centers on feel-good Japanese food with a cozy neighborhood tone instead of ceremony for ceremony’s sake.',
      icon: HeartHandshake,
    },
    {
      title: 'Natural Ingredients',
      description:
        'The menu story emphasizes carefully chosen ingredients and natural flavors, which shaped the warm minimal palette across the site.',
      icon: Leaf,
    },
    {
      title: 'Modern Presentation',
      description:
        'The redesign keeps the experience clean and premium while staying visibly tied to Gen’s real menu and dish photography.',
      icon: Sparkles,
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm uppercase tracking-[0.35em] text-primary">Our Story</p>
            <h1 className="mt-4 text-5xl text-white md:text-7xl">
              Comfort Japanese, served with Brooklyn warmth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-400">{siteDetails.story}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-400">
              The printed menu describes Gen as a place built around cozy dining, natural flavors,
              and good sake. That tone guided the redesign just as much as the food photography did.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#14100e]"
          >
            <img
              src={siteAssets.menuStoryImage}
              alt="Gen menu story and service details"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[2rem] border border-white/8 bg-[#14100e] p-8"
              >
                <value.icon className="h-8 w-8 text-primary" />
                <h2 className="mt-5 text-2xl text-white">{value.title}</h2>
                <p className="mt-3 text-sm leading-7 text-stone-400">{value.description}</p>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {experienceGallery.slice(0, 2).map((entry, index) => (
              <motion.article
                key={entry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="overflow-hidden rounded-[2rem] border border-white/8 bg-[#14100e]"
              >
                <img
                  src={entry.image}
                  alt={entry.title}
                  style={{ objectPosition: entry.imagePosition }}
                  className="h-80 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl text-white">{entry.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-stone-400">{entry.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
