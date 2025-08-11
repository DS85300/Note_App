import { useContext, useState } from 'react';
import NotesContext from '../COntext/NotesContextProvider';

const NoteCard = ({ note }) => {
  const { deleteNote } = useContext(NotesContext);
  const [showFull, setShowFull] = useState(false);

  return (
    <div
      className={`bg-yellow-100 p-4 rounded shadow flex flex-col justify-between transition-all duration-300 ${
        showFull ? 'h-auto' : 'h-64'
      }`}
    >
      <div>
        <h3 className="text-lg font-bold">{note.title}</h3>
        <p className="text-sm text-gray-600">{note.category}</p>
        <div className="mt-2">
          <p
            className={`text-gray-800 whitespace-pre-wrap text-sm overflow-hidden ${
              showFull ? '' : 'max-h-24'
            }`}
          >
            {note.content}
          </p>
          {note.content.length > 120 && (
            <button
              onClick={() => setShowFull(!showFull)}
              className="text-blue-700 underline text-sm mt-1"
            >
              {showFull ? 'show less' : 'show more'}
            </button>
          )}
        </div>
      </div>
      <button
        onClick={() => {
          if (confirm('Are you sure')) {
            deleteNote(note.id);
          }
        }}
        className="mt-3 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 self-start"
      >
       Delete
      </button>
    </div>
  );
};

export default NoteCard;
