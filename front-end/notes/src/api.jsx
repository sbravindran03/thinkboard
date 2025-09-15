import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import NoteModal from './components/NoteModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles.css';

const API_URL = 'http://localhost:5000/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        if (data.success) setNotes(data.data);
      })
      .catch(console.error);
  }, []);

  const onAdd = () => {
    setCurrentNote({ title: '', content: '' });
    setModalOpen(true);
  };

  const onEdit = note => {
    setCurrentNote(note);
    setModalOpen(true);
  };

  const onDelete = async id => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setNotes(notes.filter(note => (note._id || note.id) !== id));
      toast.success('Note deleted successfully!');
    } catch {
      toast.error('Failed to delete note');
    }
  };

  const handleAdd = async (note) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(note),
      });
      const data = await res.json();
      if (data.success) {
        setNotes(prevNotes => [...prevNotes, data.data]);
        toast.success('Note added successfully!');
      } else {
        toast.error('Failed to add note.');
      }
    } catch (error) {
      toast.error('Failed to add note.');
      console.error(error);
    }
  };

  const handleUpdate = async (updatedNote) => {
    const id = updatedNote._id || updatedNote.id;
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedNote),
      });
      setNotes(notes.map(note => 
        (note._id || note.id) === id ? updatedNote : note
      ));
      toast.success('Note updated successfully!');
    } catch {
      toast.error('Failed to update note');
    }
  };

  const onSave = note => {
    if (note._id || note.id) {
      handleUpdate(note);
    } else {
      handleAdd(note);
    }
    setModalOpen(false);
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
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
    </>
  );
}

export default App;
