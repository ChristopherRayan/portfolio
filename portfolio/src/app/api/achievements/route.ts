import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ZodError } from 'zod';
import dbConnect from '@/lib/db';
import Achievement from '@/models/Achievement';
import { currentSession as auth } from '@/lib/auth';
import { achievementSchema } from '@/lib/validations';
import { getPublicAchievements } from '@/lib/public-data';

export async function GET() {
  if ((await auth())?.user) {
    try {
      await dbConnect();
      return NextResponse.json(await Achievement.find({}).sort({ date: -1 }));
    } catch {
      return NextResponse.json({ error: 'Achievements are temporarily unavailable.' }, { status: 503 });
    }
  }
  return NextResponse.json(await getPublicAchievements());
}

export async function POST(req: NextRequest) {
  if (!(await auth())?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    await dbConnect();
    const achievement = await Achievement.create(achievementSchema.parse(await req.json()));
    revalidatePath('/', 'layout');
    return NextResponse.json(achievement, { status: 201 });
  } catch (error) {
    const message = error instanceof ZodError ? error.issues[0]?.message : 'Unable to save this achievement.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
