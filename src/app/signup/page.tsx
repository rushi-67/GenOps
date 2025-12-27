
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useAuth } from '@/firebase';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/logo";

export default function SignupPage() {
    const auth = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmailSignUp = (e: React.FormEvent) => {
        e.preventDefault();
        initiateEmailSignUp(auth, email, password);
        router.push('/assessment');
    };

  return (
    <div className="flex items-center justify-center min-h-screen bg-primary/5">
        <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center mb-4">
                <Logo />
            </div>
          <CardTitle className="text-2xl font-bold">Begin Your Adventure</CardTitle>
          <CardDescription>Create an account to start your learning quest.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailSignUp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>
        </CardContent>
        <CardFooter className="text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline ml-1">
                Login
            </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
