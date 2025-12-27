
import QuestCard from "@/components/quest-card";
import { ArrowLeft, Calculator, Microscope, Landmark, PenTool, Code, Palette, Book, BrainCircuit, FlaskConical, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { allQuests } from "@/lib/quests-data.tsx";

const subjectDetails: { [key: string]: { name: string; icon: React.ReactNode, description: string } } = {
    'mathematics': { name: 'Mathematics', icon: <Calculator className="h-10 w-10" />, description: 'Sharpen your mind with numbers, patterns, and logic.' },
    'history': { name: 'History', icon: <Globe className="h-10 w-10" />, description: 'Journey through time and uncover the stories of the past.' },
    'science': { name: 'Science', icon: <FlaskConical className="h-10 w-10" />, description: 'Explore the wonders of the natural world, from atoms to galaxies.' },
    'literature': { name: 'Literature', icon: <Book className="h-10 w-10" />, description: 'Immerse yourself in timeless stories and poetic verses.' },
    'computer-science': { name: 'Computer Science', icon: <BrainCircuit className="h-10 w-10" />, description: 'Build the future by learning the language of computers.' },
    'art': { name: 'Art', icon: <Palette className="h-10 w-10" />, description: 'Unleash your creativity and explore visual expression.' },
};

export default function SubjectQuestsPage({ params }: { params: { subjectId: string } }) {
    const subjectId = decodeURIComponent(params.subjectId);
    const subjectInfo = subjectDetails[subjectId];
    const subjectName = subjectInfo?.name || "Subject";
    const questsForSubject = allQuests.filter(quest => quest.category.toLowerCase().replace(/\s/g, '-') === subjectId);

    return (
        <div className="space-y-8">
            <Button asChild variant="outline">
                <Link href="/dashboard/subjects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Subjects
                </Link>
            </Button>
            
            <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    {subjectInfo?.icon}
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{subjectName}</h1>
                    <p className="text-muted-foreground">{subjectInfo?.description}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {questsForSubject.length > 0 ? (
                    questsForSubject.map((quest) => (
                        <QuestCard key={quest.id} quest={quest} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <p className="text-muted-foreground">No quests available for this subject yet. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
