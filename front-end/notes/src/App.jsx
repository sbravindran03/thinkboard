import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import NoteModal from './components/NoteModal';
import './styles.css';

const API_URL = 'http://localhost:5000/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);

  // Fetch notes from backend
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setNotes(data.data);
        }
      })
      .catch(console.error);
  }, []);

  // Add note handler
  const handleAdd = async (note) => {
    console.log('Adding note:', note);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(note),
      });
      const data = await res.json();
      console.log('API response:', data);
      if (data.success) {
        // Use data.data which should be the new note with _id from backend
        setNotes(prevNotes => [...prevNotes, data.data]);
      }
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  // Delete handler
  const onDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setNotes(notes.filter(note => (note._id || note.id) !== id));
  };

  // Edit handler
  const onEdit = note => {
    setCurrentNote(note);
    setModalOpen(true);
  };

  // Update note handler
  const handleUpdate = async (updatedNote) => {
    const id = updatedNote._id || updatedNote.id;
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedNote),
    });
    setNotes(notes.map(note =>
      (note._id || note.id) === id ? updatedNote : note
    ));
    setModalOpen(false);
    setCurrentNote(null);
  };

  // Save handler (called from modal form)
  const onSave = (note) => {
    if (note._id || note.id) {
      handleUpdate(note);
    } else {
      handleAdd(note);
    }
    setModalOpen(false);
  };

  // Open modal for new note
  const onAdd = () => {
    setCurrentNote({ title: '', content: '' });
    setModalOpen(true);
  };

  return (
    <div className="app-container">
      <Sidebar onAdd={onAdd} />
      <div className="main-panel">
        <h2>Notes</h2>
        <NoteList notes={notes} onEdit={onEdit} onDelete={onDelete} />
      </div>
      {modalOpen && (
        <NoteModal
          note={currentNote}
          onCancel={() => setModalOpen(false)}
          onSave={onSave}
        />
      )}
    </div>
  );
}

export default App;
