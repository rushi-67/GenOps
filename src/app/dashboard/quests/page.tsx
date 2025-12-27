
import QuestCard from "@/components/quest-card";
import { Calculator, Microscope, Landmark, PenTool, Code, Palette } from "lucide-react";

const allQuests = [
    // Mathematics
    {
        id: 'algebra-101',
        title: 'The Forests of Algebra',
        description: 'Master the basics of algebraic expressions and equations.',
        category: 'Mathematics',
        icon: <Calculator className="h-8 w-8" />,
        progress: 75,
        status: 'in-progress' as 'in-progress',
    },
    // Science
    {
        id: 'biology-basics',
        title: 'The Cell Saga',
        description: 'Dive deep into the microscopic world of cells and their functions.',
        category: 'Science',
        icon: <Microscope className="h-8 w-8" />,
        progress: 0,
        status: 'new' as 'new',
    },
    // History
    {
        id: 'ancient-civilizations',
        title: 'Echoes of Antiquity',
        description: 'Explore the rise and fall of ancient empires and their legacies.',
        category: 'History',
        icon: <Landmark className="h-8 w-8" />,
        progress: 20,
        status: 'in-progress' as 'in-progress',
    },
    // Literature
    {
        id: 'shakespeare-sonnets',
        title: 'Sonnets of the Bard',
        description: 'Analyze the structure and themes of Shakespeare\'s sonnets.',
        category: 'Literature',
        icon: <PenTool className="h-8 w-8" />,
        progress: 100,
        status: 'completed' as 'completed',
    },
    // Computer Science
    {
        id: 'python-pioneers',
        title: 'Python Pioneers',
        description: 'Learn the fundamentals of programming with Python.',
        category: 'Computer Science',
        icon: <Code className="h-8 w-8" />,
        progress: 45,
        status: 'in-progress' as 'in-progress',
    },
    // Art
    {
        id: 'impressionist-painters',
        title: 'Impressionist Visionaries',
        description: 'Discover the revolutionary techniques of Impressionist painters.',
        category: 'Art',
        icon: <Palette className="h-8 w-8" />,
        progress: 0,
        status: 'new' as 'new',
    },
];

export default function QuestsPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">All Quests</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allQuests.map((quest) => (
                    <QuestCard key={quest.id} quest={quest} />
                ))}
            </div>
        </div>
    )
}
