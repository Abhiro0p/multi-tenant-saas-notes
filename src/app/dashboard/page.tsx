'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NoteList } from '@/components/notes/NoteList'
import { NoteForm } from '@/components/notes/NoteForm'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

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

export default function DashboardPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [showNoteForm, setShowNoteForm] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const response = await fetch('/api/notes')
      if (response.ok) {
        const data = await response.json()
        setNotes(data.notes)
      } else if (response.status === 401) {
        router.push('/auth/login')
      }
    } catch (error) {
      console.error('Failed to fetch notes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleNoteCreated = (newNote: Note) => {
    setNotes(prev => [newNote, ...prev])
    setShowNoteForm(false)
  }

  const handleNoteDeleted = (noteId: string) => {
    setNotes(prev => prev.filter(note => note.id !== noteId))
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">
              Multi-Tenant SaaS Notes
            </h1>
            <Button variant="ghost" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Notes</h1>
              <p className="text-gray-600">{notes.length} notes</p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowNoteForm(true)}
            >
              Create Note
            </Button>
          </div>

          {/* Notes List */}
          <NoteList
            notes={notes}
            onNoteUpdated={(note) => console.log('Note updated:', note)}
            onNoteDeleted={handleNoteDeleted}
            userRole="MEMBER"
            userId="current-user-id"
          />
        </div>
      </main>

      {/* Modal */}
      <Modal
        isOpen={showNoteForm}
        onClose={() => setShowNoteForm(false)}
        title="Create New Note"
        size="lg"
      >
        <NoteForm
          onNoteCreated={handleNoteCreated}
          onCancel={() => setShowNoteForm(false)}
        />
      </Modal>
    </div>
  )
}