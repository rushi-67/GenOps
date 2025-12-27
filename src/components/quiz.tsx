"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, Loader2, Trophy, Star, ArrowRight } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { adaptiveMicroLessons } from '@/ai/flows/adaptive-micro-lessons';
import type { AdaptiveMicroLessonsOutput } from '@/ai/flows/adaptive-micro-lessons';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import Link from 'next/link';

type Question = {
  id: string;
  text: string;
  options: string[];
  answer: string;
  hesitationTime: number;
};

type Interaction = {
    timestamp: string;
    type: 'question' | 'answer';
    content: string;
    correct?: boolean;
    hesitationTime?: number;
}

export default function Quiz({ questions, studentId, moduleId }: { questions: Question[], studentId: string, moduleId: string }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [sideQuest, setSideQuest] = useState<AdaptiveMicroLessonsOutput | null>(null);

  const [quizStartTime] = useState(() => Date.now());
  const [totalTime, setTotalTime] = useState(0);


  const currentQuestion = questions[currentQuestionIndex];
  
  const startTimer = useCallback(() => {
    setStartTime(Date.now());
    if (currentQuestion) {
      setInteractions(prev => [...prev, {
          timestamp: new Date().toISOString(),
          type: 'question',
          content: currentQuestion.text
      }]);
    }
  }, [currentQuestion]);
  
  useEffect(() => {
    startTimer();
  }, [currentQuestionIndex, startTimer]);

  const handleAnswerSubmit = async () => {
    if (!selectedAnswer) return;

    const endTime = Date.now();
    const timeTaken = (endTime - startTime) / 1000; // in seconds
    const correct = selectedAnswer === currentQuestion.answer;

    setIsAnswered(true);
    if (correct) {
      setScore(prev => prev + 1);
    }
    
    const newInteraction: Interaction = {
        timestamp: new Date().toISOString(),
        type: 'answer',
        content: selectedAnswer,
        correct: correct,
        hesitationTime: timeTaken
    };
    const updatedInteractions = [...interactions, newInteraction];
    setInteractions(updatedInteractions);

    if (currentQuestionIndex === questions.length - 1) {
        setTotalTime(Math.round((Date.now() - quizStartTime) / 1000));
    }

    if (!correct || timeTaken > currentQuestion.hesitationTime) {
      setIsAiLoading(true);
      try {
        const suggestion = await adaptiveMicroLessons({
          studentId,
          moduleId,
          interactions: updatedInteractions
        });
        if (suggestion.suggestedMicroLessons.length > 0) {
            setSideQuest(suggestion);
        }
      } catch (error) {
        console.error("Failed to get side quest:", error);
      } finally {
        setIsAiLoading(false);
      }
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // This is the last question, so we are finished
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setInteractions([]);
    setSideQuest(null);
    setIsAnswered(false);
    setSelectedAnswer(null);
    setTotalTime(0);
  }

  const getOptionClassName = (option: string) => {
    if (!isAnswered) return '';
    if (option === currentQuestion.answer) return 'text-green-500 font-bold';
    if (option === selectedAnswer && option !== currentQuestion.answer) return 'text-red-500 line-through';
    return '';
  };
  
  if (currentQuestionIndex >= questions.length) {
    const totalPoints = score * 10;
    const answeredCount = questions.length;
    const performance = (score / answeredCount) > 0.7 ? "Excellent" : (score / answeredCount) > 0.4 ? "Average" : "Needs Improvement";

    return (
        <div className="space-y-6">
            <Card className="text-center">
                <CardContent className="p-8">
                    <div className="mx-auto h-20 w-20 rounded-full bg-yellow-100 flex items-center justify-center mb-4">
                        <Trophy className="h-12 w-12 text-yellow-500" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Challenge Complete!</h2>

                    <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                        <div>
                            <p className="text-3xl font-bold text-primary">{totalPoints}</p>
                            <p className="text-sm text-muted-foreground">Total Points</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">{answeredCount}</p>
                            <p className="text-sm text-muted-foreground">Questions Answered</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">{totalTime}s</p>
                            <p className="text-sm text-muted-foreground">Time Taken</p>
                        </div>
                    </div>
                    <Badge variant="secondary" className="mb-6 bg-yellow-100 text-yellow-800">{performance}</Badge>
                    <div className="flex gap-4 justify-center">
                        <Button onClick={handleReset} className="bg-blue-500 hover:bg-blue-600 text-white">Play Again</Button>
                        <Button asChild variant="outline">
                            <Link href="/dashboard">Back to Dashboard</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-2">
                <h3 className="font-bold text-lg">Achievements Unlocked</h3>
                <Card className="bg-yellow-50 border-yellow-200">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-2 bg-yellow-100 rounded-full">
                            <Star className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div>
                            <p className="font-semibold">Challenge Completed</p>
                            <p className="text-sm text-muted-foreground">Finished a learning module</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

if (!currentQuestion) {
    // This can happen briefly when the quiz finishes.
    // Return null or a loading state to prevent crashing.
    return null;
}

const isCorrect = selectedAnswer === currentQuestion.answer;

  return (
    <div className="space-y-6">
        <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} />
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">{currentQuestionIndex + 1}. {currentQuestion.text}</h3>
        <RadioGroup
          value={selectedAnswer || ''}
          onValueChange={setSelectedAnswer}
          disabled={isAnswered}
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-3">
              <RadioGroupItem value={option} id={`q${currentQuestion.id}-opt${index}`} />
              <Label htmlFor={`q${currentQuestion.id}-opt${index}`} className={`text-lg ${getOptionClassName(option)}`}>
                {option}
              </Label>
              {isAnswered && option === currentQuestion.answer && <CheckCircle2 className="h-5 w-5 text-green-500" />}
              {isAnswered && option === selectedAnswer && option !== currentQuestion.answer && <XCircle className="h-5 w-5 text-red-500" />}
            </div>
          ))}
        </RadioGroup>
      </div>
      <div className="h-10">
        {!isAnswered ? (
          <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer}>Submit Answer</Button>
        ) : (
          <div className="flex justify-between items-center">
            <Button onClick={handleNextQuestion}>
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quest'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            {isAiLoading && <Loader2 className="h-6 w-6 animate-spin text-primary" />}
          </div>
        )}
      </div>

      <AlertDialog open={!!sideQuest} onOpenChange={() => setSideQuest(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className='font-headline text-2xl'>Side Quest Suggestion!</AlertDialogTitle>
            <AlertDialogDescription>
              {sideQuest?.reason} Our AI noticed you might need a little extra practice on a concept.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className='space-y-2'>
            {sideQuest?.suggestedMicroLessons.map(lesson => (
                <div key={lesson.lessonId} className='p-3 border rounded-lg bg-muted/50'>
                    <h4 className='font-bold'>{lesson.title}</h4>
                    <p className='text-sm text-muted-foreground'>{lesson.description}</p>
                </div>
            ))}
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setSideQuest(null)}>Accept Side Quest</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
