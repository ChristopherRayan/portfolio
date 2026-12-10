import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#151412', color: '#f5f3ef' }}>
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 2, color: '#e7c46a' }}>{site.shortName}.</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ marginTop: 24, fontSize: 36, color: '#b5afa6' }}>{site.role}</div>
        </div>
        <div style={{ display: 'flex', height: 4, width: 120, background: '#e7c46a' }} />
      </div>
    ),
    size,
  );
}
