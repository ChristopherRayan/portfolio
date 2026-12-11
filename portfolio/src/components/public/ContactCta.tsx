import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactCta({ email }: { email: string }) {
  return (
    <section className="container py-16 md:py-24">
      <div className="relative overflow-hidden rounded-lg bg-[#1c1a17] px-6 py-12 text-[#f5f3ef] sm:px-10 md:py-16 lg:px-16">
        <span aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <span aria-hidden="true" className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/5" />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="max-w-3xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#e7c46a]">Contact</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.01em]">Have a project or a role in mind?</h2>
            <p className="mt-4 text-lg leading-relaxed text-[#f5f3ef]/70">
              Whether it’s a freelance project or a full-time role, tell me what you’re working on and I’ll get back to you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg" className="bg-[#e7c46a] text-[#1c1a17] hover:bg-[#e7c46a]/90">
              <Link href="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-transparent text-[#f5f3ef] hover:bg-white/10 hover:text-[#f5f3ef]">
              <a href={`mailto:${email}`}><Mail aria-hidden="true" /><span className="truncate">{email}</span></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
