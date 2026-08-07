import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, Check, CheckSquare } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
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

  const addTask = (): void => {
    if (newTask.trim() === '') return
    const task: Task = {
      id: crypto.randomUUID(),
      text: newTask,
      completed: false
    }
    setTasks([...tasks, task])
    setNewTask('')
  }

  const toggleTask = (id: string): void => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: string): void => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="flex flex-col h-full gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{t('tasks.title')}</h1>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('tasks.add_placeholder')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Button onClick={addTask}>
          <Plus className="mr-2 h-4 w-4" />
          {t('tasks.add_button')}
        </Button>
      </div>

      <ScrollArea className="flex-1 rounded-md border p-4">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50 pt-10">
            <CheckSquare className="h-16 w-16 mb-4" />
            <p>{t('tasks.no_tasks')}</p>
          </div>
        ) : (
          <ul className="space-y-2">
            <AnimatePresence>
              {tasks.map((task) => (
                <motion.li
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg border bg-card text-card-foreground shadow-sm transition-colors",
                    task.completed && "opacity-60 bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        task.completed ? "bg-primary border-primary text-primary-foreground" : "border-primary opacity-50 hover:opacity-100"
                      )}
                    >
                      {task.completed && <Check className="h-3.5 w-3.5" />}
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
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </ScrollArea>
    </div>
  )
}
