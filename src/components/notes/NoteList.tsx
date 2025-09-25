'use client'

import React from 'react'
import { NoteCard } from './NoteCard'

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
  updatedAt: string
  user: {
    id: string
    email: string
  }
}

interface NoteListProps {
  notes: Note[]
  onNoteUpdated: (note: Note) => void
  onNoteDeleted: (id: string) => void
  userRole?: 'ADMIN' | 'MEMBER'
  userId?: string
}

export function NoteList({ notes, onNoteUpdated, onNoteDeleted, userRole, userId }: NoteListProps) {
  const handleEdit = (note: Note) => {
    // This would open an edit modal in a real implementation
    console.log('Edit note:', note)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this note?')) {
      return
    }

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        onNoteDeleted(id)
      } else {
        const data = await response.json()
        alert(data.error || 'Failed to delete note')
      }
    } catch (error) {
      alert('Failed to delete note')
    }
  }

  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">No notes yet</div>
        <div className="text-gray-400">Create your first note to get started</div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={handleEdit}
          onDelete={handleDelete}
          canEdit={userRole === 'ADMIN' || note.user.id === userId}
        />
      ))}
    </div>
  )
}