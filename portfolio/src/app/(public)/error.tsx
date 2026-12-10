'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="container py-24 text-center"><h1 className="text-3xl font-bold">This page is temporarily unavailable</h1><p className="my-6 text-muted-foreground">Please try again in a moment.</p><div className="flex justify-center gap-4"><Button onClick={reset}>Try again</Button><Button asChild variant="outline"><Link href="/">Back home</Link></Button></div></section>;
}
