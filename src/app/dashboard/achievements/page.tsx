
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const achievements = [
  {
    title: "First Steps",
    description: "Complete your first lesson",
    rarity: "Common",
    unlocked: true,
    color: "bg-green-400",
    borderColor: "border-yellow-300",
  },
  {
    title: "Speed Learner",
    description: "Complete 5 lessons in one day",
    rarity: "Rare",
    unlocked: true,
    color: "bg-blue-400",
    borderColor: "border-yellow-300",
  },
  {
    title: "Knowledge Seeker",
    description: "Explore all subject areas",
    rarity: "Epic",
    unlocked: true,
    color: "bg-purple-400",
    borderColor: "border-yellow-300",
  },
  {
    title: "Perfect Score",
    description: "Get 100% on any assessment",
    rarity: "Legendary",
    unlocked: false,
    color: "bg-gray-300",
    borderColor: "border-gray-200",
  },
  {
    title: "Helping Hand",
    description: "Help 10 fellow students",
    rarity: "Rare",
    unlocked: false,
    color: "bg-gray-300",
    borderColor: "border-gray-200",
  },
  {
    title: "Marathon Learner",
    description: "Study for 30 days straight",
    rarity: "Epic",
    unlocked: false,
    color: "bg-gray-300",
    borderColor: "border-gray-200",
  },
];

const rarityColors: { [key: string]: string } = {
  Common: "bg-green-100 text-green-800",
  Rare: "bg-blue-100 text-blue-800",
  Epic: "bg-purple-100 text-purple-800",
  Legendary: "bg-yellow-100 text-yellow-800",
};

export default function AchievementsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Achievements</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => (
          <Card
            key={index}
            className={cn(
              "text-center p-6 flex flex-col items-center justify-center transition-shadow hover:shadow-xl",
              achievement.unlocked ? "bg-card" : "bg-card/50",
              achievement.unlocked ? achievement.borderColor : "border-gray-200 dark:border-gray-700"
            )}
            style={{ borderWidth: achievement.unlocked ? '2px' : '1px' }}
          >
            <CardContent className="p-0 flex flex-col items-center gap-3">
              <div
                className={cn(
                  "h-20 w-20 rounded-full flex items-center justify-center mb-4",
                  achievement.unlocked ? achievement.color : "bg-muted"
                )}
              >
                <Trophy
                  className={cn(
                    "h-10 w-10",
                    achievement.unlocked ? "text-white" : "text-muted-foreground"
                  )}
                />
              </div>
              <h2 className="text-xl font-bold">{achievement.title}</h2>
              <p className="text-muted-foreground text-sm">
                {achievement.description}
              </p>
              <Badge
                className={cn(
                  "capitalize",
                  achievement.unlocked
                    ? rarityColors[achievement.rarity]
                    : "bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                )}
                variant="secondary"
              >
                {achievement.rarity}
              </Badge>
              {achievement.unlocked && (
                <div className="flex items-center text-sm text-yellow-500 font-semibold mt-2">
                  <Check className="h-4 w-4 mr-1" /> Unlocked
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
