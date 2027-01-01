'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Home, ChevronRight, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

export default function RegisterPageClient() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    acceptTerms: false,
  });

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
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Create Account</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBlock: '0 80px' }}>
        <div style={{ maxWidth: '480px', margin: '0 auto' }}>
          <div className="page-band">
            <h1>
              Create Account
            </h1>
            <p>
              Join us and start shopping with ease
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }}>
                  First Name
                </label>
                <div style={{ position: 'relative' }}>
                  <User style={{
                    position: 'absolute',
                    left: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '18px',
                    height: '18px',
                    color: 'var(--ink-muted)',
                  }} />
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="John"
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
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }}>
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Doe"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--line)',
                    fontSize: '15px',
                  }}
                />
              </div>
            </div>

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
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Create a password"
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
              <p style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '8px' }}>
                Must be at least 8 characters
              </p>
            </div>

            <label style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              marginBottom: '24px',
              cursor: 'pointer',
            }}>
              <input
                type="checkbox"
                required
                checked={formData.acceptTerms}
                onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                style={{ width: '16px', height: '16px', marginTop: '2px', accentColor: 'var(--brand)' }}
              />
              <span style={{ fontSize: '14px', color: 'var(--ink-muted)', lineHeight: 1.4 }}>
                I agree to the{' '}
                <Link href="/terms" style={{ color: 'var(--brand)' }}>Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" style={{ color: 'var(--brand)' }}>Privacy Policy</Link>
              </span>
            </label>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '20px' }}>
              Create Account
            </button>

            {notice && (
              <p role="status" style={{ marginBottom: '20px', padding: '12px 16px', borderRadius: 'var(--radius)', background: 'var(--brand-tint)', color: 'var(--brand-ink)', fontSize: '14px', lineHeight: 1.5 }}>
                Customer accounts aren&apos;t open yet, so nothing was saved. You don&apos;t need one to order:{' '}
                checkout is guest checkout with PayPal or card. <Link href="/shop" style={{ color: 'var(--brand)', fontWeight: 600 }}>Continue shopping</Link>
              </p>
            )}

            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <span style={{ color: 'var(--ink-muted)', fontSize: '14px' }}>
                Already have an account?{' '}
                <Link href="/login" style={{ color: 'var(--brand)', fontWeight: 500 }}>
                  Sign In
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
