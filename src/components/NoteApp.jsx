import React, { useState } from "react";
import NoteForm from "./NoteForm";
import NoteList from "./NoteList";

function NoteApp() {
  const [notes, setNotes] = useState([]);

  const addNotes = (heading, noteText) => {
    setNotes([...notes, { heading, noteText }]);
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter((_, index) => index !== id);
    setNotes(updatedNotes);
  };

  return (
    <div className="flex flex-col h-screen lg:flex lg:flex-row">
      <NoteForm addNotes={addNotes} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
}

export default NoteApp;
