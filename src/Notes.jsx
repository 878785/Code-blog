import React, { useState, useEffect } from "react";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("notes"));
      if (data) setNotes(data);
    } catch {
      localStorage.removeItem("notes");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAdd = () => {
    if (!title || !content) return;

    if (editId) {
      const updated = notes.map((n) =>
        n.id === editId ? { ...n, title, content } : n
      );
      setNotes(updated);
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        title,
        content,
      };
      setNotes([newNote, ...notes]);
    }

    setTitle("");
    setContent("");
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note.id);
  };

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white p-6">

      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
        ⚡ Smart Notes
      </h1>

      {/* Input Box */}
      <div className="max-w-2xl mx-auto mb-8 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(0,255,255,0.2)] hover:scale-105 transition duration-500">

        <input
          type="text"
          placeholder="Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 mb-3 rounded-xl bg-black/40 border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />

        <textarea
          placeholder="Write your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 rounded-xl bg-black/40 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />

        <button
          onClick={handleAdd}
          className="mt-4 w-full py-3 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 hover:shadow-[0_0_20px_cyan] transition duration-300"
        >
          {editId ? "Update Note ✏️" : "Add Note 🚀"}
        </button>
      </div>

      {/* Search */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="🔍 Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md p-3 rounded-xl bg-black/40 border border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Notes Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {filtered.map((note) => (
          <div
            key={note.id}
            className="relative p-5 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(255,0,255,0.3)] transition duration-500"
          >

            {/* Glow Border */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-10 blur-xl"></div>

            <h2 className="text-xl font-bold text-cyan-400 mb-2">
              {note.title}
            </h2>

            <p className="text-gray-300 text-sm mb-4">
              {note.content.slice(0, 120)}...
            </p>

            {/* Buttons */}
            <div className="flex justify-between text-lg">
              <button
                onClick={() => handleEdit(note)}
                className="hover:scale-125 transition text-yellow-400"
              >
                ✏️
              </button>

              <button
                onClick={() => handleDelete(note.id)}
                className="hover:scale-125 transition text-red-400"
              >
                🗑️
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Notes;