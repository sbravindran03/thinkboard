// import React from 'react';

// function NoteItem({ note, onEdit, onDelete }) {
//   return (
//     <div className="note-item">
//       <div>
//         <div className="note-title">{note.title}</div>
//         <div className="note-content">{note.content}</div>
//       </div>
//       <div className="note-actions">
//         <button className="edit-btn" onClick={() => onEdit(note)}>
//           <span aria-label="edit" role="img">✏️</span>
//         </button>
//         <button className="delete-btn" onClick={() => onDelete(note.id || note._id)}>
//           <span aria-label="delete" role="img">🗑️</span>
//         </button>
//       </div>
//     </div>
//   );
// }
// export default NoteItem;
import React from 'react';

function NoteItem({ note, onEdit, onDelete }) {
  return (
    <div className="note-item">
      <div>
        <div className="note-title">{note.title}</div>
        <div className="note-content">{note.content}</div>
      </div>
      <div className="note-actions">
        <button className="edit-btn" onClick={() => onEdit(note)} title="Edit note">
          ✏️
        </button>
        <button className="delete-btn" onClick={() => onDelete(note._id || note.id)} title="Delete note">
          🗑️
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
