import React, { useState } from "react";

function NoteForm({ addNotes }) {
  const [heading, setHeading] = useState("");

  const [noteText, setNoteText] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    addNotes(heading, noteText);
    setHeading("");
    setNoteText("");
  };

  return (
    <div className="flex flex-col w-full justify-center bg-slate-500  items-center">
      <h1 className="text-4xl text-white font-bold m-5">Notes</h1>
      <form
        onSubmit={submitHandler}
        className="flex flex-col justify-center items-center gap-5"
      >
        <input
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          type="text"
          placeholder="enter heading"
          className="border outline-none bg-white px-4 py-2 text-2xl "
        />
        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          className="border outline-none bg-white px-5 py-2 h-50 w-77"
          placeholder="write here..."
        ></textarea>
        <button className="border px-5 py-1.5 bg-black text-white active:bg-gray-900 border-none mb-5 rounded-2xl">
          Add
        </button>
      </form>
    </div>
  );
}

export default NoteForm;
