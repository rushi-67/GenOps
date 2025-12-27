
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useAuth } from '@/firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Logo from "@/components/logo";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useUser } from "@/firebase/provider";

export default function SignupPage() {
    const auth = useAuth();
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isUserLoading && user && !user.isAnonymous) {
          router.push('/dashboard');
        }
    }, [user, isUserLoading, router]);

    const handleEmailSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            router.push('/assessment');
        } catch (e: any) {
            if (e.code === 'auth/email-already-in-use') {
                setError('This email address is already in use.');
            } else if (e.code === 'auth/weak-password') {
                setError('The password is too weak. Please choose a stronger password.');
            } else {
                setError('An unexpected error occurred. Please try again later.');
            }
            console.error(e);
        }
    };

    if (isUserLoading || (user && !user.isAnonymous)) {
        return (
          <div className="flex h-screen items-center justify-center">
            <p>Loading...</p>
          </div>
        );
    }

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
            {error && (
                <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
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
