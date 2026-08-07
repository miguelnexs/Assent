import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'

export function NotesPage(): JSX.Element {
  const { t } = useTranslation()
  const [notes, setNotes] = useState<string[]>([])
  const [inputValue, setInputValue] = useState('')

  const handleAddNote = () => {
    if (inputValue.trim()) {
      setNotes([...notes, inputValue.trim()])
      setInputValue('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddNote()
    }
  }

  const handleDeleteNote = (index: number) => {
    const newNotes = notes.filter((_, i) => i !== index)
    setNotes(newNotes)
  }

  return (
    <div className="flex flex-col h-full p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{t('notes.title')}</h1>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('notes.placeholder')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Button onClick={handleAddNote}>
          <Plus className="mr-2 h-4 w-4" />
          {t('notes.add')}
        </Button>
      </div>

      <ScrollArea className="flex-1 rounded-md border">
        <div className="p-4 space-y-4">
          {notes.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              {t('notes.empty')}
            </div>
          ) : (
            notes.map((note, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border bg-card text-card-foreground shadow-sm"
              >
                <p className="text-sm">{note}</p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteNote(index)}
                  className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">{t('notes.delete')}</span>
                </Button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
