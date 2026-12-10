import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { UploadApiResponse } from 'cloudinary';
import cloudinary from '@/lib/cloudinary';
import { currentSession as auth } from '@/lib/auth';
import { rateLimit } from '@/lib/rateLimit';
import { detectUploadType, MAX_UPLOAD_BYTES, readUploadForm } from '@/lib/uploads';

export async function POST(req: NextRequest) {
  const { success } = await rateLimit(req, 15, 3600000);
  if (!success) return NextResponse.json({ error: 'Too many uploads. Please try again later.' }, { status: 429 });
  const length = Number(req.headers.get('content-length'));
  if (length > MAX_UPLOAD_BYTES + 64 * 1024) return NextResponse.json({ error: 'Files must be 10 MB or smaller.' }, { status: 413 });
  try {
    const form = await readUploadForm(req);
    if (!form) return NextResponse.json({ error: 'Files must be 10 MB or smaller.' }, { status: 413 });
    const media = form.get('purpose') === 'media';
    if (media && !(await auth())?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    if (!media && !process.env.MONGODB_URI) return NextResponse.json({ error: 'Attachments are temporarily unavailable. Please try again later.' }, { status: 503 });
    const file = form.get('file');
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: 'Choose a non-empty file.' }, { status: 400 });
    if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: 'Files must be 10 MB or smaller.' }, { status: 413 });
    const buffer = Buffer.from(await file.arrayBuffer());
    const kind = detectUploadType(buffer);
    if (!kind) return NextResponse.json({ error: 'Only PDF, JPEG, PNG, WebP, and GIF files are supported.' }, { status: 415 });
    const filename = `${randomUUID()}.${kind.ext}`;
    const configured = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET;
    if (configured) {
      const result = await new Promise<UploadApiResponse>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(media
          ? { folder: 'portfolio', resource_type: kind.ext === 'pdf' ? 'raw' : 'image' }
          : { public_id: `portfolio/attachments/${filename}`, resource_type: 'raw', type: 'authenticated', overwrite: false },
        (error, result) => error || !result ? reject(error || new Error('Upload failed')) : resolve(result));
        stream.end(buffer);
      });
      return NextResponse.json({ secure_url: media ? result.secure_url : `/api/attachments/${filename}` }, { status: 201 });
    }
    if (process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Uploads are temporarily unavailable.' }, { status: 503 });
    const directory = media ? path.join(process.cwd(), 'public', 'uploads') : path.join(process.cwd(), 'private-uploads', 'attachments');
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, filename), buffer, { flag: 'wx' });
    return NextResponse.json({ secure_url: media ? `/uploads/${filename}` : `/api/attachments/${filename}` }, { status: 201 });
  } catch (error) {
    console.error('Upload failed:', error);
    return NextResponse.json({ error: 'Unable to upload this file. Please try again.' }, { status: 500 });
  }
}
