import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, Check, Circle, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/utils/cn'

interface Task {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

export function TasksPage(): JSX.Element {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Welcome to your new tasks app!', completed: false, createdAt: Date.now() },
    { id: '2', text: 'Try adding a new task', completed: true, createdAt: Date.now() - 1000 }
  ])
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  const addTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!newTask.trim()) return

    const task: Task = {
      id: crypto.randomUUID(),
      text: newTask,
      completed: false,
      createdAt: Date.now()
    }

    setTasks([task, ...tasks])
    setNewTask('')
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <div className="flex flex-col h-full gap-6 p-8 max-w-4xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{t('tasks.title')}</h1>
        <div className="flex gap-2">
           {(['all', 'active', 'completed'] as const).map((f) => (
             <Button
               key={f}
               variant={filter === f ? "default" : "outline"}
               size="sm"
               onClick={() => setFilter(f)}
               className="capitalize"
             >
               {t(`tasks.${f}`)}
             </Button>
           ))}
        </div>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder={t('tasks.placeholder')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>
        <Button onClick={() => addTask()}>
          <Plus className="mr-2 h-4 w-4" />
          {t('tasks.add_task')}
        </Button>
      </div>

      <div className="flex-1 min-h-0 border rounded-lg bg-card text-card-foreground shadow-sm">
        <ScrollArea className="h-full">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
              <p>{t('tasks.empty')}</p>
            </div>
          ) : (
            <div className="divide-y">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={cn(
                    "flex items-center justify-between p-4 hover:bg-muted/50 transition-colors group",
                    task.completed && "bg-muted/30"
                  )}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex-shrink-0 text-muted-foreground hover:text-primary transition-colors",
                        task.completed && "text-primary"
                      )}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <span
                      className={cn(
                        "truncate transition-all",
                        task.completed && "text-muted-foreground line-through decoration-muted-foreground/50"
                      )}
                    >
                      {task.text}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  )
}
