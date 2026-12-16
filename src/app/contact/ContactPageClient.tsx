'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ChevronRight, Mail, Phone, MapPin, Clock, Send, Facebook, Instagram, Youtube } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackGenerateLead } from '@/lib/analytics';

const SUBJECT_LABELS: Record<string, string> = {
  general: 'General Inquiry',
  order: 'Order Question',
  return: 'Return & Refund',
  feedback: 'Feedback',
  business: 'Partnership / Wholesale',
};

export default function ContactPageClient() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'fallback'>('idle');
  const pathname = usePathname();

  // Only include the fields the visitor actually filled in, so an empty form
  // never produces "I'm  ()." in the prefilled WhatsApp message.
  const whatsappUrl = () => {
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const extra: string[] = [];
    if (name) extra.push(`My name is ${name}${email ? ` (${email})` : ''}.`);
    else if (email) extra.push(`My email is ${email}.`);
    if (message) extra.push('', message);
    const topic = SUBJECT_LABELS[formData.subject] ?? 'General Inquiry';
    return buildWhatsAppUrl(pathname, `I have a question about: ${topic}.`, extra.join('\n'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error('Contact email unavailable');
      trackGenerateLead('contact', { subject: formData.subject });
      setStatus('sent');
      setFormData({ name: '', email: '', subject: 'general', message: '' });
    } catch {
      setStatus('fallback');
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <div style={{ background: 'var(--surface-2)', padding: '12px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
            <Link href="/" aria-label="Home" style={{ display: 'flex', alignItems: 'center', color: 'var(--ink-muted)' }}>
              <Home style={{ width: '14px', height: '14px' }} />
            </Link>
            <ChevronRight style={{ width: '14px', height: '14px', color: 'var(--ink-muted)' }} />
            <span style={{ color: 'var(--ink)', fontWeight: 500 }}>Contact</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '48px 16px 80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 700, color: 'var(--ink)', marginBottom: '12px' }}>Contact Sesoris</h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '16px' }}>
            Need help choosing the right organizer for your home, kitchen, desk, or travel gear? The Sesoris team is based in Yogyakarta and helps with product questions, orders, and wholesale inquiries. Orders ship to US addresses only.
          </p>
        </div>

        <div className="contact-grid" style={{ display: 'grid', gap: '40px' }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink)', marginBottom: '24px' }}>Contact Information</h2>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
                <Mail style={{ width: '20px', height: '20px', color: 'var(--brand)', marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>Email</div>
                  <a href="mailto:admin@sesoris.com" style={{ color: 'var(--brand)' }}>admin@sesoris.com</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
                <Phone style={{ width: '20px', height: '20px', color: 'var(--brand)', marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>Phone</div>
                  <a href="tel:+6285136212005" style={{ color: 'var(--ink-muted)' }}>+62 851 3621 2005</a>
                  <div style={{ fontSize: '13px', color: 'var(--ink-muted)', marginTop: '4px' }}>
                    WhatsApp: +62 851 3621 2005
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '20px' }}>
                <MapPin style={{ width: '20px', height: '20px', color: 'var(--brand)', marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>Address</div>
                  <div style={{ color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                    Yogyakarta, Special Region of Yogyakarta, Indonesia<br />
                    Online store shipping to US addresses
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <Clock style={{ width: '20px', height: '20px', color: 'var(--brand)', marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '4px' }}>Operating Hours</div>
                  <div style={{ color: 'var(--ink-muted)', fontSize: '14px', lineHeight: 1.6 }}>
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM<br />
                    Sunday &amp; Holidays: Closed
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '12px' }}>Follow Us</div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a href="https://www.facebook.com/sesoris" target="_blank" rel="noopener noreferrer" aria-label="Sesoris on Facebook (opens in a new tab)" style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Facebook style={{ width: '18px', height: '18px', color: 'var(--ink-2)' }} />
                </a>
                <a href="https://www.instagram.com/sesoris_com" target="_blank" rel="noopener noreferrer" aria-label="Sesoris on Instagram (opens in a new tab)" style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Instagram style={{ width: '18px', height: '18px', color: 'var(--ink-2)' }} />
                </a>
                <a href="https://www.youtube.com/@sesoris" target="_blank" rel="noopener noreferrer" aria-label="Sesoris on YouTube (opens in a new tab)" style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Youtube style={{ width: '18px', height: '18px', color: 'var(--ink-2)' }} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink)', marginBottom: '24px' }}>Send a Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="contact-form-row" style={{ display: 'grid', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }} htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid var(--line)',
                      fontSize: '15px'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }} htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    autoComplete="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      border: '1px solid var(--line)',
                      fontSize: '15px'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }} htmlFor="contact-subject">Subject</label>
                <select
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid var(--line)',
                    fontSize: '15px',
                    background: 'white'
                  }}
                >
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Question</option>
                  <option value="return">Return &amp; Refund</option>
                  <option value="feedback">Feedback</option>
                  <option value="business">Partnership / Wholesale</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }} htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '8px',
                    border: '1px solid var(--line)',
                    fontSize: '15px',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'loading'}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <Send style={{ width: '16px', height: '16px' }} />
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
              <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--ink-muted)' }}>
                Prefer WhatsApp?{' '}
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)', fontWeight: 500 }}>Message us directly</a>
                {' '}or email <a href="mailto:admin@sesoris.com" style={{ color: 'var(--brand)', fontWeight: 500 }}>admin@sesoris.com</a>.
              </p>
              {status === 'sent' && (
                <p role="status" style={{ marginTop: '16px', padding: '12px 16px', borderRadius: '8px', background: 'var(--brand-tint)', color: 'var(--brand)', fontSize: '14px' }}>
                  Your message has been sent. We will get back to you within 1-2 business days.
                </p>
              )}
              {status === 'fallback' && (
                <p role="alert" style={{ marginTop: '16px', padding: '12px 16px', borderRadius: '8px', background: '#FFF3E0', color: '#8A4B08', fontSize: '14px' }}>
                  Email is temporarily unavailable. <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)', fontWeight: 600 }}>Continue via WhatsApp</a> so your message is not lost.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Map placeholder */}
        <div style={{
          marginTop: '64px',
          height: '300px',
          background: 'var(--surface-2)',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--ink-muted)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <MapPin style={{ width: '32px', height: '32px', marginBottom: '12px', color: 'var(--brand)' }} />
            <div style={{ fontWeight: 600, color: 'var(--ink)' }}>Sesoris Online Store - Yogyakarta</div>
            <div style={{ fontSize: '14px' }}>Ships to US addresses only</div>
          </div>
        </div>

        <section style={{ marginTop: '56px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink)', marginBottom: '12px' }}>Organizer Shopping Help</h2>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.7, fontSize: '15px' }}>
              Talk to our team about home storage, kitchen racks, desk organizers, or travel gear. We help recommend the right size, material, and product for your space.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink)', marginBottom: '12px' }}>Orders and Shipping</h2>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.7, fontSize: '15px' }}>
              Reach out to check order status, shipping estimates, returns, or invoice requests. Orders ship from a US warehouse to US addresses only.
            </p>
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--ink)', marginBottom: '12px' }}>Wholesale Partnerships</h2>
            <p style={{ color: 'var(--ink-2)', lineHeight: 1.7, fontSize: '15px' }}>
              For office, hampers, reseller, or bulk orders, send your requirements via the form. We will prepare product recommendations and special offers.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
