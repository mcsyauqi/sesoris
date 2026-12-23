import { ImageResponse } from 'next/og';

export const alt = 'Sesoris - Home Organizers & Storage Solutions';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{ background: '#073421', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '90px', fontFamily: 'system-ui, sans-serif', position: 'relative' }}
      >
        {/* Pita penggaris, ciri desain 2026-12 */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex' }}>
          {Array.from({ length: 50 }, (_, i) => (
            <div key={i} style={{ width: '3px', marginRight: '21px', height: i % 8 === 0 ? '64px' : i % 4 === 0 ? '36px' : '20px', background: '#DD7827' }} />
          ))}
        </div>

        {/* Logo area */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '16px',
        }}>
          <div style={{
            fontSize: '88px',
            fontWeight: 800,
            color: 'white',
            letterSpacing: '-2px',
            lineHeight: 1,
          }}>
            Sesoris
          </div>
          <div style={{
            fontSize: '36px',
            color: 'rgba(255,255,255,0.85)',
            fontWeight: 400,
            letterSpacing: '0',
          }}>
            Home Organizers & Storage Solutions
          </div>
          <div style={{
            marginTop: '24px',
            padding: '12px 32px',
            background: '#134A31',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.3)',
            fontSize: '22px',
            color: 'rgba(255,255,255,0.9)',
          }}>
            sesoris.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
