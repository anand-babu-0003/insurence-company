import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Ideal Insure home page">
      <ShieldCheck className="h-8 w-8 text-primary" />
      <span className="text-xl font-bold text-foreground hover:text-primary transition-colors">
        Ideal Insure
      </span>
    </Link>
  );
}
