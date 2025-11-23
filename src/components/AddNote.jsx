import React, { useState } from 'react'
const MAX = 500

export default function AddNote({ onAdd }) {
    const [value, setValue] = useState('')
    const [sentiment, setSentiment] = useState('')
    const [loading, setLoading] = useState(false)

    const remaining = MAX - value.length
    const canSave = value.trim().length > 0 && value.length <= MAX

    const handleAdd = () => {
        if (!canSave) return
        onAdd(value.trim())
        setValue('')
        setSentiment('')
    }

    const handleCorrect = async () => {
        if (!value) return
        setLoading(true)
        try {
            const corrected = await correctSpelling(value)
            setValue(corrected)
        } catch (err) {
            console.error(err)
        }
        setLoading(false)
    }

    const handleAnalyze = async () => {
        if (!value) return
        setLoading(true)
        try {
            const result = await analyzeSentiment(value)
            setSentiment(result)
        } catch (err) {
            console.error(err)
        }
        setLoading(false)
    }

    return (
        <div className="add-note">
            <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                rows={3}
                placeholder="Write a note..."
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                <span className={remaining < 0 ? 'red' : ''}>{remaining}</span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={handleAdd} disabled={!canSave || loading}>Add</button>
                </div>
            </div>
            {sentiment && <p>Sentiment: <strong>{sentiment}</strong></p>}
        </div>
    )
}
