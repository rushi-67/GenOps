
import QuestCard from "@/components/quest-card";
import { allQuests } from "@/lib/quests-data.tsx";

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
