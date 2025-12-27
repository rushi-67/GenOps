import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BookOpen } from "lucide-react";
import Quiz from "@/components/quiz";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { allQuests } from "@/lib/quests-data.tsx";
import { notFound } from "next/navigation";

export default function QuestPage({ params }: { params: { questId: string } }) {
  const questData = allQuests.find(q => q.id === params.questId);

  if (!questData) {
    return notFound();
  }

  return (
    <div className="space-y-8">
      <Button asChild variant="outline">
        <Link href="/dashboard/quests">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Quests
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
                {questData.icon || <BookOpen className="h-8 w-8" />}
            </div>
            <div>
                <CardTitle className="font-headline text-3xl">{questData.title}</CardTitle>
                <CardDescription>{questData.category}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed">
                <p>{questData.lesson}</p>
            </div>
        </CardContent>
      </Card>
      
      <Card className="bg-primary/5">
        <CardHeader>
            <CardTitle className="font-headline text-3xl text-center">Boss Battle!</CardTitle>
            <CardDescription className="text-center">Test your knowledge to complete the quest.</CardDescription>
        </CardHeader>
        <CardContent>
            <Quiz questions={questData.questions} studentId="player-one" moduleId={params.questId} />
        </CardContent>
      </Card>
    </div>
  );
}
