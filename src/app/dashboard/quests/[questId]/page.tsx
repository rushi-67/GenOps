import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Calculator } from "lucide-react";
import Quiz from "@/components/quiz";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Mock data, in a real app this would be fetched based on params.questId
const questData = {
    id: 'algebra-101',
    title: 'The Forests of Algebra',
    category: 'Mathematics',
    icon: <Calculator className="h-8 w-8" />,
    lesson: `Welcome, brave adventurer, to the Forests of Algebra. Here, numbers and letters dance together in mysterious ways. Our first task is to understand the concept of a 'variable'. A variable is a symbol, like 'x' or 'y', that represents a number we do not know yet. 
    
    Think of it as a treasure chest. You don't know what's inside, but you know it holds some value. For example, in the expression 'x + 5', 'x' is our variable. If we later discover that the treasure 'x' is worth 10, then the total value is 10 + 5 = 15.

    Your journey will require you to solve for these unknown values, balance equations, and navigate through the dense woods of polynomials. Stay sharp, for the path is filled with challenges!`,
    questions: [
        {
          id: 'q1',
          text: "In the expression 'y - 7', what is the variable?",
          options: ["y", "7", "-", "="],
          answer: "y",
          hesitationTime: 10, // seconds
        },
        {
          id: 'q2',
          text: "If x = 3, what is the value of 2x + 4?",
          options: ["9", "10", "6", "14"],
          answer: "10",
          hesitationTime: 15,
        },
        {
          id: 'q3',
          text: "Which of the following is an equation?",
          options: ["5x + 10", "x/2", "3y = 12", "8 - z"],
          answer: "3y = 12",
          hesitationTime: 12,
        },
      ]
};


export default function QuestPage({ params }: { params: { questId: string } }) {
  return (
    <div className="space-y-8">
      <Button asChild variant="outline">
        <Link href="/dashboard">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Quests
        </Link>
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
                <BookOpen className="h-8 w-8" />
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
