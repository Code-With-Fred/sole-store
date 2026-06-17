import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ChevronRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { getProductById } from '../data/products';
import { formatPrice, generateOrderNumber } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';

type Step = 'contact' | 'shipping' | 'payment';

type FormData = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  nameOnCard: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

const STEPS: { key: Step; label: string }[] = [
  { key: 'contact', label: 'Contact' },
  { key: 'shipping', label: 'Shipping' },
  { key: 'payment', label: 'Payment' },
];

function FieldInput({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-widest text-ash mb-1.5">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className={cn(
          'w-full px-4 py-3 border bg-paper text-sm focus:outline-none transition-colors',
          error ? 'border-red-500' : 'border-line focus:border-ink'
        )}
      />
      {error && (
        <p className="mt-1 text-[10px] text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<Step>('contact');
  const [orderNumber, setOrderNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState<FormData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: '',
  });
  const [errors, setErrors] = useState<Errors>({});

  if (items.length === 0 && !orderNumber) {
    return <Navigate to="/cart" replace />;
  }

  const set = (key: keyof FormData) => (val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateContact = (): boolean => {
    const errs: Errors = {};
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Valid email required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateShipping = (): boolean => {
    const errs: Errors = {};
    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!form.state.trim()) errs.state = 'Required';
    if (!form.zip.trim()) errs.zip = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = (): boolean => {
    const errs: Errors = {};
    if (!form.cardNumber.replace(/\s/g, '') || form.cardNumber.replace(/\s/g, '').length < 16)
      errs.cardNumber = 'Valid card number required';
    if (!form.expiry || !/^\d{2}\/\d{2}$/.test(form.expiry))
      errs.expiry = 'MM/YY format required';
    if (!form.cvv || form.cvv.length < 3) errs.cvv = 'Valid CVV required';
    if (!form.nameOnCard.trim()) errs.nameOnCard = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 'contact' && validateContact()) setStep('shipping');
    else if (step === 'shipping' && validateShipping()) setStep('payment');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePayment()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    const num = generateOrderNumber();
    setOrderNumber(num);
    clearCart();
    setSubmitting(false);
  };

  const shipping = subtotal >= 100 ? 0 : 12;
  const total = subtotal + shipping;

  // Order confirmation screen
  if (orderNumber) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md w-full text-center"
        >
          <CheckCircle size={40} className="mx-auto mb-6 text-ink" />
          <p className="text-xs text-ash uppercase tracking-widest mb-2">
            Order Confirmed
          </p>
          <h1 className="text-hero uppercase mb-4">Thank You.</h1>
          <p className="text-sm text-ash mb-2">
            Your order has been placed. A confirmation will be sent to{' '}
            <span className="text-ink">{form.email}</span>.
          </p>
          <p className="text-xs text-ash uppercase tracking-widest mt-6 mb-10">
            Order #{orderNumber}
          </p>
          <div className="space-y-3">
            <Link to="/shop">
              <Button variant="primary" fullWidth size="lg">
                Continue Shopping
              </Button>
            </Link>
            <Link to="/">
              <Button variant="ghost" fullWidth>
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Brand */}
        <Link to="/" className="block text-center font-display font-bold text-xl tracking-tightest uppercase mb-10">
          SOLE
        </Link>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <React.Fragment key={s.key}>
              <button
                onClick={() => {
                  if (
                    (s.key === 'contact') ||
                    (s.key === 'shipping' && step !== 'contact') ||
                    (s.key === 'payment' && step === 'payment')
                  ) {
                    setStep(s.key);
                  }
                }}
                className={cn(
                  'text-[10px] uppercase tracking-widest transition-colors',
                  step === s.key ? 'text-ink font-semibold' : 'text-ash'
                )}
              >
                {s.label}
              </button>
              {i < STEPS.length - 1 && (
                <ChevronRight size={12} className="text-ash" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <form
            onSubmit={step === 'payment' ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}
            className="lg:col-span-3 space-y-6"
          >
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {step === 'contact' && (
                <div className="space-y-5">
                  <h2 className="text-xs font-semibold uppercase tracking-widest mb-4">
                    Contact Information
                  </h2>
                  <FieldInput
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={set('email')}
                    error={errors.email}
                    autoComplete="email"
                  />
                </div>
              )}

              {step === 'shipping' && (
                <div className="space-y-5">
                  <h2 className="text-xs font-semibold uppercase tracking-widest mb-4">
                    Shipping Address
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <FieldInput
                      label="First Name"
                      name="firstName"
                      placeholder="John"
                      value={form.firstName}
                      onChange={set('firstName')}
                      error={errors.firstName}
                      autoComplete="given-name"
                    />
                    <FieldInput
                      label="Last Name"
                      name="lastName"
                      placeholder="Doe"
                      value={form.lastName}
                      onChange={set('lastName')}
                      error={errors.lastName}
                      autoComplete="family-name"
                    />
                  </div>
                  <FieldInput
                    label="Address"
                    name="address"
                    placeholder="123 Main St"
                    value={form.address}
                    onChange={set('address')}
                    error={errors.address}
                    autoComplete="street-address"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <FieldInput
                        label="City"
                        name="city"
                        placeholder="New York"
                        value={form.city}
                        onChange={set('city')}
                        error={errors.city}
                        autoComplete="address-level2"
                      />
                    </div>
                    <FieldInput
                      label="State"
                      name="state"
                      placeholder="NY"
                      value={form.state}
                      onChange={set('state')}
                      error={errors.state}
                      autoComplete="address-level1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <FieldInput
                      label="ZIP Code"
                      name="zip"
                      placeholder="10001"
                      value={form.zip}
                      onChange={set('zip')}
                      error={errors.zip}
                      autoComplete="postal-code"
                    />
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-ash mb-1.5">
                        Country
                      </label>
                      <select
                        value={form.country}
                        onChange={(e) => set('country')(e.target.value)}
                        className="w-full px-4 py-3 border border-line bg-paper text-sm focus:outline-none focus:border-ink"
                      >
                        <option>United States</option>
                        <option>United Kingdom</option>
                        <option>Canada</option>
                        <option>Australia</option>
                        <option>Germany</option>
                        <option>France</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 'payment' && (
                <div className="space-y-5">
                  <h2 className="text-xs font-semibold uppercase tracking-widest mb-4">
                    Payment Details
                  </h2>
                  <p className="text-xs text-ash">
                    This is a demo checkout. No real payment will be processed.
                  </p>
                  <FieldInput
                    label="Name on Card"
                    name="nameOnCard"
                    placeholder="John Doe"
                    value={form.nameOnCard}
                    onChange={set('nameOnCard')}
                    error={errors.nameOnCard}
                    autoComplete="cc-name"
                  />
                  <FieldInput
                    label="Card Number"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={form.cardNumber}
                    onChange={(v) => {
                      const digits = v.replace(/\D/g, '').slice(0, 16);
                      const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
                      set('cardNumber')(formatted);
                    }}
                    error={errors.cardNumber}
                    autoComplete="cc-number"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FieldInput
                      label="Expiry (MM/YY)"
                      name="expiry"
                      placeholder="06/28"
                      value={form.expiry}
                      onChange={(v) => {
                        const digits = v.replace(/\D/g, '').slice(0, 4);
                        const formatted = digits.length > 2
                          ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                          : digits;
                        set('expiry')(formatted);
                      }}
                      error={errors.expiry}
                      autoComplete="cc-exp"
                    />
                    <FieldInput
                      label="CVV"
                      name="cvv"
                      placeholder="123"
                      value={form.cvv}
                      onChange={(v) => set('cvv')(v.replace(/\D/g, '').slice(0, 4))}
                      error={errors.cvv}
                      autoComplete="cc-csc"
                    />
                  </div>
                </div>
              )}
            </motion.div>

            {/* CTA */}
            <div className="flex gap-3 pt-2">
              {step !== 'contact' && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setStep(step === 'payment' ? 'shipping' : 'contact')
                  }
                >
                  Back
                </Button>
              )}
              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={submitting}
              >
                {step === 'payment'
                  ? `Place Order · ${formatPrice(total)}`
                  : 'Continue'}
              </Button>
            </div>
          </form>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-smoke p-6 sticky top-24">
              <h2 className="text-xs uppercase tracking-widest font-semibold mb-6">
                Order Summary
              </h2>
              <div className="divide-y divide-line mb-6">
                {items.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      className="flex gap-3 py-4"
                    >
                      <div className="relative w-14 h-16 bg-paper shrink-0 overflow-hidden">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-4 h-4 bg-ash text-paper text-[9px] rounded-full">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-tight truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-ash mt-0.5">
                          Size {item.size} · {item.color}
                        </p>
                      </div>
                      <span className="text-sm font-medium shrink-0">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-ash">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ash">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
              </div>
              <div className="h-px bg-line mb-4" />
              <div className="flex justify-between text-sm font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
