import { useContext } from "react";
import NotesContext from "../COntext/NotesContextProvider";
import NoteForm from "../Components/NoteForm";
import NoteCard from "../Components/NoteCard"; // Import der NoteCard-Komponente

const Homepage = () => {
    const { notes, setNotes } = useContext(NotesContext);

    const handleAddNote = (newNote) => {
        setNotes((prevNotes) => [...prevNotes, newNote]);
    };

    return (
        <>
            <NoteForm onAddNote={handleAddNote} />
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {notes.map((note, index) => (
                    <NoteCard key={index} note={note} /> 
                ))}
            </div>
        </>
    );
};

export default Homepage;
