import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-md"
      >
        <p className="text-[clamp(6rem,20vw,14rem)] font-display font-bold leading-none tracking-tightest text-smoke select-none">
          404
        </p>
        <h1 className="text-hero uppercase -mt-4 mb-4">Lost Step</h1>
        <p className="text-sm text-ash mb-10">
          This page doesn't exist — but our shoes do.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <Button variant="primary" size="lg">Back to Home</Button>
          </Link>
          <Link to="/shop">
            <Button variant="secondary" size="lg">Browse Products</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
