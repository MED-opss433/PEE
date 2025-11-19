import React from 'react';

export default function ListItem({ label, note }) {
  return (
    <li>
      <strong>{label}</strong>
      {note && <div><small className="muted">{note}</small></div>}
    </li>
  );
}
