import Link from 'next/link';
import { Swords } from 'lucide-react';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="p-2 bg-primary text-primary-foreground rounded-lg group-hover:bg-primary/90 transition-colors">
        <Swords className="h-6 w-6" />
      </div>
      <span className="font-headline text-2xl font-bold">
        CareeBoost
      </span>
    </Link>
  );
};

export default Logo;
