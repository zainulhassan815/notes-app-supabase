import { AuthButton } from "@/components/auth-button";
import Link from "next/link";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center">
      <div className="flex-1 w-full flex flex-col items-center">
        <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
          <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
            <Link href="/" className="font-semibold">
              Notes App
            </Link>
            <Suspense>
              <AuthButton />
            </Suspense>
          </div>
        </nav>

        <div className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
          <h1 className="text-4xl font-bold">Welcome to Notes App</h1>
          <p className="text-muted-foreground text-center max-w-md">
            A simple notes application built with Next.js and Supabase.
            Sign in to view your notes.
          </p>
        </div>
      </div>
    </main>
  );
}
