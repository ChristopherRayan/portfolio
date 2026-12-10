'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="rounded-full text-muted-foreground hover:text-foreground"
      aria-label="Switch between light and dark theme"
    >
      <Sun aria-hidden="true" className="h-[18px] w-[18px] dark:hidden" />
      <Moon aria-hidden="true" className="hidden h-[18px] w-[18px] dark:block" />
    </Button>
  );
}
