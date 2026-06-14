import type Note from "../types/note"

const NOTES_URL = "http://localhost:3000/api/categories"

export async function getNotesFromCategory(categoryName: string): Promise<Note[]> {
  const res = await fetch(`${NOTES_URL}/${categoryName}`, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!res.ok) {
    throw new Error("Error fetching notes from backend");
  }

  return res.json();
}

export async function getNoteFromCategory(categoryName: string, slug: string): Promise<Note> {
  const res = await fetch(`${NOTES_URL}/${categoryName}/${slug}`, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!res.ok) {
    throw new Error("Error fetching note from backend");
  }

  return res.json();
}