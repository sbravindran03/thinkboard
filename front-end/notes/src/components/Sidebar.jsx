import React from 'react';

function Sidebar({ onAdd }) {
  return (
    <aside className="sidebar">
      <h3>NOTES</h3>
      <button className="add-btn" onClick={onAdd}>+ New Note</button>
      <div className="sidebar-notes">
        <button className="sidebar-note">
          <span role="img" aria-label="notes">🗂️</span> Notes
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
