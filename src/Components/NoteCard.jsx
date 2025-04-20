import { useState } from "react";

const NoteCard = ({ note }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleContent = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-green-50 border border-gray-200 max-w-xs h-80 my-auto mx-4 p-4 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300">
      
      {/* Titel */}
      <div className="bg-green-200 px-4 py-3 border-b border-gray-300">
        <h2 className="text-lg font-bold text-gray-800 truncate">{note.title}</h2>
      </div>

      {/* Kategorie */}
      <div className="px-4 py-2 border-b border-gray-200">
        <span className="inline-block text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded">
          {note.category}
        </span>
      </div>

      {/* Content mit Scroll-Option */}
      <div
        className={`px-4 py-4 text-gray-700 text-sm whitespace-pre-line mt-2 rounded-md ${
          isExpanded ? "overflow-y-auto h-32" : "overflow-hidden h-24"
        } transition-all duration-300`}
        onClick={toggleContent}
      >
        {note.content}
      </div>

      {/* Show More/Less */}
      {note.content.length > 100 && (
        <div
          className="text-sm text-blue-500 cursor-pointer mt-2 hover:underline text-right"
          onClick={toggleContent}
        >
          {isExpanded ? "Show Less" : "Show More"}
        </div>
      )}
    </div>
  );
};

export default NoteCard;

