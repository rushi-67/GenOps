
import QuestCard from "@/components/quest-card";
import { Calculator, Microscope, Landmark } from "lucide-react";

const recommendedQuests = [
    {
        id: 'algebra-101',
        title: 'The Forests of Algebra',
        description: 'Master the basics of algebraic expressions and equations.',
        category: 'Mathematics',
        icon: <Calculator className="h-8 w-8" />,
        progress: 75,
        status: 'in-progress' as 'in-progress',
    },
    {
        id: 'biology-basics',
        title: 'The Cell Saga',
        description: 'Dive deep into the microscopic world of cells and their functions.',
        category: 'Science',
        icon: <Microscope className="h-8 w-8" />,
        progress: 0,
        status: 'new' as 'new',
    },
    {
        id: 'ancient-civilizations',
        title: 'Echoes of Antiquity',
        description: 'Explore the rise and fall of ancient empires and their legacies.',
        category: 'History',
        icon: <Landmark className="h-8 w-8" />,
        progress: 20,
        status: 'in-progress' as 'in-progress',
    },
];


export default function RecommendationsPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Personalized Recommendations</h1>
            <p className="text-muted-foreground mb-8">Based on your recent activity and goals, here are some quests you might enjoy.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedQuests.map((quest) => (
                    <QuestCard key={quest.id} quest={quest} />
                ))}
            </div>
        </div>
    )
}
