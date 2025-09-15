import React, { useState, useEffect } from 'react';

function NoteForm({ onAdd, editNote, onUpdate, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setContent(editNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editNote]);

  const handleSubmit = e => {
    e.preventDefault();
    if (editNote) {
      onUpdate({ ...editNote, title, content });
    } else {
      onAdd({ title, content });
    }
    setTitle('');
    setContent('');
    if (onCancel) onCancel(); // Close form/modal if needed
  };

  return (
    <form
      className="modal"
      onSubmit={handleSubmit}
      style={{
        background: '#fff',
        padding: '38px 34px 28px 34px',
        borderRadius: '18px',
        boxShadow: '0 16px 32px rgba(0,0,0,0.12)',
        minWidth: '320px',
        maxWidth: '94vw',
        margin: '0 auto'
      }}
    >
      <h3 style={{ margin: 0, marginBottom: 18, fontSize: "1.2rem", fontWeight: 600 }}>
        {editNote ? "Edit Note" : "Add Note"}
      </h3>
      <label style={{ display: "block", marginBottom: 7, color: "#8a8a8a", fontWeight: 500 }}>
        Title
      </label>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
        style={{
          width: '100%',
          border: '1px solid #e5e5e5',
          borderRadius: '9px',
          padding: '7px 11px',
          marginBottom: 16,
          fontSize: '1rem',
        }}
      />
      <label style={{ display: "block", marginBottom: 7, color: "#8a8a8a", fontWeight: 500 }}>
        Content
      </label>
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        required
        style={{
          width: '100%',
          border: '1px solid #e5e5e5',
          borderRadius: '9px',
          padding: '7px 11px',
          marginBottom: 16,
          fontSize: '1rem',
          minHeight: 70,
        }}
      />
      <div className="modal-actions" style={{ display: 'flex', justifyContent: 'flex-end', gap: '18px' }}>
        {onCancel && (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="save-btn"
          style={{
            background: '#297ef6',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '8px 18px',
            cursor: 'pointer',
            fontSize: 15,
            fontWeight: 600,
          }}
        >
          {editNote ? 'Save' : 'Add'}
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
