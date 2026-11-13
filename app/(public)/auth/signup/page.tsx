"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signupAction } from "@/actions/auth";
import { demoSignupAction } from "@/actions/demo-auth";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("email", formData.email);
      fd.append("password", formData.password);
      fd.append("fullName", formData.fullName);

      const action = isDemoMode ? demoSignupAction : signupAction;
      const result = await action(fd);

      if (result.error) {
        setError(result.error);
      } else {
        router.push("/dashboard");
        router.refresh();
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
          <h1 className="font-display text-3xl font-normal text-neutral-950 mb-2">Create your account</h1>
          <p className="text-neutral-600">Start finding your perfect fit today</p>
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

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Full Name"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              required
              autoComplete="name"
            />

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              autoComplete="new-password"
              hint="At least 8 characters"
            />

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
              autoComplete="new-password"
            />

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-neutral-600">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-primary-700 hover:text-primary-900 font-medium">
                Sign in
              </Link>
            </p>
          </div>

          <div className="mt-4 text-xs text-center text-neutral-500">
            By creating an account, you agree to our{" "}
            <Link href="/terms" className="text-primary-700 hover:underline">Terms of Service</Link>
            {" and "}
            <Link href="/privacy" className="text-primary-700 hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}