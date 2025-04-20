import { useState, createContext, useEffect } from "react";

export const  NotesContext = createContext();

export const NotesProvider = ({children}) => {
    const [notes, setNotes]= useState (()=> {
        const saved = localStorage.getItem('notes');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(()=> {
        localStorage.setItem('notes', JSON.stringify(notes));
    },[notes]);

    return (
        <>
        <NotesContext.Provider value={{notes,setNotes}}>

            {children}
            
        </NotesContext.Provider>
        </>
    );
};

export default NotesContext;