import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, PlayCircle, ArrowRight } from 'lucide-react';

const LINKS = {
  Shop: [
    { label: 'All Products', to: '/shop' },
    { label: 'Sneakers',     to: '/shop?category=sneakers' },
    { label: 'Running',      to: '/shop?category=running'  },
    { label: 'Formal',       to: '/shop?category=formal'   },
    { label: 'Boots',        to: '/shop?category=boots'    },
    { label: 'Sandals',      to: '/shop?category=sandals'  },
  ],
  Company: [
    { label: 'About',          to: '/' },
    { label: 'Sustainability', to: '/' },
    { label: 'Careers',        to: '/' },
    { label: 'Press',          to: '/' },
  ],
  Support: [
    { label: 'Sizing Guide',       to: '/' },
    { label: 'Shipping & Returns', to: '/' },
    { label: 'Care Guide',         to: '/' },
    { label: 'Contact',            to: '/' },
  ],
};

export function Footer() {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="bg-ink text-paper mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">

        {/* Top grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-paper/10">
          {/* Brand column — full row on xs */}
          <div className="col-span-2 sm:col-span-1">
            <Link to="/" className="font-display font-bold text-2xl tracking-tightest uppercase">
              SOLE
            </Link>
            <p className="mt-3 text-xs text-paper/50 leading-relaxed max-w-xs">
              Premium footwear crafted with intention. Built to last. Designed to be worn.
            </p>
            <div className="flex gap-4 mt-5">
              {[
                { label: 'Instagram', Icon: Globe },
                { label: 'Twitter',   Icon: MessageCircle },
                { label: 'YouTube',   Icon: PlayCircle },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-paper/50 hover:text-paper transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns — 3-col subgrid so all 3 sections always share one row */}
          <div className="col-span-2 sm:col-span-3 grid grid-cols-3 gap-6 sm:gap-10">
            {Object.entries(LINKS).map(([section, links]) => (
              <div key={section}>
                <h3 className="text-[10px] font-semibold uppercase tracking-widest text-paper/40 mb-4">
                  {section}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-xs text-paper/60 hover:text-paper transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="py-8 sm:py-10 border-b border-paper/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-paper/40">Newsletter</p>
            <p className="mt-1 text-sm text-paper/70">New drops, early access, and nothing else.</p>
          </div>
          {submitted ? (
            <p className="text-sm text-paper/60">You're in. Welcome.</p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
              className="flex w-full sm:w-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 sm:w-56 px-4 py-3 bg-paper/10 border border-paper/20 text-paper text-xs placeholder:text-paper/30 focus:outline-none focus:border-paper/60"
              />
              <button
                type="submit"
                className="px-4 py-3 bg-paper text-ink text-xs font-semibold uppercase tracking-wider hover:bg-paper/90 transition-colors flex items-center gap-2 shrink-0"
              >
                <ArrowRight size={13} />
              </button>
            </form>
          )}
        </div>

        {/* Bottom bar */}
        <div className="pt-7 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[10px] text-paper/30 uppercase tracking-widest">
            © {new Date().getFullYear()} SOLE. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="text-[10px] text-paper/30 uppercase tracking-widest cursor-pointer hover:text-paper/60 transition-colors">Privacy</span>
            <span className="text-[10px] text-paper/30 uppercase tracking-widest cursor-pointer hover:text-paper/60 transition-colors">Terms</span>
            <span className="text-[10px] text-paper/20 uppercase tracking-widest">VISA · MC · AMEX · PAYPAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
