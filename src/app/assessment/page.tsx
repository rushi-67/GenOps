import AssessmentForm from "@/components/assessment-form";
import Logo from "@/components/logo";

export default function AssessmentPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-background">
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <Logo />
          <span className="text-sm font-medium text-muted-foreground">Step 1 of 4</span>
        </div>
        <AssessmentForm />
      </div>
    </div>
  );
}
