"use client";

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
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

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.answer;

  const startTimer = useCallback(() => {
    setStartTime(Date.now());
    setInteractions(prev => [...prev, {
        timestamp: new Date().toISOString(),
        type: 'question',
        content: currentQuestion.text
    }]);
  }, [currentQuestion.text]);
  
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
    }
  };

  const getOptionClassName = (option: string) => {
    if (!isAnswered) return '';
    if (option === currentQuestion.answer) return 'text-green-500 font-bold';
    if (option === selectedAnswer && option !== currentQuestion.answer) return 'text-red-500 line-through';
    return '';
  };
  
  if (currentQuestionIndex >= questions.length) {
    return (
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold">Quest Complete!</h3>
          <p className="text-lg">You scored {score} out of {questions.length}.</p>
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
          <Button onClick={() => window.location.reload()}>Replay Boss Battle</Button>
        </div>
      );
  }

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
