import React from "react";
import { MdDelete } from "react-icons/md";

function NoteCard({ note, id, deleteNote }) {
  return (
    <div className="border h-[230px] w-[230px] rounded-2xl p-3 overflow-auto bg-white">
      <div>
        <div
          onClick={() => deleteNote(id)}
          className="flex text-2xl justify-end "
        >
          <MdDelete />
        </div>
        <h1 className="font-bold text-xl underline mb-2">{note.heading}</h1>
        <p>{note.noteText}</p>
      </div>
    </div>
  );
}

export default NoteCard;
