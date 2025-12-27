import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { Badge } from "@/components/ui/badge";
import { ArrowUp, Award, BookCopy, CheckCircle, Clock, Flame, Goal, Star, Trophy } from "lucide-react";

const stats = [
    {
        title: 'Total Points',
        value: '2,847',
        change: '+12% this week',
        icon: <Star className="h-6 w-6 text-yellow-500" />,
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10'
    },
    {
        title: 'Learning Streak',
        value: '156',
        change: 'Days in a row',
        icon: <Flame className="h-6 w-6 text-orange-500" />,
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10'
    },
    {
        title: 'Completed Courses',
        value: '23',
        change: '94% completion rate',
        icon: <CheckCircle className="h-6 w-6 text-green-500" />,
        color: 'text-green-500',
        bgColor: 'bg-green-500/10'
    },
    {
        title: 'Global Rank',
        value: '#127',
        change: 'Top 5% globally',
        icon: <Trophy className="h-6 w-6 text-blue-500" />,
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10'
    }
];

const recentActivities = [
    {
        title: 'Math Wizard Badge Earned',
        time: '2 hours ago',
        icon: <Trophy className="h-6 w-6 text-yellow-500" />,
        bgColor: 'bg-yellow-500/10'
    },
    {
        title: 'Physics Lab Simulation Completed',
        time: '4 hours ago',
        icon: <CheckCircle className="h-6 w-6 text-green-500" />,
        bgColor: 'bg-green-500/10'
    },
    {
        title: '7-Day Learning Streak!',
        time: '1 day ago',
        icon: <Flame className="h-6 w-6 text-orange-500" />,
        bgColor: 'bg-orange-500/10'
    },
    {
        title: 'Advanced Level Unlocked in History',
        time: '2 days ago',
        icon: <Star className="h-6 w-6 text-purple-500" />,
        bgColor: 'bg-purple-500/10'
    }
];

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <Card className="bg-gradient-to-r from-primary to-purple-600 text-primary-foreground shadow-lg">
                <CardContent className="p-6 flex justify-between items-center">
                    <div>
                        <h1 className="font-headline text-3xl font-bold">Welcome back, Alex!</h1>
                        <p className="text-primary-foreground/80 max-w-lg">Based on your interests in history, we've prepared personalized lessons for you.</p>
                        <div className="flex items-center gap-6 mt-4 text-sm">
                            <div className="flex items-center gap-2">
                                <Goal className="h-5 w-5" />
                                <span>Goals: 1 selected</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                <span>Daily: 15-30 min</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <BookCopy className="h-5 w-5" />
                                <span>Style: reading</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-5xl">Level 12</p>
                        <p className="text-primary-foreground/80">Scholar</p>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <div className={`p-2 ${stat.bgColor} rounded-lg`}>
                                {stat.icon}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground flex items-center">
                                {stat.change.startsWith('+') || stat.change.startsWith('Top') ? <ArrowUp className="h-3 w-3 mr-1" /> : null}
                                {stat.change}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold">Recommended for You</h2>
                        <Badge variant="outline" className="border-primary text-primary">Based on your interests</Badge>
                    </div>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="grid grid-cols-1 md:grid-cols-3">
                            <div className="relative md:col-span-1">
                                <Image src="https://picsum.photos/seed/renaissance/600/400" alt="Renaissance Art" width={600} height={400} className="object-cover w-full h-full" data-ai-hint="renaissance art" />
                                <Badge className="absolute top-2 left-2 bg-green-100 text-green-800">Easy</Badge>
                            </div>
                            <div className="md:col-span-2 p-6 flex flex-col">
                                <h3 className="font-headline text-2xl font-bold mb-1">Renaissance Art Analysis</h3>
                                <Badge variant="secondary" className="w-fit mb-4">History</Badge>
                                <p className="text-muted-foreground flex-grow mb-4">Explore the masterpieces of the Italian Renaissance and understand the cultural context behind them.</p>
                                <div className="flex items-center justify-between text-muted-foreground text-sm mb-4">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4" />
                                        <span>20 min</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Star className="h-4 w-4" />
                                        <span>75 points</span>
                                    </div>
                                </div>
                                <Button className="w-full">Start Learning</Button>
                            </div>
                        </div>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
                    <Card>
                        <CardContent className="p-6 space-y-4">
                            {recentActivities.map((activity, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <div className={`p-3 rounded-full ${activity.bgColor}`}>
                                        {activity.icon}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{activity.title}</p>
                                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
