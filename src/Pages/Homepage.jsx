import { useContext, useState } from "react";
import NotesContext from "../COntext/NotesContextProvider";
import NoteForm from "../Components/NoteForm";
import NoteCard from "../Components/NoteCard";

const Homepage = () => {
  const { notes, setNotes } = useContext(NotesContext);
  const [showForm, setShowForm] = useState(false);

  const handleAddNote = (newNote) => {
    setNotes((prevNotes) => [...prevNotes, newNote]);
  };

  return (
    <>
      <div className="toggle-form">
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mb-4"
        >
          {showForm ? "Show Notes" : "New Note"}
        </button>
      </div>
      {showForm && <NoteForm onAddNote={handleAddNote} />}
      <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {notes.map((note, index) => (
          <NoteCard key={index} note={note} />
        ))}
      </div>
    </>
  );
};

export default Homepage;
