import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
        <div className="p-2 bg-primary text-primary-foreground rounded-lg group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
            <UtensilsCrossed className="w-6 h-6" />
        </div>
        <span className="text-xl font-headline font-bold text-foreground">
            FoodieFast
        </span>
    </Link>
  );
}
