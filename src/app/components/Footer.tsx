import { MapPin, Phone, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="text-2xl tracking-wider mb-4">
              <span className="text-foreground">GEN</span>
              <span className="text-primary ml-1">源</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Experience authentic Japanese cuisine crafted with traditional methods and the
              finest ingredients.
            </p>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-4">Location</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0" />
                <span>659 Washington Avenue<br />Brooklyn, NY</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 shrink-0" />
                <span>(718) 555-0123</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-4">Hours</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Mon-Thu: 11:30 AM - 10:00 PM</span>
              </div>
              <div className="ml-7">Fri-Sat: 11:30 AM - 11:00 PM</div>
              <div className="ml-7">Sunday: 12:00 PM - 9:00 PM</div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-4">Follow Us</h3>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="p-2 border border-border rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 border border-border rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 border border-border rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Gen Japanese Restaurant. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
