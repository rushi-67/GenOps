import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

type Quest = {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  progress: number;
  status: 'new' | 'in-progress' | 'completed';
};

export default function QuestCard({ quest }: { quest: Quest }) {
  const getStatusVariant = () => {
    switch(quest.status) {
      case 'completed': return 'default';
      case 'in-progress': return 'secondary';
      case 'new': return 'outline';
      default: return 'secondary';
    }
  }

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div className="p-3 bg-primary/10 text-primary rounded-lg mb-4">
                {quest.icon}
            </div>
            <Badge variant={getStatusVariant()} className="capitalize">{quest.status}</Badge>
        </div>
        <CardTitle className="font-headline text-xl">{quest.title}</CardTitle>
        <CardDescription>{quest.category}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground text-sm">{quest.description}</p>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        {quest.status !== 'new' && (
            <div className="w-full">
                <div className="flex justify-between text-sm text-muted-foreground mb-1">
                    <span>Progress</span>
                    <span>{quest.progress}%</span>
                </div>
              <Progress value={quest.progress} />
            </div>
        )}
        <Button asChild className="w-full">
          <Link href={`/dashboard/quests/${quest.id}`}>
            {quest.status === 'in-progress' ? 'Continue Quest' : quest.status === 'completed' ? 'Review' : 'Start Quest'}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
