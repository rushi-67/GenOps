import AssessmentForm from "@/components/assessment-form";
import Logo from "@/components/logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AssessmentPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-primary/5">
      <div className="absolute top-8 left-8">
        <Logo />
      </div>
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">Your Quest Begins!</CardTitle>
          <CardDescription>
            Let's calibrate your learning journey. Answer a few questions to personalize your adventure.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AssessmentForm />
        </CardContent>
      </Card>
    </div>
  );
}
