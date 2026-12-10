import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ZodError } from 'zod';
import dbConnect from '@/lib/db';
import Achievement from '@/models/Achievement';
import { currentSession as auth } from '@/lib/auth';
import { achievementSchema } from '@/lib/validations';

type Params = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Params) {
  if (!(await auth())?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    await dbConnect();
    const achievement = await Achievement.findByIdAndUpdate(id, achievementSchema.parse(await req.json()), { new: true, runValidators: true });
    if (!achievement) return NextResponse.json({ error: 'Achievement not found' }, { status: 404 });
    revalidatePath('/', 'layout');
    return NextResponse.json(achievement);
  } catch (error) {
    const message = error instanceof ZodError ? error.issues[0]?.message : 'Unable to save this achievement.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  if (!(await auth())?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  try {
    await dbConnect();
    const achievement = await Achievement.findByIdAndDelete(id);
    if (!achievement) return NextResponse.json({ error: 'Achievement not found' }, { status: 404 });
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unable to delete this achievement.' }, { status: 500 });
  }
}
