"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

import { setConfiguredCookie, clearAuthCookies } from "@/lib/cookies";
import { Input } from "@/components/ui/input";

const schema = z.object({
  key: z
    .string()
    .min(100, "Key must be at least 100 characters")
    .max(1000, "Max 1000 characters"),
});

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
      <Label htmlFor={htmlFor} className="mb-1 block text-lg text-neutral-600">
        {label}
      </Label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

export default function ConfigPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  async function onSubmit() {
    await setConfiguredCookie(true);
    window.location.href = "/dashboard";
  }

  async function logout() {
    await clearAuthCookies();
    window.location.href = "/auth";
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div
        className="hidden rounded-2xl bg-neutral-200 md:block"
        style={{ minHeight: 420 }}
      />
      <div className="mx-auto w-full max-w-md">
        <h1 className="mb-1 text-xl font-semibold text-center">
          Verify your public key
        </h1>
        <p className="mb-6 text-sm text-neutral-500 text-center">
          To get started, provide your public key for verification
        </p>

        <Card>
          <CardContent className="p-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
              <Field
                label="Enter your public key"
                error={errors.key?.message}
                htmlFor="key"
              >
                <Input
                  id="key"
                  placeholder="Paste a 100–1000 character key…"
                  {...register("key")}
                />
              </Field>

              <div className="flex items-center gap-3">
                <Button
                  disabled={isSubmitting}
                  className="w-full bg-sky-700"
                  type="submit"
                >
                  Verify
                </Button>
                <Button type="button" variant="outline" onClick={logout}>
                  Sign out
                </Button>
              </div>

              <p className="mt-3 text-[10px] text-neutral-500">
                Don’t have a public key? Contact your administrator.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
