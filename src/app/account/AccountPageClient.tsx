import Link from 'next/link';
import { Home, ChevronRight, Heart, Package, MessageCircle } from 'lucide-react';

// ponytail: Sesoris has no customer-account backend yet (checkout is guest-only via PayPal).
// This page used to render a hard-coded "John Doe" profile with fake orders to every visitor.
// Build a real account area only when accounts exist; until then point people to what works.
const links = [
  { href: '/wishlist', icon: Heart, title: 'Wishlist', text: 'Saved items stay on this device.' },
  { href: '/track-order', icon: Package, title: 'Track an order', text: 'Use the order number from your confirmation email.' },
  { href: '/contact', icon: MessageCircle, title: 'Get help', text: 'Questions about an order, returns, or sizing.' },
];

export default function AccountPageClient() {
  return (
    <>
      <div className="crumb">
        <div className="container">
          <div className="crumb-list">
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
              <Home style={{ width: '14px', height: '14px' }} />
            </Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>My Account</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div className="page-band">
            <h1>My Account</h1>
            <p>
            You don&apos;t need an account to shop at Sesoris. Checkout is guest checkout with PayPal or card,
            and your order confirmation arrives by email.
          </p>
          </div>
          <div style={{ display: 'grid', gap: '12px' }}>
            {links.map(({ href, icon: Icon, title, text }) => (
              <Link key={href} href={href} className="account-link">
                <Icon style={{ width: '20px', height: '20px', color: 'var(--brand)', flexShrink: 0 }} aria-hidden />
                <span>
                  <strong style={{ display: 'block', color: 'var(--ink)' }}>{title}</strong>
                  <span style={{ fontSize: '14px', color: 'var(--ink-muted)' }}>{text}</span>
                </span>
                <ChevronRight style={{ width: '18px', height: '18px', color: 'var(--ink-muted)', marginLeft: 'auto' }} aria-hidden />
              </Link>
            ))}
          </div>
          <Link href="/shop" className="btn btn-primary" style={{ marginTop: '32px', display: 'inline-flex' }}>
            Continue shopping
          </Link>
        </div>
      </div>
    </>
  );
}
