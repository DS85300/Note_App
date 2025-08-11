import { useContext, useState } from 'react';
import NotesContext from '../COntext/NotesContextProvider';

const EditingPage = () => {
  const { notes, setNotes, deleteNote } = useContext(NotesContext);
  const [editNoteId, setEditNoteId] = useState(null);
  const [editedNote, setEditedNote] = useState({ title: '', category: '', content: '' });

  const handleEditClick = (note) => {
    setEditNoteId(note.id);
    setEditedNote({ title: note.title, category: note.category, content: note.content });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedNote((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === editNoteId ? { ...note, ...editedNote } : note
      )
    );
    setEditNoteId(null);
  };

  return (
    <div className="note-grid p-6 space-y-6">
      {notes.map((note) => (
        <div key={note.id} className="note-card border p-4 rounded shadow bg-green-50">
          {editNoteId === note.id ? (
            <>
              <input
                type="text"
                name="title"
                value={editedNote.title}
                onChange={handleChange}
                className="w-full mb-2 px-2 py-1 border rounded"
              />
              <input
                type="text"
                name="category"
                value={editedNote.category}
                onChange={handleChange}
                className="w-full mb-2 px-2 py-1 border rounded"
              />
              <textarea
                name="content"
                value={editedNote.content}
                onChange={handleChange}
                className="w-full mb-2 px-2 py-1 border rounded"
                rows="4"
              />
              <button
                onClick={handleSave}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </>
          ) : (
            <>
              <h3 className="bg-green-50 font-bold text-lg">{note.title}</h3>
              <p className="bg-green-200 text-sm text-blue-600">{note.category}</p>
              <p className="bg-blue-200 border text-gray-700 whitespace-pre-wrap">{note.content}</p>
              <button
                onClick={() => handleEditClick(note)}
                className="mt-2 bg-yellow-500 text-white px-4 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => {
                  if (confirm("Willst du diese Notiz wirklich löschen?")) {
                    deleteNote(note.id);
                  }
                }}
                className="mt-2 bg-[#c40808] text-white px-4 py-1 rounded ml-2"
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default EditingPage;
