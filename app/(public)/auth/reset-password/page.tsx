"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { resetPasswordAction } from "@/actions/auth";
import { demoResetPasswordAction } from "@/actions/demo-auth";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("email", email);

      const action = isDemoMode ? demoResetPasswordAction : resetPasswordAction;
      const result = await action(formData);

      if (result.error) {
        setError(result.error);
      } else {
        setSubmitted(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <svg className="w-10 h-10 text-primary-900" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="font-display text-2xl font-medium text-neutral-900">Personal Fit</span>
          </Link>
          <h1 className="font-display text-3xl font-normal text-neutral-950 mb-2">
            {submitted ? "Check your email" : "Reset your password"}
          </h1>
          <p className="text-neutral-600">
            {submitted
              ? "We&apos;ve sent a password reset link to your email address."
              : "Enter your email and we&apos;ll send you a link to reset your password."}
          </p>
          {isDemoMode && (
            <p className="text-xs text-neutral-400 mt-2">Demo mode — uses localStorage</p>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 p-8">
          {error && (
            <div className="mb-6 p-4 bg-error-light border border-error/20 rounded-lg text-error text-sm">
              {error}
            </div>
          )}

          {submitted ? (
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-success mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Email sent!</h3>
              <p className="text-neutral-600 mb-6">
                If an account exists for {email}, you&apos;ll receive a password reset link shortly.
              </p>
              <Link href="/auth/login">
                <Button variant="outline">Back to Sign In</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />

              <Button type="submit" className="w-full" size="lg" loading={loading}>
                Send Reset Link
              </Button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link href="/auth/login" className="text-primary-700 hover:text-primary-900">
              ← Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}