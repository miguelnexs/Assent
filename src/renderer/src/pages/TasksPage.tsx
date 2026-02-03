import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface Task {
  id: string
  text: string
  completed: boolean
}

export function TasksPage(): JSX.Element {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    if (newTask.trim() === '') return
    const task: Task = {
      id: crypto.randomUUID(),
      text: newTask,
      completed: false
    }
    setTasks([...tasks, task])
    setNewTask('')
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4 h-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">{t('tasks.title')}</h1>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('tasks.add_placeholder')}
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Button onClick={addTask}>
          <Plus className="mr-2 h-4 w-4" />
          {t('tasks.add_button')}
        </Button>
      </div>

      <div className="flex-1 overflow-auto space-y-2 mt-4">
        {tasks.length === 0 ? (
          <div className="text-center text-muted-foreground py-10">
            {t('tasks.no_tasks')}
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg border bg-card text-card-foreground shadow-sm transition-all",
                task.completed && "opacity-60 bg-muted/50"
              )}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border",
                    task.completed
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-muted-foreground hover:border-primary"
                  )}
                >
                  {task.completed && <Check className="h-3 w-3" />}
                </button>
                <span className={cn(
                  "truncate",
                  task.completed && "line-through text-muted-foreground"
                )}>
                  {task.text}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteTask(task.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))
        )}
      </div>

      <div className="text-sm text-muted-foreground">
        {tasks.filter(t => !t.completed).length} {t('tasks.items_left')}
      </div>
    </div>
  )
}
