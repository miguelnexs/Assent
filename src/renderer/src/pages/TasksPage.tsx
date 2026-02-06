import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, CheckSquare, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

interface Task {
  id: string
  text: string
  completed: boolean
}

export const TasksPage = (): JSX.Element => {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTaskText, setNewTaskText] = useState('')

  const handleAddTask = (): void => {
    if (newTaskText.trim() === '') return

    const newTask: Task = {
      id: crypto.randomUUID(),
      text: newTaskText,
      completed: false
    }

    setTasks([...tasks, newTask])
    setNewTaskText('')
  }

  const handleToggleTask = (id: string): void => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleDeleteTask = (id: string): void => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleAddTask()
    }
  }

  return (
    <div className="flex flex-col h-full p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{t('tasks.title')}</h2>
        <p className="text-muted-foreground">
          {t('tasks.description')}
        </p>
      </div>

      <Separator />

      <div className="flex w-full max-w-sm items-center space-x-2">
        <input
          type="text"
          placeholder={t('tasks.placeholder')}
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Button onClick={handleAddTask}>
          <Plus className="mr-2 h-4 w-4" />
          {t('tasks.add')}
        </Button>
      </div>

      <ScrollArea className="flex-1 rounded-md border p-4">
        {tasks.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            {t('tasks.empty')}
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-accent/50 group transition-colors"
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <button
                    onClick={() => handleToggleTask(task.id)}
                    className="text-primary hover:text-primary/80 transition-colors focus:outline-none"
                  >
                    {task.completed ? (
                      <CheckSquare className="h-5 w-5" />
                    ) : (
                      <Square className="h-5 w-5" />
                    )}
                  </button>
                  <span className={`truncate ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                    {task.text}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
