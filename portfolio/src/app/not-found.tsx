import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container flex min-h-svh flex-col items-start justify-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page doesn’t exist</h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">It may have moved, or the link might be mistyped.</p>
      <div className="mt-8 flex gap-3">
        <Button asChild><Link href="/">Go home</Link></Button>
        <Button asChild variant="outline"><Link href="/projects">See my work</Link></Button>
      </div>
    </div>
  );
}
