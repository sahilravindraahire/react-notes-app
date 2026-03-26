import React from "react";
import NoteCard from "./NoteCard";

function NoteList({ notes, deleteNote }) {
  return (
    <div className="bg-slate-950 w-full h-full flex flex-col items-center py-5 ">
      <h1 className="text-white text-4xl mt-7 mb-12">Recent Notes</h1>
      <div className="flex flex-wrap justify-center gap-3.5 h-screen overflow-auto">
        {notes.map((note, id) => (
          <NoteCard key={id} note={note} id={id} deleteNote={deleteNote} />
        ))}
      </div>
    </div>
  );
}

export default NoteList;
