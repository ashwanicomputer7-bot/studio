"use client";

import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function LoginPage() {
  const { login, register } = useAuth(); // Add register
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name && password) {
      setLoading(true);
      try {
        await login(name, password);
      } catch (error: any) {
        // If login fails, try to register the admin user for the first time
        if (name === 'ashwani' && error.code === 'auth/user-not-found') {
          try {
            await register(name, `${name.toLowerCase()}@shopwave.com`, password);
          } catch (registerError: any) {
            toast({
              variant: "destructive",
              title: "Admin Registration Failed",
              description: registerError.message || "Could not create admin account.",
            });
          }
        } else {
          toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Please check your credentials and try again.",
          });
        }
        setLoading(false);
      }
    }
  };
  
  const handleDemoLogin = (demoName: string, demoPass: string) => {
    setName(demoName);
    setPassword(demoPass);
  }


  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-2xl">Login to ShopWave</CardTitle>
          <CardDescription>Enter your credentials to access your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input id="name" type="text" placeholder="e.g. ashwani" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
            </div>
            <Button className="w-full mt-6" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Hint: Use <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => handleDemoLogin('ashwani', 'fdsguyewrt865@SSA3f')}>ashwani</Button> or <Button variant="link" size="sm" className="p-0 h-auto" onClick={() => handleDemoLogin('user', 'password123')}>user</Button> with the provided passwords.
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">
              Register
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
