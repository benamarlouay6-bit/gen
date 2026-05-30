import { Link } from 'react-router';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-9xl tracking-wider text-primary mb-4">404</h1>
        <h2 className="text-3xl tracking-wider mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
