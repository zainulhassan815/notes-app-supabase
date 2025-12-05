"use client";

import { useActionState } from "react";
import { createNote } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useRef } from "react";

export function AddNoteForm() {
  const [state, formAction, isPending] = useActionState(createNote, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex gap-2">
      <Input
        name="title"
        placeholder="Enter note title..."
        required
        disabled={isPending}
        className="flex-1"
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? "Adding..." : "Add Note"}
      </Button>
    </form>
  );
}
