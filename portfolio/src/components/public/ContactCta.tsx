import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactCta({ email }: { email: string }) {
  return (
    <section className="border-t border-border">
      <div className="container py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">Contact</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a project or a role in mind?</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Whether it’s a freelance project or a full-time role, tell me what you’re working on and I’ll get back to you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></Link></Button>
            <Button asChild size="lg" variant="outline"><a href={`mailto:${email}`}><Mail aria-hidden="true" />{email}</a></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
