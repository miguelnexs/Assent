import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Check, CheckSquare } from 'lucide-react'
import { cn } from '@/utils/cn'

interface Task {
  id: number
  text: string
  completed: boolean
}

export function SimpleAppPage(): JSX.Element {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Learn Electron', completed: true },
    { id: 2, text: 'Build a simple app', completed: false }
  ])
  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    if (newTask.trim() === '') return
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }])
    setNewTask('')
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <CheckSquare className="h-8 w-8 text-primary" />
          {t('simple_app.title')}
        </h1>
        <p className="text-muted-foreground mt-2">
          {t('simple_app.description')}
        </p>
      </div>

      <div className="bg-card border rounded-lg p-6 shadow-sm max-w-2xl">
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder={t('simple_app.placeholder')}
            className="flex-1 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all"
          />
          <Button onClick={addTask}>
            <Plus className="mr-2 h-4 w-4" />
            {t('simple_app.add')}
          </Button>
        </div>

        <div className="space-y-2">
          {tasks.length === 0 && (
            <p className="text-center text-muted-foreground py-8 border-2 border-dashed rounded-lg">
              {t('simple_app.no_tasks')}
            </p>
          )}

          {tasks.map((task) => (
            <div
              key={task.id}
              className={cn(
                "flex items-center justify-between p-3 rounded-md border transition-all hover:bg-muted/50 group",
                task.completed ? "bg-muted/30" : "bg-card"
              )}
            >
              <div className="flex items-center gap-3 overflow-hidden flex-1">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    "flex-shrink-0 h-5 w-5 rounded border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                    task.completed
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-input hover:border-primary"
                  )}
                >
                  {task.completed && <Check className="h-3.5 w-3.5" />}
                </button>
                <span className={cn(
                  "truncate transition-all duration-300",
                  task.completed && "line-through text-muted-foreground"
                )}>
                  {task.text}
                </span>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteTask(task.id)}
                className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t text-xs text-muted-foreground flex justify-between items-center">
            <span>
              {tasks.filter(t => t.completed).length} / {tasks.length} {t('simple_app.completed')}
            </span>
            {tasks.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-auto py-1 px-2 text-xs"
                onClick={() => setTasks([])}
              >
                {t('simple_app.clear_all')}
              </Button>
            )}
        </div>
      </div>
    </div>
  )
}
