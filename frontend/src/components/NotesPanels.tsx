import type Note from "../types/note";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useState } from "react";
import CreateNote from "./CreateNote";

type Props = {
  notes: Note[];
  selectedNote: Note;
  categoryName: string;
};

export default function NotesPanels({
  notes,
  selectedNote,
  categoryName,
}: Props) {
  const [showForm, setShowForm] = useState(false);

  const handleClick = () => {
    setShowForm(!showForm);
  };

  return (
    <div className="flex gap-4 h-[70vh] w-8/10">
      {/* Left Pane */}
      <aside className="w-1/3 shadow-md shadow-gray-700 border border-cyan-400 bg-gray-900 rounded-2xl p-4 overflow-y-auto">
        <button onClick={handleClick}>Create note</button>
        {notes.map((note) => (
          <Link to={`/${categoryName}/${note.slug}`} key={note.id}>
            <div className="rounded-lg px-5 py-2 hover:bg-purple-800/50">
              <span className="text-cyan-500 font-extrabold mr-3">•</span>
              <span>
                <button onClick={() => setShowForm(false)}>{note.title}</button>
              </span>
            </div>
          </Link>
        ))}
      </aside>

      {/* Right Pane */}
      <main className="flex-1 border border-cyan-400 rounded-lg p-4 overflow-y-auto">
        {!showForm &&
          (selectedNote ? (
            <>
              <h2 className="text-xl mb-4 font-bold">{selectedNote.title}</h2>
              <ReactMarkdown>{selectedNote.content}</ReactMarkdown>
            </>
          ) : (
            <p>Select a note</p>
          ))}

        {showForm && <CreateNote method={handleClick} />}
      </main>
    </div>
  );
}
