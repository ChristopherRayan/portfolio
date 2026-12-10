import { getPublicProfile } from '@/lib/public-data';
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Profile from '@/models/Profile';
import { currentSession as auth } from '@/lib/auth';
import { profileSchema } from '@/lib/validations';

export async function GET() {
  if ((await auth())?.user) {
    try {
      await dbConnect();
      return NextResponse.json((await Profile.findOne({})) || {});
    } catch {
      return NextResponse.json({ error: 'Profile is temporarily unavailable.' }, { status: 503 });
    }
  }
  return NextResponse.json(await getPublicProfile());
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await req.json();
    const validatedData = profileSchema.parse(body);
    
    // upsert: true creates it if it doesn't exist
    // Debug logs

    const profile = await Profile.findOneAndUpdate({}, validatedData, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    
    return NextResponse.json(profile);
  } catch (_error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }
}
