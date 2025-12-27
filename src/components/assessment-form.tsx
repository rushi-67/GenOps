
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
import { Loader2, Briefcase, GraduationCap, User, Target, ArrowLeft, Calculator, FlaskConical, Globe, Book, Languages, Palette, Computer, BriefcaseBusiness } from "lucide-react";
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

const subjectInterestsList = [
    { id: "mathematics", label: "Mathematics", icon: <Calculator className="h-8 w-8" /> },
    { id: "science", label: "Science", icon: <FlaskConical className="h-8 w-8" /> },
    { id: "history", label: "History", icon: <Globe className="h-8 w-8" /> },
    { id: "literature", label: "Literature", icon: <Book className="h-8 w-8" /> },
    { id: "languages", label: "Languages", icon: <Languages className="h-8 w-8" /> },
    { id: "arts-design", label: "Arts & Design", icon: <Palette className="h-8 w-8" /> },
    { id: "technology", label: "Technology", icon: <Computer className="h-8 w-8" /> },
    { id: "business", label: "Business", icon: <BriefcaseBusiness className="h-8 w-8" /> },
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
  subjectInterests: z.array(z.string()).min(1, { message: "Please select at least one subject." }),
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

  const { control, handleSubmit, trigger, getValues, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
        subjectInterests: [],
    }
  });

  const totalSteps = 2 + calibrationQuestions.length;
  const selectedInterests = watch("subjectInterests");

  const handleNext = async () => {
    let fieldToValidate: (keyof FormData) | (keyof FormData)[] = [];
    if (step === 0) {
      fieldToValidate = "learningGoal";
    } else if (step === 1) {
      fieldToValidate = "subjectInterests";
    } else if (step > 1 && step <= totalSteps) {
      fieldToValidate = `q${step - 1}` as keyof FormData;
    }
    
    const isValid = await trigger(fieldToValidate);

    if (isValid) {
      if (step < totalSteps) {
        setStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const onSubmit = async (data: FormData) => {
    // Final validation before submitting
    const allFieldsValid = await trigger();
    if (!allFieldsValid) {
        toast({
            title: "Incomplete form",
            description: "Please go back and fill out all the fields.",
            variant: "destructive",
        });
        return;
    }

    setIsLoading(true);
    try {
      const userResponses = JSON.stringify({q1: data.q1, q2: data.q2, q3: data.q3});
      const userInterests = `${data.learningGoal}, ${data.subjectInterests.join(', ')}`;
      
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
    if (step === 1) return getValues("subjectInterests").length > 0;
    if (step > 1 && step < totalSteps) {
        const fieldName = `q${step-1}` as keyof FormData;
        return !!getValues(fieldName) && !errors[fieldName];
    }
    if (step === totalSteps) {
      return true; // Always allow submission on the final step
    }
    return false;
  }

  const handleInterestToggle = (interestId: string) => {
    const currentInterests = getValues("subjectInterests") || [];
    const newInterests = currentInterests.includes(interestId)
        ? currentInterests.filter(id => id !== interestId)
        : [...currentInterests, interestId];
    setValue("subjectInterests", newInterests, { shouldValidate: true });
  }

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center flex flex-col items-center justify-center space-y-4 flex-grow min-h-[400px]">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
          <h2 className="font-headline text-3xl">Forging Your Path</h2>
          <p className="text-muted-foreground">Our AI is creating your personalized learning adventure.</p>
        </div>
      );
    }

    if (step === 0) {
      return (
        <>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-2">What are your learning goals?</h2>
            <p className="text-muted-foreground">Help us understand what you want to achieve with CareeBoost</p>
          </div>
          <Controller
            name="learningGoal"
            control={control}
            render={({ field }) => (
              <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {learningGoals.map((item) => (
                  <div key={item.id}>
                    <RadioGroupItem value={item.id} id={item.id} className="sr-only" />
                    <Label htmlFor={item.id}>
                      <Card className={cn("cursor-pointer hover:border-primary transition-all p-6 flex items-start gap-4", field.value === item.id && "border-primary ring-2 ring-primary")}>
                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                          {item.icon}
                        </div>
                        <div>
                          <p className="font-semibold">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </Card>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}
          />
        </>
      );
    }

    if (step === 1) {
        return (
          <>
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-2">Which subjects interest you?</h2>
              <p className="text-muted-foreground">Select the areas you'd like to focus on</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {subjectInterestsList.map((item) => (
                    <Card 
                        key={item.id}
                        onClick={() => handleInterestToggle(item.id)}
                        className={cn(
                            "cursor-pointer hover:border-primary transition-all p-4 flex flex-col items-center justify-center gap-2 text-center",
                            selectedInterests?.includes(item.id) && "border-primary ring-2 ring-primary"
                        )}
                    >
                        <div className={cn("p-3 rounded-full text-primary", selectedInterests?.includes(item.id) ? 'bg-primary text-primary-foreground' : 'bg-primary/10')}>
                            {item.icon}
                        </div>
                        <p className="font-semibold text-sm">{item.label}</p>
                    </Card>
                ))}
            </div>
          </>
        );
      }
    
    const questionIndex = step - 2;
    if (questionIndex >= 0 && questionIndex < calibrationQuestions.length) {
        const question = calibrationQuestions[questionIndex];
      return (
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-3xl font-bold mb-2">Calibration Question {questionIndex + 1}</h2>
          <p className="text-muted-foreground mb-8">A few quick questions to gauge your current knowledge.</p>
          <div className="space-y-4">
            <p className="text-lg">{question.text}</p>
            <Controller
              name={`q${questionIndex + 1}` as keyof FormData}
              control={control}
              render={({ field }) => (
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2 text-left">
                  {question.options.map((option, index) => (
                    <div key={index}>
                      <RadioGroupItem value={option} id={`${question.id}-opt${index}`} className="sr-only" />
                      <Label htmlFor={`${question.id}-opt${index}`} className="flex items-center space-x-2 p-3 bg-card border rounded-md has-[:checked]:bg-primary/10 has-[:checked]:border-primary cursor-pointer">
                        <span>{option}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            />
          </div>
        </div>
      );
    }

    if (step === totalSteps) {
      return (
        <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Ready to Start?</h2>
            <p className="text-muted-foreground mb-8">You've answered all the questions. Let's forge your path!</p>
        </div>
      )
    }

    return null;
  }

  return (
    <div className="space-y-8">
      <Progress value={(step / totalSteps) * 100} className="h-2" />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 min-h-[450px] flex flex-col justify-between">
        <div className="flex-grow flex flex-col justify-center">
          {renderContent()}
        </div>

        {!isLoading && (
          <div className="flex items-center justify-between pt-8">
            <div>
              {step > 0 && (
                <Button type="button" variant="ghost" onClick={handleBack}>
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
              )}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {Array.from({ length: totalSteps + 1 }).map((_, i) => (
                  <div key={i} className={cn("h-2 w-2 rounded-full", i === step ? "bg-primary" : "bg-muted")} />
                ))}
              </div>
              {step < totalSteps ? (
                <Button type="button" onClick={handleNext} disabled={!currentStepIsValid()}>
                  Next →
                </Button>
              ) : (
                <Button type="submit" disabled={isLoading}>
                  Forge My Path!
                </Button>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
