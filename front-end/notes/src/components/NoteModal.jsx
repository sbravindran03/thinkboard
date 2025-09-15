// import React, { useState, useEffect } from 'react';

// function NoteModal({ note, onCancel, onSave }) {
//   const [title, setTitle] = useState(note.title || '');
//   const [content, setContent] = useState(note.content || '');

//   useEffect(() => {
//     setTitle(note.title || '');
//     setContent(note.content || '');
//   }, [note]);

//   const handleSubmit = e => {
//     e.preventDefault();
//     onSave({ ...note, title, content });
//   };

//   return (
//     <div className="modal-backdrop">
//       <div className="modal">
//         <h3>Edit Note</h3>
//         <form onSubmit={handleSubmit}>
//           <label>Title</label>
//           <input
//             type="text"
//             value={title}
//             onChange={e => setTitle(e.target.value)}
//             required
//           />
//           <label>Content</label>
//           <textarea
//             value={content}
//             onChange={e => setContent(e.target.value)}
//             required
//           />
//           <div className="modal-actions">
//             <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
//             <button type="submit" className="save-btn">Save</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }
// export default NoteModal;
import React, { useState, useEffect } from 'react';

function NoteModal({ note, onCancel, onSave }) {
  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');

  useEffect(() => {
    setTitle(note.title || '');
    setContent(note.content || '');
  }, [note]);

  const handleSubmit = e => {
    e.preventDefault();
    onSave({ ...note, title, content });
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{note._id || note.id ? 'Edit Note' : 'Add Note'}</h3>
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          <label>Content</label>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            required
          />
          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
            <button type="submit" className="save-btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NoteModal;
