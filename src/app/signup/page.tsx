"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Mail, Lock, User, ArrowRight, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import authService from '@/services/auth.service';
import { authUtils } from '@/utils/auth';

const SignupPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
    // Clear error when user starts typing
    if (errors[id]) {
      setErrors({ ...errors, [id]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Client-side validation
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Validation error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      setErrors({ confirmPassword: 'Passwords do not match' });
      return;
    }

    // Check password length (API requires at least 6 characters)
    if (formData.password.length < 6) {
      toast({
        title: "Validation error",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      setErrors({ password: 'Password must be at least 6 characters long' });
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await authService.signupUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      
      if (response.success && response.data) {
        // Save token and user data
        authUtils.setToken(response.data.token);
        authUtils.setUser(response.data.user);
        
        const userRole = response.data.user.role;
        
        toast({
          title: "Account created successfully",
          description: `Welcome, ${response.data.user.name}!`,
          variant: "default",
        });
        
        // Redirect based on user role
        setTimeout(() => {
          if (userRole === 'superadmin') {
            router.push('/admin');
          } else {
            // Regular users go to home page
            router.push('/');
          }
        }, 1500);
      } else {
        toast({
          title: "Signup failed",
          description: response.message || "Failed to create account",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      
      // Handle validation errors
      if (error.errors) {
        setErrors(error.errors);
        const firstError = Object.values(error.errors)[0];
        toast({
          title: "Validation error",
          description: firstError as string,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Signup failed",
          description: error.message || "Failed to create account. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const passwordRequirements = [
    { label: 'At least 6 characters', met: formData.password.length >= 6 },
  ];

  return (
    <div className="bg-gradient-subtle min-h-screen flex items-center justify-center py-12 px-4">
      <div className="container max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-lg text-muted-foreground">
            Sign up to get started with your admin panel
          </p>
        </div>

        <Card className="card-elevated">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-heading">Sign Up</CardTitle>
            <CardDescription>
              Enter your information to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`pl-10 ${errors.name ? 'border-destructive' : ''}`}
                    required
                  />
                </div>
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="john.doe@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`pl-10 ${errors.email ? 'border-destructive' : ''}`}
                    required
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password (min 6 characters)"
                    value={formData.password}
                    onChange={handleChange}
                    className={`pl-10 ${errors.password ? 'border-destructive' : ''}`}
                    required
                  />
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive">{errors.password}</p>
                )}
                {formData.password && (
                  <div className="mt-2 space-y-1 p-3 bg-muted rounded-md">
                    {passwordRequirements.map((req, index) => (
                      <div key={index} className="flex items-center gap-2 text-xs">
                        <CheckCircle
                          className={`h-3 w-3 ${
                            req.met ? 'text-success' : 'text-muted-foreground'
                          }`}
                        />
                        <span
                          className={
                            req.met ? 'text-foreground' : 'text-muted-foreground'
                          }
                        >
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`pl-10 ${errors.confirmPassword ? 'border-destructive' : ''}`}
                    required
                  />
                </div>
                {(errors.confirmPassword || (formData.confirmPassword && formData.password !== formData.confirmPassword)) && (
                  <p className="text-sm text-destructive">
                    {errors.confirmPassword || 'Passwords do not match'}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full btn-primary"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? 'Creating account...' : 'Create Account'}
                {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <Link
                href="/login"
                className="text-primary font-medium hover:underline"
              >
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default function SignupPageComponent() {
  return <SignupPage />;
}

