import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CheckSquare, Trash, Plus, Circle, CheckCircle2 } from 'lucide-react'
import { cn } from '@/utils/cn'

interface Task {
  id: number
  text: string
  completed: boolean
}

export function TasksPage(): JSX.Element {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Completar el dashboard', completed: true },
    { id: 2, text: 'Revisar analíticas', completed: false },
  ])
  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    if (newTask.trim() === '') return
    const task: Task = {
      id: Date.now(),
      text: newTask,
      completed: false
    }
    setTasks([...tasks, task])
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="flex flex-col gap-4 h-full p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{t('tasks.title')}</h1>
      </div>

      <div className="flex items-center gap-2 max-w-xl">
        <div className="relative flex-1">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('tasks.placeholder')}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
        </div>
        <Button onClick={addTask}>
          <Plus className="mr-2 h-4 w-4" />
          {t('tasks.add_task')}
        </Button>
      </div>

      <ScrollArea className="flex-1 border rounded-md p-4 bg-card">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <CheckSquare className="h-12 w-12 mb-2 opacity-20" />
            <p>{t('tasks.no_tasks')}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg border transition-all hover:bg-accent/50",
                  task.completed ? "bg-muted/50" : "bg-card"
                )}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      "transition-colors",
                      task.completed ? "text-green-500" : "text-muted-foreground hover:text-primary"
                    )}
                  >
                    {task.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </button>
                  <span className={cn(
                    "truncate transition-all",
                    task.completed && "text-muted-foreground line-through"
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
                  <Trash className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
