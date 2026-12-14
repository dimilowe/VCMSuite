'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from './ui/card';

export function SessionManager({ sessionId }: { sessionId?: string }) {
  const [status, setStatus] = useState<'loading' | 'signup' | 'login' | 'error'>('loading');
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (sessionId) {
      fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
        credentials: 'include',
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.userExists === true) {
            setStatus('login');
            setEmail(data.email);
          } else if (data.userExists === false) {
            setStatus('signup');
            setEmail(data.email);
          } else if (data.error) {
            setStatus('error');
            setError(data.error);
          }
        })
        .catch((error) => {
          console.error('Session check failed:', error);
          setStatus('error');
          setError('Failed to verify purchase. Please try again.');
        });
    }
  }, [sessionId]);

  if (status === 'loading') {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="py-12 text-center">
          <p className="text-lg text-muted-foreground">
            Verifying your purchase...
          </p>
        </CardContent>
      </Card>
    );
  }

  if (status === 'error') {
    return (
      <Card className="max-w-md mx-auto">
        <CardContent className="py-12 text-center">
          <p className="text-lg text-red-600 mb-4">{error}</p>
          <p className="text-sm text-muted-foreground">
            Please contact support if this issue persists.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (status === 'signup') {
    const query = new URLSearchParams({
      email,
      redirect_url: '/dashboard?claimPurchases=true',
    });
    return (
      <Card className="mx-auto max-w-md">
        <CardContent className="space-y-4 py-8 text-center">
          <p className="text-lg font-semibold">Your purchase is ready</p>
          <p className="text-sm text-muted-foreground">
            Create a free account with {email} to access it. No additional purchase is required.
          </p>
          <Link
            href={`/signup?${query.toString()}`}
            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
          >
            Create Free Account
          </Link>
          <Link
            href={`/login?${query.toString()}`}
            className="block text-sm font-medium text-orange-600 hover:text-orange-700"
          >
            Already have an account? Sign in
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (status === 'login') {
    return (
      <div className="space-y-4">
        <div className="text-center mb-6">
          <p className="text-lg text-green-600 font-medium">✅ Purchase successful!</p>
          <p className="text-muted-foreground">Login to access your product</p>
        </div>
        <Link
          href={`/login?${new URLSearchParams({
            email,
            redirect_url: '/dashboard?claimPurchases=true',
          }).toString()}`}
          className="mx-auto inline-flex h-10 w-full max-w-md items-center justify-center rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
        >
          Sign In to Access Purchase
        </Link>
      </div>
    );
  }

  return null;
}
