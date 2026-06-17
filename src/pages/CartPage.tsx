import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { getProductById } from '../data/products';
import { formatPrice } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { QuantityStepper } from '../components/ui/QuantityStepper';

const SHIPPING_THRESHOLD = 100;

export function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();

  const shippingFree = subtotal >= SHIPPING_THRESHOLD;
  const shipping = shippingFree ? 0 : 12;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-14 sm:pt-16 flex flex-col items-center justify-center gap-6 px-4">
        <ShoppingBag size={40} className="text-ash" />
        <div className="text-center">
          <h1 className="text-section uppercase mb-2">Your Cart is Empty</h1>
          <p className="text-sm text-ash">Looks like you haven't added anything yet.</p>
        </div>
        <Link to="/shop">
          <Button variant="primary" size="lg">
            Browse Products <ArrowRight size={14} />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-14 sm:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs text-ash uppercase tracking-widest mb-1">Review</p>
            <h1 className="text-section uppercase">Your Cart</h1>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-ash uppercase tracking-widest hover:text-ink transition-colors"
          >
            Clear All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Line items */}
          <div className="lg:col-span-2">
            {/* Column labels */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-line text-[10px] text-ash uppercase tracking-widest">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Size</div>
              <div className="col-span-2 text-center">Qty</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <div className="divide-y divide-line">
              <AnimatePresence initial={false}>
                {items.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <motion.div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="grid md:grid-cols-12 gap-4 py-6 items-center">
                        {/* Product */}
                        <div className="md:col-span-6 flex gap-5">
                          <Link
                            to={`/product/${product.slug}`}
                            className="w-20 h-24 md:w-24 md:h-28 bg-smoke shrink-0 overflow-hidden image-zoom"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </Link>
                          <div className="flex flex-col justify-between py-1">
                            <div>
                              <p className="text-[10px] uppercase tracking-widest text-ash">
                                {product.brand}
                              </p>
                              <Link
                                to={`/product/${product.slug}`}
                                className="text-sm font-medium hover:text-ash transition-colors"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs text-ash mt-1">{item.color}</p>
                            </div>
                            <p className="text-sm font-medium md:hidden">
                              {formatPrice(product.price * item.quantity)}
                            </p>
                          </div>
                        </div>

                        {/* Size */}
                        <div className="hidden md:flex md:col-span-2 justify-center">
                          <span className="text-sm">EU {item.size}</span>
                        </div>

                        {/* Qty */}
                        <div className="md:col-span-2 flex items-center gap-4 md:justify-center">
                          <span className="text-xs text-ash md:hidden">Qty:</span>
                          <QuantityStepper
                            value={item.quantity}
                            onChange={(qty) =>
                              updateQuantity(item.productId, item.size, item.color, qty)
                            }
                            max={product.stock}
                          />
                          <button
                            onClick={() => removeItem(item.productId, item.size, item.color)}
                            className="md:hidden text-ash hover:text-ink transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        {/* Total */}
                        <div className="hidden md:flex md:col-span-2 items-center justify-end gap-3">
                          <span className="text-sm font-medium">
                            {formatPrice(product.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => removeItem(item.productId, item.size, item.color)}
                            className="text-ash hover:text-ink transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-6 border-t border-line">
              <Link
                to="/shop"
                className="text-xs uppercase tracking-widest text-ash hover:text-ink transition-colors flex items-center gap-1.5"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-smoke p-6 sticky top-24">
              <h2 className="text-xs uppercase tracking-widest font-semibold mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-ash">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ash">Shipping</span>
                  <span>{shippingFree ? 'Free' : formatPrice(shipping)}</span>
                </div>
                {!shippingFree && (
                  <p className="text-[10px] text-ash">
                    Add {formatPrice(SHIPPING_THRESHOLD - subtotal)} more for free shipping
                  </p>
                )}
              </div>

              <div className="h-px bg-line mb-4" />

              <div className="flex justify-between text-sm font-semibold mb-6">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <Link to="/checkout">
                <Button variant="primary" fullWidth size="lg">
                  Proceed to Checkout
                </Button>
              </Link>

              <div className="mt-4 text-center text-[10px] text-ash uppercase tracking-widest">
                Secure checkout · SSL encrypted
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
