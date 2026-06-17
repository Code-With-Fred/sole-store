import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../hooks/useCart';
import { cn } from '../../lib/utils';

const NAV_LINKS = [
  { label: 'All Shoes', to: '/shop' },
  { label: 'Sneakers', to: '/shop?category=sneakers' },
  { label: 'Running',  to: '/shop?category=running'  },
  { label: 'Formal',   to: '/shop?category=formal'   },
  { label: 'Boots',    to: '/shop?category=boots'    },
  { label: 'Sandals',  to: '/shop?category=sandals'  },
];

export function Header() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const { itemCount, openDrawer } = useCart();
  const location                  = useLocation();
  const isHome                    = location.pathname === '/';

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // Scroll-lock body when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          transparent ? 'bg-transparent' : 'bg-paper border-b border-line'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link
            to="/"
            className={cn(
              'font-display font-bold text-lg sm:text-xl tracking-tightest uppercase transition-colors z-10',
              transparent ? 'text-paper' : 'text-ink'
            )}
          >
            SOLE
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={cn(
                  'text-xs font-medium uppercase tracking-widest underline-reveal transition-colors',
                  transparent ? 'text-paper/80 hover:text-paper' : 'text-ash hover:text-ink'
                )}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/shop"
              className={cn(
                'p-2 transition-opacity hover:opacity-60',
                transparent ? 'text-paper' : 'text-ink'
              )}
              aria-label="Search"
            >
              <Search size={18} />
            </Link>

            <button
              onClick={openDrawer}
              className={cn(
                'relative p-2 transition-opacity hover:opacity-60',
                transparent ? 'text-paper' : 'text-ink'
              )}
              aria-label={`Cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
            >
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 text-[9px] font-bold bg-ink text-paper rounded-full">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* Hamburger — visible below lg */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className={cn(
                'lg:hidden p-2 transition-opacity hover:opacity-60',
                transparent && !menuOpen ? 'text-paper' : 'text-ink'
              )}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex"
                >
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu — sits behind header (z-40) so header bar stays on top */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-paper flex flex-col overflow-y-auto"
          >
            {/* Spacer for header */}
            <div className="h-14 sm:h-16 shrink-0" />

            <nav className="flex-1 flex flex-col justify-center px-6 py-10 gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between py-3 border-b border-line',
                        'text-2xl sm:text-3xl font-display font-bold uppercase tracking-tightest transition-colors',
                        isActive ? 'text-ink' : 'text-ash hover:text-ink'
                      )
                    }
                  >
                    {link.label}
                    <ArrowRight size={20} className="text-ash" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            {/* Mobile menu footer */}
            <div className="px-6 pb-10 flex flex-col gap-3">
              <button
                onClick={() => { setMenuOpen(false); openDrawer(); }}
                className="flex items-center justify-between w-full text-xs uppercase tracking-widest text-ash hover:text-ink transition-colors py-3 border-t border-line"
              >
                Cart{itemCount > 0 && ` (${itemCount})`}
                <ShoppingBag size={16} />
              </button>
              <p className="text-[10px] text-ash uppercase tracking-widest">
                © {new Date().getFullYear()} SOLE
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
