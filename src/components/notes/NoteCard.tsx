'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatDate } from '@/lib/utils'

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

interface NoteCardProps {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
  canEdit: boolean
}

export function NoteCard({ note, onEdit, onDelete, canEdit }: NoteCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900 truncate">
            {note.title}
          </h3>
          {canEdit && (
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEdit(note)}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => onDelete(note.id)}
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        <p className="text-gray-600 mb-3 line-clamp-3">
          {note.content}
        </p>

        <div className="text-sm text-gray-500">
          <p>Created by: {note.user.email}</p>
          <p>Updated: {formatDate(note.updatedAt)}</p>
        </div>
      </CardContent>
    </Card>
  )
}