'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronRight, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginPageClient() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ponytail: no account backend yet; tell the visitor instead of pretending. Wire a real auth call here when accounts launch.
    setNotice(true);
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="crumb">
        <div className="container">
          <div className="crumb-list">
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
              <Home style={{ width: '14px', height: '14px' }} />
            </Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Sign In</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div style={{ maxWidth: '480px', margin: '0 auto' }}>
          <div className="page-band">
            <h1>
              Welcome Back
            </h1>
            <p>
              Sign in to your account to continue shopping
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '18px',
                  height: '18px',
                  color: 'var(--ink-muted)',
                }} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '14px 16px 14px 44px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--line)',
                    fontSize: '15px',
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '18px',
                  height: '18px',
                  color: 'var(--ink-muted)',
                }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  style={{
                    width: '100%',
                    padding: '14px 44px 14px 44px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--line)',
                    fontSize: '15px',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  {showPassword ? (
                    <EyeOff style={{ width: '18px', height: '18px', color: 'var(--ink-muted)' }} />
                  ) : (
                    <Eye style={{ width: '18px', height: '18px', color: 'var(--ink-muted)' }} />
                  )}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input type="checkbox" style={{ width: '16px', height: '16px', accentColor: 'var(--brand)' }} />
                <span style={{ fontSize: '14px', color: 'var(--ink-muted)' }}>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => alert('Password reset feature coming soon.')}
                style={{ fontSize: '14px', color: 'var(--brand)', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '20px' }}>
              Sign In
            </button>

            {notice && (
              <p role="status" style={{ marginBottom: '20px', padding: '12px 16px', borderRadius: 'var(--radius)', background: 'var(--brand-tint)', color: 'var(--brand-ink)', fontSize: '14px', lineHeight: 1.5 }}>
                Customer accounts aren&apos;t open yet, so nothing was saved. You don&apos;t need one to order:{' '}
                checkout is guest checkout with PayPal or card. <Link href="/shop" style={{ color: 'var(--brand)', fontWeight: 600 }}>Continue shopping</Link>
              </p>
            )}

            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <span style={{ color: 'var(--ink-muted)', fontSize: '14px' }}>
                Don&apos;t have an account?{' '}
                <Link href="/register" style={{ color: 'var(--brand)', fontWeight: 500 }}>
                  Sign Up
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
