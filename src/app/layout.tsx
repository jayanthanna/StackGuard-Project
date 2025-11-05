import "./globals.css";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Stackguard",
  description:
    "Secure your codebases with advanced secret scanning best practices",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-100 antialiased">
        <div className="mx-auto max-w-6xl p-6">
          <header className="mb-8 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600">
              <Image
                src="/logo.png"
                alt="Stackguard Logo"
                width={38}
                height={38}
                priority
              />
            </div>
            <span className="font-semibold text-lg">Stackguard</span>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
