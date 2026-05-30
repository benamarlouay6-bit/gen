import { motion } from 'motion/react';
import { Award, Heart, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl tracking-wider mb-6">Our Story</h1>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Gen Japanese Restaurant brings the authentic flavors and traditions of Japan to
              Brooklyn, combining centuries-old techniques with modern culinary innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1567879866251-a8dcd972b7ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGNoZWYlMjBwcmVwYXJpbmclMjBvbWFrYXNlfGVufDF8fHx8MTc3NDk4MzE4OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Chef preparing sushi"
                className="w-full h-[500px] object-cover rounded-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-3xl tracking-wider">Tradition Meets Innovation</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2018, Gen has become Brooklyn's premier destination for authentic
                Japanese cuisine. Our master chefs, trained in Tokyo's finest establishments,
                bring decades of experience and a deep respect for traditional techniques.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every dish tells a story—from the carefully selected seasonal ingredients to the
                meticulous preparation methods passed down through generations. We believe in
                honoring the past while embracing the future of Japanese gastronomy.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our name "Gen" (源) means "source" or "origin" in Japanese, reflecting our
                commitment to authentic flavors and time-honored culinary traditions.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl tracking-wider mb-4">Quality First</h3>
              <p className="text-muted-foreground leading-relaxed">
                We source only the finest ingredients from trusted suppliers, ensuring every dish
                meets our exacting standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl tracking-wider mb-4">Made with Passion</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our chefs pour their heart and soul into every creation, treating each dish as a
                work of art.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl tracking-wider mb-4">Community Focused</h3>
              <p className="text-muted-foreground leading-relaxed">
                We're proud to be part of the Brooklyn community, serving our neighbors with warmth
                and hospitality.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Restaurant Image */}
      <section className="px-6 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[21/9] rounded-lg overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1711700105959-937e707aad04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvciUyMGRhcmt8ZW58MXx8fHwxNzc0OTgzMTg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Restaurant Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end justify-center pb-12">
              <div className="text-center">
                <p className="text-2xl md:text-3xl tracking-widest text-primary mb-2">
                  Experience Gen
                </p>
                <p className="text-muted-foreground">Where tradition meets excellence</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
