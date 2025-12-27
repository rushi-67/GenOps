import QuestCard from "@/components/quest-card";
import { BookOpen, Brain, Calculator, Palette } from "lucide-react";

const quests = [
  {
    id: 'algebra-101',
    title: 'The Forests of Algebra',
    description: 'Begin your journey by mastering the basics of algebraic expressions.',
    category: 'Mathematics',
    icon: <Calculator className="h-8 w-8" />,
    progress: 75,
    status: 'in-progress'
  },
  {
    id: 'renaissance-art',
    title: 'Renaissance Revival',
    description: 'Explore the art and artists of the Italian Renaissance.',
    category: 'Arts & Literature',
    icon: <Palette className="h-8 w-8" />,
    progress: 20,
    status: 'in-progress'
  },
  {
    id: 'intro-to-python',
    title: 'The Serpent`s Code',
    description: 'Learn the fundamentals of Python, a powerful and versatile language.',
    category: 'Programming',
    icon: <BookOpen className="h-8 w-8" />,
    progress: 0,
    status: 'new'
  },
  {
    id: 'neuroscience-basics',
    title: 'Journey into the Mind',
    description: 'Uncover the secrets of the brain and nervous system.',
    category: 'Science & Technology',
    icon: <Brain className="h-8 w-8" />,
    progress: 100,
    status: 'completed'
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-4xl font-bold">Welcome back, Adventurer!</h1>
        <p className="text-muted-foreground text-lg">Your next set of quests awaits. Continue your journey!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quests.map((quest) => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
      </div>
    </div>
  );
}
