import { getPublicPosts } from '@/lib/public-data';
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Blog from '@/models/Blog';
import { currentSession as auth } from '@/lib/auth';
import { blogSchema } from '@/lib/validations';

export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json(await getPublicPosts());
  try {
    await dbConnect();
    const posts = await Blog.find({}).sort({ createdAt: -1 });
    return NextResponse.json(posts);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session || !session.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const body = await req.json();
    const validatedData = blogSchema.parse(body);
    const post = await Blog.create(validatedData);

    return NextResponse.json(post, { status: 201 });
  } catch (_error) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }
}
