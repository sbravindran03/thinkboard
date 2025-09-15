// import React from 'react';
// import NoteItem from './NoteItem';

// function NoteList({ notes, onEdit, onDelete }) {
//   return (
//     <div className="note-list">
//       {notes.map(note => (
//         <NoteItem
//           key={note.id || note._id}
//           note={note}
//           onEdit={onEdit}
//           onDelete={onDelete}
//         />
//       ))}
//     </div>
//   );
// }

// export default NoteList;
import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, onEdit, onDelete }) {
  return (
    <div className="note-list">
      {notes.map(note => (
        <NoteItem
          key={note._id || note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default NoteList;
