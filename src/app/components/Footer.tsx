import { Link } from 'react-router';
import { Clock3, Instagram, MapPin, Phone } from 'lucide-react';
import { siteDetails } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#0d0a09]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.7fr_0.8fr_0.6fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.34em] text-stone-500">Gen Brooklyn</p>
            <h2 className="mt-3 text-4xl text-white">
              {siteDetails.shortName} <span className="text-primary">{siteDetails.mark}</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-stone-400">{siteDetails.story}</p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Visit</p>
            <div className="mt-4 space-y-4 text-sm text-stone-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {siteDetails.addressLine1}
                  <br />
                  {siteDetails.addressLine2}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span>{siteDetails.phone}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Hours</p>
            <div className="mt-4 space-y-3 text-sm text-stone-300">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{siteDetails.deliveryHours}</span>
              </div>
              <div className="pl-7">{siteDetails.dineInHours}</div>
              <div className="pl-7">{siteDetails.weekendHours}</div>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Explore</p>
            <div className="mt-4 space-y-3 text-sm text-stone-300">
              <Link to="/menu" className="block transition-colors hover:text-white">
                Full menu
              </Link>
              <Link to="/about" className="block transition-colors hover:text-white">
                Our story
              </Link>
              <Link to="/contact" className="block transition-colors hover:text-white">
                Plan a visit
              </Link>
              <a
                href="https://instagram.com"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4 text-primary" />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-6 text-sm text-stone-500">
          © 2026 Gen Japanese Restaurant. Crafted around Gen&apos;s real menu, storefront, and dish
          photography.
        </div>
      </div>
    </footer>
  );
}
