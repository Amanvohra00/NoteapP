import React, { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import AddNote from './components/AddNote.jsx'
import NotesList from './components/NotesList.jsx'
import './App.css'  // Importing the styling

const safeId = () => String(Date.now() + Math.random())

export default function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('notes')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    if (theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [theme])

  const addNote = (text) => {
    const now = Date.now()
    const newNote = { id: safeId(), text, pinned: false, createdAt: now, updatedAt: now }
    setNotes((prev) => [newNote, ...prev])
  }

  const editNote = (id, text) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, text, updatedAt: Date.now() } : n)))
  }

  const togglePin = (id) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n)))
  }

  const deleteNote = (id) => setNotes((prev) => prev.filter((n) => n.id !== id))

  const filtered = useMemo(() => {
    const lower = query.trim().toLowerCase()
    return lower ? notes.filter((n) => n.text.toLowerCase().includes(lower)) : notes
  }, [notes, query])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      return b.updatedAt - a.updatedAt
    })
  }, [filtered])

  return (
    <div className="container">
      <Header theme={theme} setTheme={setTheme} />
      <div className="search-add-container">
        <SearchBar query={query} setQuery={setQuery} />
        <AddNote onAdd={addNote} />
      </div>
      <NotesList notes={sorted} onEdit={editNote} onDelete={deleteNote} onTogglePin={togglePin} />
      {sorted.length === 0 && <p className="empty-state">No notes yet.</p>}
    </div>
  )
}
