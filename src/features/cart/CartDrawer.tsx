import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { Drawer } from '../../components/ui/Drawer';
import { Button } from '../../components/ui/Button';
import { QuantityStepper } from '../../components/ui/QuantityStepper';
import { useCart } from '../../hooks/useCart';
import { getProductById } from '../../data/products';
import { formatPrice } from '../../lib/utils';

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <Drawer open={isDrawerOpen} onClose={closeDrawer} title="Cart" side="right">
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
          <p className="text-sm text-ash uppercase tracking-widest">Your cart is empty</p>
          <Button variant="secondary" size="sm" onClick={closeDrawer} as="button">
            <Link to="/shop" className="contents" onClick={closeDrawer}>
              Shop Now
            </Link>
          </Button>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* Items */}
          <div className="flex-1 overflow-y-auto divide-y divide-line px-6">
            {items.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="py-5 flex gap-4">
                  <div className="w-20 h-24 bg-smoke shrink-0 overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-sm font-medium leading-tight">{product.name}</p>
                        <p className="text-xs text-ash mt-1">
                          Size {item.size} · {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        className="text-ash hover:text-ink transition-colors shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantityStepper
                        value={item.quantity}
                        onChange={(qty) => updateQuantity(item.productId, item.size, item.color, qty)}
                        max={product.stock}
                      />
                      <span className="text-sm font-medium">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="border-t border-line px-6 py-6 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-ash uppercase tracking-wider text-xs">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-ash uppercase tracking-wider text-xs">Shipping</span>
              <span className="text-xs text-ash">Calculated at checkout</span>
            </div>
            <Link to="/cart" onClick={closeDrawer}>
              <Button variant="secondary" fullWidth>
                View Cart
              </Button>
            </Link>
            <Link to="/checkout" onClick={closeDrawer}>
              <Button variant="primary" fullWidth>
                Checkout · {formatPrice(subtotal)}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </Drawer>
  );
}
