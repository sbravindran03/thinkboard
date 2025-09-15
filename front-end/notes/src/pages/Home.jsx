import React, { useState, useEffect } from 'react';
import NoteList from '../components/NoteList';
import NoteForm from '../components/NoteForm';
import { getNotes, addNote, updateNote, deleteNote } from '../api';

function Home() {
  const [notes, setNotes] = useState([]);
  const [editNote, setEditNote] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    const data = await getNotes();
    setNotes(data);
  }

  async function handleAdd(note) {
    await addNote(note);
    fetchNotes();
  }

  async function handleUpdate(id, updatedNote) {
    await updateNote(id, updatedNote);
    setEditNote(null);
    fetchNotes();
  }

  async function handleDelete(id) {
    await deleteNote(id);
    fetchNotes();
  }

  return (
    <div style={{ padding: '1rem' }}>
      <NoteForm onAdd={handleAdd} editNote={editNote} onUpdate={handleUpdate} />
      <NoteList notes={notes} onEdit={setEditNote} onDelete={handleDelete} />
    </div>
  );
}

export default Home;
