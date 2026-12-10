import { getPublicProjects } from '@/lib/public-data';
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Project from '@/models/Project';
import { currentSession as auth } from '@/lib/auth';
import { projectSchema } from '@/lib/validations';

export async function GET() {
  return NextResponse.json(await getPublicProjects());
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session || !session.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await req.json();
    const validatedData = projectSchema.parse(body);
    const project = await Project.create(validatedData);

    return NextResponse.json(project, { status: 201 });
  } catch (_error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }
}
