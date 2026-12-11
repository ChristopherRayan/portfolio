import { ZodError } from 'zod';
import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validations';
import { rateLimit } from '@/lib/rateLimit';
import { sendContactNotification } from '@/lib/mail';

// Contact messages are emailed straight to the site owner; nothing is stored.
export async function POST(req: NextRequest) {
  const { success } = await rateLimit(req, 5, 3600000); // 5 per hour per visitor
  if (!success) {
    return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 });
  }

  try {
    const message = contactSchema.parse(await req.json());
    const sent = await sendContactNotification(message);
    if (!sent.success) {
      return NextResponse.json({ error: 'Messages are temporarily unavailable. Please use the email link instead.' }, { status: 503 });
    }
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: error.issues[0]?.message || 'Invalid data' }, { status: 400 });
    if (error instanceof SyntaxError) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    return NextResponse.json({ error: 'Messages are temporarily unavailable. Please use the email link instead.' }, { status: 503 });
  }
}
