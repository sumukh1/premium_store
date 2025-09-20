'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';

const formSchema = z.object({
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  otp: z.string().optional(),
});

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phone: '',
      otp: '',
    },
  });

  const handleSendOtp = () => {
    // In a real app, you'd trigger the OTP sending logic here.
    const phone = form.getValues('phone');
    if (phone.length >= 10) {
      setError(null);
      setOtpSent(true);
      toast({ title: 'OTP Sent', description: 'Check your phone for the one-time password.' });
    } else {
      form.trigger('phone');
    }
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setError(null);
    // This is a mock login. In a real app, you'd verify the OTP.
    if (otpSent && values.otp && values.otp.length === 6) {
      login({
        name: 'Test User',
        phone: values.phone,
        address: '123 Main St, Anytown USA',
      });
      toast({ title: 'Login Successful', description: "Welcome back!" });
      router.push('/account');
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to access your account using your phone number.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="123-456-7890" {...field} disabled={otpSent} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {otpSent && (
                <FormField
                  control={form.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>One-Time Password (OTP)</FormLabel>
                      <FormControl>
                        <Input placeholder="••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              
              {!otpSent ? (
                 <Button type="button" className="w-full font-bold" size="lg" onClick={handleSendOtp}>Send OTP</Button>
              ) : (
                <Button type="submit" className="w-full font-bold" size="lg">Verify & Sign In</Button>
              )}
            </form>
          </Form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link href="/account/register" className="font-medium text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
