"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { setAuthCookie } from "@/lib/cookies";

const signInSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Min 6 characters"),
});

const signUpSchema = z
  .object({
    firstName: z.string().min(1, "Required"),
    lastName: z.string().min(1, "Required"),
    email: z.string().email("Valid email required"),
    password: z.string().min(8, "Min 8 characters"),
    confirm: z.string().min(8),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

export default function AuthPage() {
  const [tab, setTab] = useState<"signup" | "signin">("signup");

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div
        className="hidden rounded-2xl bg-neutral-200 md:block"
        style={{ minHeight: 420 }}
      />
      <div className="mx-auto w-full max-w-md">
        <h1 className="mb-1 text-xl font-semibold text-center">
          {tab === "signup"
            ? "Welcome to Stackguard"
            : "Welcome back to Stackguard"}
        </h1>
        <p className="mb-6 text-sm text-neutral-500">
          Secure your codebase with advanced secret scanning security best
          practices
        </p>

        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as "signup" | "signin")}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signup">Sign up</TabsTrigger>
            <TabsTrigger value="signin">Sign in</TabsTrigger>
          </TabsList>

          <TabsContent value="signup" className="mt-4">
            <SignUpForm />
          </TabsContent>

          <TabsContent value="signin" className="mt-4">
            <SignInForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-3">
      <Label htmlFor={htmlFor} className="mb-1 block text-sm text-neutral-600">
        {label}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function SmallNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 text-center text-[10px] text-neutral-500">{children}</p>
  );
}

function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
  });

  async function onSubmit() {
    await setAuthCookie(crypto.randomUUID());
    window.location.href = "/config";
  }

  return (
    <Card>
      <CardContent className="p-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <Input
                id="firstName"
                placeholder="Enter first name"
                {...register("firstName")}
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Input
                id="lastName"
                placeholder="Enter last name"
                {...register("lastName")}
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <Input
              id="email"
              type="email"
              placeholder="Enter email ID"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <Input
              id="confirm"
              type="password"
              placeholder="Confirm password"
              {...register("confirm")}
            />
            {errors.confirm && (
              <p className="text-red-500 text-xs">{errors.confirm.message}</p>
            )}
          </div>

          <Button
            disabled={isSubmitting}
            type="submit"
            className="w-full bg-sky-700"
          >
            Create account
          </Button>

          <SmallNote>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </SmallNote>
        </form>
      </CardContent>
    </Card>
  );
}


function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
  });

  async function onSubmit() {
    await setAuthCookie(crypto.randomUUID());
    window.location.href = "/config";
  }

  return (
    <Card>
      <CardContent className="p-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex flex-col gap-1">
            <Input
              id="signin-email"
              type="email"
              placeholder="Enter email ID"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <Input
              id="signin-password"
              type="password"
              placeholder="Enter password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password.message}</p>
            )}
          </div>

          <Button
            disabled={isSubmitting}
            type="submit"
            className="w-full bg-sky-600"
          >
            Sign in
          </Button>

          <SmallNote>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </SmallNote>
        </form>
      </CardContent>
    </Card>
  );
}
