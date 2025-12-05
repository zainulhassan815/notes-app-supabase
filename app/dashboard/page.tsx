import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Note } from "@/types/database";
import { AddNoteForm } from "@/components/add-note-form";
import { NoteItem } from "@/components/note-item";
import { Suspense } from "react";

async function DashboardContent() {
  const supabase = await createClient();

  const { data: userData, error: authError } = await supabase.auth.getUser();

  if (authError || !userData?.user) {
    redirect("/auth/login");
  }

  const { data: notes, error: notesError } = await supabase
    .from("notes")
    .select("id, user_id, title, created_at")
    .eq("user_id", userData.user.id)
    .order("created_at", { ascending: false })
    .returns<Note[]>();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome, {userData.user.email}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Add Note</h2>
        <AddNoteForm />
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Your Notes</h2>
        {notesError ? (
          <p className="text-red-500">
            Error loading notes: {notesError.message}
          </p>
        ) : notes && notes.length > 0 ? (
          <ul className="space-y-2">
            {notes.map((note) => (
              <NoteItem key={note.id} note={note} />
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">
            No notes yet. Add your first note above.
          </p>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
