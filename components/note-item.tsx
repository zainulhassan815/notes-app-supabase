"use client";

import { useActionState, useState } from "react";
import { updateNote, deleteNote } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Note } from "@/types/database";
import { Pencil, Trash2, Check, X } from "lucide-react";

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function NoteItem({ note }: { note: Note }) {
  const [isEditing, setIsEditing] = useState(false);
  const [, updateAction, isUpdating] = useActionState(updateNote, null);
  const [, deleteAction, isDeleting] = useActionState(deleteNote, null);

  if (isEditing) {
    return (
      <li className="p-3 border rounded-md bg-card">
        <form
          action={async (formData) => {
            await updateAction(formData);
            setIsEditing(false);
          }}
          className="flex gap-2 items-center"
        >
          <input type="hidden" name="id" value={note.id} />
          <Input
            name="title"
            defaultValue={note.title}
            required
            disabled={isUpdating}
            className="flex-1"
            autoFocus
          />
          <Button
            type="submit"
            size="icon"
            variant="ghost"
            disabled={isUpdating}
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={() => setIsEditing(false)}
            disabled={isUpdating}
          >
            <X className="h-4 w-4" />
          </Button>
        </form>
      </li>
    );
  }

  return (
    <li className="p-3 border rounded-md bg-card flex items-center justify-between gap-2">
      <div className="flex-1 min-w-0">
        <p className="truncate">{note.title}</p>
        <p className="text-xs text-muted-foreground">
          {formatDate(note.created_at)}
        </p>
      </div>
      <div className="flex gap-1 shrink-0">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setIsEditing(true)}
          disabled={isDeleting}
        >
          <Pencil className="h-4 w-4" />
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              disabled={isDeleting}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete note?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete &quot;{note.title}&quot;. This
                action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <form action={deleteAction}>
                <input type="hidden" name="id" value={note.id} />
                <AlertDialogAction
                  type="submit"
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </form>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </li>
  );
}
