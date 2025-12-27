
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Loader2, Briefcase, GraduationCap, User, Target } from "lucide-react";
import { generatePersonalizedQuestsAction } from "@/app/assessment/actions";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { cn } from "@/lib/utils";

const learningGoals = [
  {
    id: "academic-excellence",
    label: "Academic Excellence",
    description: "Improve grades and test scores",
    icon: <GraduationCap className="h-6 w-6" />,
  },
  {
    id: "career-development",
    label: "Career Development",
    description: "Build skills for professional growth",
    icon: <Briefcase className="h-6 w-6" />,
  },
  {
    id: "personal-growth",
    label: "Personal Growth",
    description: "Learn for curiosity and self-improvement",
    icon: <User className="h-6 w-6" />,
  },
  {
    id: "competitive-exams",
    label: "Competitive Exams",
    description: "Prepare for entrance exams",
    icon: <Target className="h-6 w-6" />,
  },
];

const calibrationQuestions = [
  {
    id: "q1",
    text: "Which of these is a prime number?",
    options: ["9", "15", "17", "21"],
    answer: "17",
  },
  {
    id: "q2",
    text: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    answer: "William Shakespeare",
  },
  {
    id: "q3",
    text: "What is the chemical symbol for water?",
    options: ["O2", "CO2", "H2O", "NaCl"],
    answer: "H2O",
  },
];

const formSchema = z.object({
  learningGoal: z.string({ required_error: "Please select a learning goal." }),
  q1: z.string({ required_error: "Please select an answer." }),
  q2: z.string({ required_error: "Please select an answer." }),
  q3: z.string({ required_error: "Please select an answer." }),
});

type FormData = z.infer<typeof formSchema>;

export default function AssessmentForm() {
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const { control, handleSubmit, trigger, getValues, formState: { errors, isValid: isFormValid } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange", 
  });

  const totalSteps = 1 + calibrationQuestions.length;

  const handleNext = async () => {
    let fieldToValidate: keyof FormData | (keyof FormData)[] = [];
    if (step === 0) {
      fieldToValidate.push("learningGoal");
    } else if (step > 0 && step <= calibrationQuestions.length) {
      fieldToValidate.push(`q${step}` as keyof FormData);
    }
    
    const isValid = await trigger(fieldToValidate);

    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const userResponses = JSON.stringify({q1: data.q1, q2: data.q2, q3: data.q3});
      const userInterests = data.learningGoal;
      
      // In a real app, you would associate the result with the user
      await generatePersonalizedQuestsAction({ userResponses, userInterests });
      
      toast({
        title: "Your path is set!",
        description: "Redirecting you to your personalized dashboard.",
      });

      router.push("/dashboard");

    } catch (error) {
      console.error(error);
      toast({
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with our AI. Please try again.",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };
  
  const currentStepIsValid = () => {
    if (step === 0) return !!getValues("learningGoal");
    if (step > 0 && step <= calibrationQuestions.length) {
        const fieldName = `q${step}` as keyof FormData;
        return !!getValues(fieldName) && !errors[fieldName];
    }
    return false;
  }

  return (
    <Card className="w-full shadow-2xl">
      <CardHeader>
        <Progress value={(step / totalSteps) * 100} className="mb-8 h-2" />
        {isLoading ? (
          <div className="text-center">
            <CardTitle className="font-headline text-3xl">Forging Your Path</CardTitle>
            <CardDescription>Our AI is creating your personalized learning adventure.</CardDescription>
          </div>
        ) : (
          <>
            {step === 0 && (
              <div className="text-center">
                <CardTitle className="font-headline text-3xl">What are your learning goals?</CardTitle>
                <CardDescription>Help us understand what you want to achieve with CareeBoost</CardDescription>
              </div>
            )}
            {step > 0 && step <= calibrationQuestions.length && (
              <div className="text-center">
                <CardTitle className="font-headline text-3xl">Calibration Question {step}</CardTitle>
                <CardDescription>A few quick questions to gauge your current knowledge.</CardDescription>
              </div>
            )}
          </>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 min-h-[300px] flex flex-col">
          
          {isLoading ? (
            <div className="flex flex-col items-center justify-center space-y-4 flex-grow">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
          ) : (
            <div className="flex-grow">
              {step === 0 && (
                <Controller
                  name="learningGoal"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {learningGoals.map((item) => (
                        <div key={item.id}>
                          <RadioGroupItem value={item.id} id={item.id} className="sr-only" />
                          <Label htmlFor={item.id}>
                            <Card className={cn("cursor-pointer hover:border-primary transition-all", field.value === item.id && "border-primary ring-2 ring-primary")}>
                              <CardContent className="p-6 flex items-start gap-4">
                                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                                  {item.icon}
                                </div>
                                <div>
                                  <p className="font-semibold">{item.label}</p>
                                  <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                              </CardContent>
                            </Card>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}
                />
              )}

              {step > 0 && step <= calibrationQuestions.length && (
                 <div className="space-y-4 max-w-md mx-auto">
                    <p className="text-lg text-center">{calibrationQuestions[step-1].text}</p>
                     <Controller
                       name={`q${step}` as keyof FormData}
                       control={control}
                       render={({ field }) => (
                         <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                           {calibrationQuestions[step - 1].options.map((option, index) => (
                             <div key={index} className="flex items-center space-x-2 p-3 bg-background rounded-md border has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                               <RadioGroupItem value={option} id={`${calibrationQuestions[step-1].id}-opt${index}`} />
                               <Label htmlFor={`${calibrationQuestions[step-1].id}-opt${index}`} className="w-full cursor-pointer">{option}</Label>
                             </div>
                           ))}
                         </RadioGroup>
                       )}
                     />
                 </div>
              )}
            </div>
          )}
          
          {!isLoading && (
            <div className="flex items-center justify-between pt-8">
                <div>
                    {step > 0 && <Button type="button" variant="outline" onClick={handleBack}>← Back</Button>}
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                        {Array.from({ length: totalSteps }).map((_, i) => (
                            <div key={i} className={cn("h-2 w-2 rounded-full", i === step ? "bg-primary" : "bg-muted")}/>
                        ))}
                    </div>
                    {step < totalSteps - 1 ? (
                    <Button type="button" onClick={handleNext} disabled={!currentStepIsValid()}>Next →</Button>
                    ) : (
                    <Button type="submit" disabled={!currentStepIsValid()}>Forge My Path!</Button>
                    )}
                </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
