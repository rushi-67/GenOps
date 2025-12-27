
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Book, BrainCircuit, FlaskConical, Globe, Palette, Calculator } from "lucide-react";

const subjects = [
    { name: "Mathematics", icon: <Calculator className="h-10 w-10" />, color: "text-blue-500", id: "mathematics" },
    { name: "History", icon: <Globe className="h-10 w-10" />, color: "text-orange-500", id: "history" },
    { name: "Science", icon: <FlaskConical className="h-10 w-10" />, color: "text-green-500", id: "science" },
    { name: "Literature", icon: <Book className="h-10 w-10" />, color: "text-purple-500", id: "literature" },
    { name: "Computer Science", icon: <BrainCircuit className="h-10 w-10" />, color: "text-red-500", id: "computer-science" },
    { name: "Art", icon: <Palette className="h-10 w-10" />, color: "text-yellow-500", id: "art" },
];

export default function SubjectsPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Subjects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjects.map((subject) => (
                    <Link key={subject.id} href={`/dashboard/subjects/${subject.id}`} passHref>
                        <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className={subject.color}>
                                    {subject.icon}
                                </div>
                                <div>
                                    <CardTitle className="font-headline text-2xl">{subject.name}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription>Explore quests and lessons in {subject.name}.</CardDescription>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
