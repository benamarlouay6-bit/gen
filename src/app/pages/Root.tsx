import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Cart } from '../components/Cart';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { Toaster } from '../components/ui/sonner';

export default function Root() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <Cart />
      <MobileNav />
      <Toaster position="bottom-right" />
    </div>
  );
}