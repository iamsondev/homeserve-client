"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { useDemoLogin, useGoogleLogin, useLogin } from "@/hooks/use-auth";
import { GoogleSignInButton } from "@/components/auth/google-signin-button";

function getSafeRedirect(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return "/";
  }
  try {
    const url = new URL(raw, "http://localhost");
    return url.origin === "http://localhost"
      ? `${url.pathname}${url.search}${url.hash}`
      : "/";
  } catch {
    return "/";
  }
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = getSafeRedirect(searchParams.get("redirect"));

  const [showPassword, setShowPassword] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loginMutation = useLogin();
  const googleMutation = useGoogleLogin();
  const demoMutation = useDemoLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (values: LoginFormValues) => {
    setSuccessMsg(null);
    loginMutation.mutate(values, {
      onSuccess: () => {
        setSuccessMsg("Login successful. Redirecting...");
        router.push(redirectTo);
      },
    });
  };

  const handleGoogleCredential = (idToken: string) => {
    setSuccessMsg(null);
    googleMutation.mutate(idToken, {
      onSuccess: () => {
        setSuccessMsg("Google login successful. Redirecting...");
        router.push(redirectTo);
      },
    });
  };

  const handleDemoLogin = (role: "CUSTOMER" | "SERVICE_PROVIDER" | "ADMIN") => {
    setSuccessMsg(null);
    const dashboardByRole: Record<
      "CUSTOMER" | "SERVICE_PROVIDER" | "ADMIN",
      string
    > = {
      CUSTOMER: "/dashboard/customer",
      SERVICE_PROVIDER: "/dashboard/provider",
      ADMIN: "/dashboard/admin",
    };

    demoMutation.mutate(role, {
      onSuccess: () => {
        setSuccessMsg("Demo login successful. Redirecting...");
        router.push(redirectTo !== "/" ? redirectTo : dashboardByRole[role]);
      },
    });
  };

  const activeError =
    loginMutation.error || googleMutation.error || demoMutation.error;
  const isPending =
    loginMutation.isPending ||
    googleMutation.isPending ||
    demoMutation.isPending;

  return (
    <main className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-card-foreground">
            Sign in to HomeServe
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter your credentials to access your account.
          </p>
        </div>

        {activeError && (
          <div className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {activeError instanceof Error
              ? activeError.message
              : "Login failed. Please try again."}
          </div>
        )}

        {successMsg && (
          <div className="mt-4 rounded-md border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-700">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email")}
              className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground">
              Password
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                {...register("password")}
                className="h-10 w-full rounded-md border bg-background pl-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign In
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">OR</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <GoogleSignInButton onCredential={handleGoogleCredential} text="signin_with" />

        <div className="mt-6 rounded-md border bg-secondary/30 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Explore Demo
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Sign in with a configured demo account to preview role dashboards.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={isPending}
              onClick={() => handleDemoLogin("CUSTOMER")}
              className="inline-flex h-8 items-center justify-center rounded-md border bg-background px-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
            >
              Customer
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => handleDemoLogin("SERVICE_PROVIDER")}
              className="inline-flex h-8 items-center justify-center rounded-md border bg-background px-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
            >
              Provider
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => handleDemoLogin("ADMIN")}
              className="inline-flex h-8 items-center justify-center rounded-md border bg-background px-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-50"
            >
              Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href={
              redirectTo !== "/"
                ? `/register?redirect=${encodeURIComponent(redirectTo)}`
                : "/register"
            }
            className="font-medium text-primary hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm text-muted-foreground">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
