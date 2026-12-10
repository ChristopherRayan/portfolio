import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { currentSession as auth } from '@/lib/auth';
import cloudinary from '@/lib/cloudinary';

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  if (!(await auth())?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { file } = await params;
  if (!/^[0-9a-f-]{36}\.(pdf|jpg|png|webp|gif)$/.test(file)) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    const url = cloudinary.utils.private_download_url(`portfolio/attachments/${file}`, '', {
      resource_type: 'raw', type: 'authenticated', expires_at: Math.floor(Date.now() / 1000) + 60,
    });
    return NextResponse.redirect(url, { headers: { 'Cache-Control': 'private, no-store' } });
  }
  try {
    const bytes = await readFile(path.join(process.cwd(), 'private-uploads', 'attachments', file));
    return new NextResponse(bytes, { headers: {
      'Content-Type': 'application/octet-stream', 'Content-Disposition': `attachment; filename="${file}"`,
      'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff',
    } });
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
