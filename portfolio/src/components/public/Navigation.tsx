'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';

export type NavItem = { name: string; href: string };

export function Navigation({ items, brand }: { items: NavItem[]; brand: string }) {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpenForPath(null); menuButton.current?.focus(); }
    };
    const onClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpenForPath(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          {brand}<span className="text-primary">.</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-4">
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {items.map(item => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn('text-sm transition-colors hover:text-foreground', isActive(item.href) ? 'text-foreground' : 'text-muted-foreground')}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpenForPath(open ? null : pathname)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile" className="container flex flex-col border-t border-border py-2 md:hidden">
          {items.map(item => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              onClick={() => setOpenForPath(null)}
              className={cn('rounded-md px-2 py-3 text-base', isActive(item.href) ? 'text-foreground' : 'text-muted-foreground')}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
