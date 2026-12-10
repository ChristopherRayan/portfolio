import { getPublicSkills } from '@/lib/public-data';
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Skill from '@/models/Skill';
import { currentSession as auth } from '@/lib/auth';
import { skillSchema } from '@/lib/validations';

export async function GET() {
  // Admins see the stored records; visitors get the public view (with resume fallbacks).
  if ((await auth())?.user) {
    try {
      await dbConnect();
      return NextResponse.json(await Skill.find({}).sort({ order: 1 }));
    } catch {
      return NextResponse.json({ error: 'Skills are temporarily unavailable.' }, { status: 503 });
    }
  }
  return NextResponse.json(await getPublicSkills());
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session || !session.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await req.json();
    const validatedData = skillSchema.parse(body);
    const skill = await Skill.create(validatedData);

    return NextResponse.json(skill, { status: 201 });
  } catch (_error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }
}
