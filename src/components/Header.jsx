import React from 'react'

export default function Header({ theme, setTheme }) {
    return (
        <header>
            <h1>Notes</h1>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                {theme === 'dark' ? 'Light' : 'Dark'} Mode
            </button>
        </header>
    )
}
