"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";
import { generatePersonalizedQuestsAction } from "@/app/assessment/actions";
import { useToast } from "@/hooks/use-toast";

const interests = [
  { id: "science", label: "Science & Technology" },
  { id: "history", label: "History & Culture" },
  { id: "math", label: "Mathematics" },
  { id: "art", label: "Arts & Literature" },
  { id: "programming", label: "Programming" },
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
  interests: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one item.",
  }),
  q1: z.string().optional(),
  q2: z.string().optional(),
  q3: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function AssessmentForm() {
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const { control, handleSubmit, trigger, getValues } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: [],
    },
  });

  const totalSteps = 2 + calibrationQuestions.length;

  const handleNext = async () => {
    let isValid = true;
    if (step === 0) {
      isValid = await trigger("interests");
    } else if (step > 0 && step <= calibrationQuestions.length) {
      isValid = await trigger(`q${step}` as keyof FormData);
    }
    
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
      const userResponses = JSON.stringify(data);
      const userInterests = data.interests.join(", ");
      
      // In a real app, you would associate the result with the user
      await generatePersonalizedQuests({ userResponses, userInterests });
      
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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <Progress value={(step / totalSteps) * 100} className="mb-8" />
      
      {isLoading ? (
        <div className="flex flex-col items-center justify-center space-y-4 h-48">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="font-headline text-lg">Our AI is forging your learning path...</p>
        </div>
      ) : (
        <>
          {step === 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">What are your interests?</h3>
              <p className="text-muted-foreground">This helps us tailor your quests.</p>
              <div className="grid grid-cols-2 gap-4">
                <Controller
                  name="interests"
                  control={control}
                  render={({ field }) => (
                    <>
                      {interests.map((item) => (
                        <div key={item.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={item.id}
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...(field.value || []), item.id])
                                : field.onChange(
                                    (field.value || []).filter(
                                      (value) => value !== item.id
                                    )
                                  );
                            }}
                          />
                          <Label htmlFor={item.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {item.label}
                          </Label>
                        </div>
                      ))}
                    </>
                  )}
                />
              </div>
            </div>
          )}

          {step > 0 && step <= calibrationQuestions.length && (
            <div className="space-y-4">
               <h3 className="text-xl font-semibold">Calibration Question {step}</h3>
               <p className="text-lg">{calibrationQuestions[step-1].text}</p>
                <Controller
                  name={`q${step}` as keyof FormData}
                  control={control}
                  render={({ field }) => (
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="space-y-2">
                      {calibrationQuestions[step - 1].options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <RadioGroupItem value={option} id={`${calibrationQuestions[step-1].id}-opt${index}`} />
                          <Label htmlFor={`${calibrationQuestions[step-1].id}-opt${index}`}>{option}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}
                />
            </div>
          )}
          
          <div className="flex justify-between">
            {step > 0 && <Button type="button" variant="outline" onClick={handleBack}>Back</Button>}
            {step < calibrationQuestions.length ? (
              <Button type="button" onClick={handleNext} className="ml-auto">Next</Button>
            ) : (
               <Button type="submit" className="ml-auto">Forge My Path!</Button>
            )}
          </div>
        </>
      )}
    </form>
  );
}
