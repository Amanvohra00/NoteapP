import React from 'react'
import NoteItem from './NoteItem.jsx'

export default function NotesList({ notes, onEdit, onDelete, onTogglePin }) {
    return (
        <div className="notes-grid">
            {notes.map((note) => (
                <NoteItem key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} onTogglePin={onTogglePin} />
            ))}
        </div>
    )
}
    