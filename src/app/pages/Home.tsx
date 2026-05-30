import { Hero } from '../components/Hero';
import { MenuCard } from '../components/MenuCard';
import { useCart } from '../context/CartContext';
import { menuData } from '../data/menuData';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Truck, Clock, Award } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const { addToCart } = useCart();

  const featuredItems = menuData.filter((item) => item.featured);
  const specialItems = menuData.filter((item) => item.special).slice(0, 3);

  const handleAddToCart = (item: any) => {
    addToCart(item);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <div className="min-h-screen">
      <Hero />

      {/* Featured Items */}
      <section className="py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl tracking-wider mb-4">Featured Dishes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Handpicked selections from our master chefs, showcasing the finest flavors of
              Japanese cuisine
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <MenuCard item={item} onAddToCart={handleAddToCart} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
            >
              <span className="tracking-wider">View Full Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Chef's Special */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl tracking-wider mb-4">Chef's Special</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Exclusive creations and premium selections prepared by our master sushi chef
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <MenuCard item={item} onAddToCart={handleAddToCart} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl tracking-wider mb-3">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Fresh ingredients delivered to your door within 30-45 minutes
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl tracking-wider mb-3">Made Fresh Daily</h3>
              <p className="text-muted-foreground">
                All dishes prepared fresh using traditional Japanese methods
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl tracking-wider mb-3">Premium Quality</h3>
              <p className="text-muted-foreground">
                Only the finest ingredients sourced from trusted suppliers
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 px-6 bg-card/50">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl tracking-wider mb-6">Visit Us</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Experience authentic Japanese dining in the heart of Brooklyn. Join us for lunch,
                dinner, or order online for pickup and delivery.
              </p>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <span className="text-foreground">Address:</span>
                  <br />
                  659 Washington Avenue, Brooklyn, NY
                </p>
                <p>
                  <span className="text-foreground">Hours:</span>
                  <br />
                  Mon-Thu: 11:30 AM - 10:00 PM
                  <br />
                  Fri-Sat: 11:30 AM - 11:00 PM
                  <br />
                  Sunday: 12:00 PM - 9:00 PM
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-lg overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1711700105959-937e707aad04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvciUyMGRhcmt8ZW58MXx8fHwxNzc0OTgzMTg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Restaurant Interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
