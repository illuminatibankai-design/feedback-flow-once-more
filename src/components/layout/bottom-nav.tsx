'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Vote,
  PlusSquare,
  MessageSquare,
  User,
  PencilRuler,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navItems = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/vote', icon: Vote, label: 'Vote' },
  { href: '/post', icon: PlusSquare, label: 'Post' },
  { href: '/company-feedback', icon: PencilRuler, label: 'Feedback' },
  { href: '/chat', icon: MessageSquare, label: 'Chat' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-lg border-t border-foreground/10 z-50">
        <div className="flex justify-around items-center h-full max-w-2xl mx-auto">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className="relative flex flex-col items-center justify-center text-xs w-16 h-full"
                  >
                    <item.icon
                      className={cn(
                        'h-6 w-6 mb-1 transition-all duration-300',
                        isActive
                          ? 'text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]'
                          : 'text-muted-foreground group-hover:text-foreground'
                      )}
                    />
                    <span
                      className={cn(
                        'transition-colors',
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {item.label}
                    </span>
                    {isActive && (
                      <div className="absolute top-0 h-1 w-10 rounded-full bg-primary shadow-neon-primary" />
                    )}
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="top" className="bg-popover/90 backdrop-blur-md border-primary/50">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </nav>
    </TooltipProvider>
  );
}
