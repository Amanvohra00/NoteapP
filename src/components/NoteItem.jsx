import React, { useState } from "react"

function formatDate(ts) {
    return new Date(ts).toLocaleString()
}

export default function NoteItem({ note, onEdit, onDelete, onTogglePin }) {
    const [isEditing, setIsEditing] = useState(false)
    const [val, setVal] = useState(note.text || "")

    const save = () => {
        const t = val.trim()
        if (t && t !== note.text) onEdit(note.id, t)
        setIsEditing(false)
    }

    return (
        <div className={`note ${note.pinned ? "pinned" : ""}`}>
            <div className="note-buttons">
                <button onClick={() => onTogglePin(note.id)}>
                    {note.pinned ? "Unpin" : "Pin"}
                </button>
                <button onClick={() => setIsEditing((v) => !v)}>
                    {isEditing ? "Cancel" : "Edit"}
                </button>
                <button onClick={() => onDelete(note.id)}>Delete</button>
            </div>

            {isEditing ? (
                <>
                    <textarea
                        className="edit"
                        rows={5}
                        value={val}
                        onChange={(e) => setVal(e.target.value)}
                    />
                    <div className="note-edit-actions">
                        <button onClick={save}>Save</button>
                        <button onClick={() => { setIsEditing(false); setVal(note.text); }}>
                            Cancel
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <p className="note-text">{note.text}</p>
                    <div className="note-updated">Updated {formatDate(note.updatedAt)}</div>
                </>
            )}
        </div>
    )
}
