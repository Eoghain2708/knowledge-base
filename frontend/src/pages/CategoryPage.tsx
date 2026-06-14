import { useParams } from "react-router-dom";
import { getNotesFromCategory } from "../api/notes";
import type Note from "../types/note";
import { useEffect, useState } from "react";
import NotesPanels from "../components/NotesPanels";

export default function CategoryPage() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [loading, setLoading] = useState(true);
  const { categoryName, noteSlug } = useParams();

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await getNotesFromCategory(categoryName);
        setNotes(data);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    }

    loadNotes();
  }, [categoryName]);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!notes || notes.length < 1) {
    return <h1>No notes found</h1>;
  }

  const selectedNote =
    notes.find((n) => n.slug === noteSlug) ?? notes[0] ?? null;

  return (
    <>
      <h1 className="text-center mb-10 capitalize">
        {categoryName.replace("-", " ")}
      </h1>

      <NotesPanels
        notes={notes}
        categoryName={categoryName}
        selectedNote={selectedNote}
      />
    </>
  );
}
