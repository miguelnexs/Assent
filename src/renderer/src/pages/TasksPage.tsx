import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Check, Square, ListTodo } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'

interface Task {
  id: number
  text: string
  completed: boolean
}

export function TasksPage(): JSX.Element {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')

  const handleAddTask = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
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

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-3 bg-primary/10 rounded-xl text-primary">
          <ListTodo className="h-8 w-8" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('tasks.title')}</h2>
          <p className="text-muted-foreground">{t('tasks.subtitle')}</p>
        </div>
      </div>

      <div className="bg-card border rounded-xl shadow-sm p-6 max-w-2xl">
        <form onSubmit={handleAddTask} className="flex gap-4 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder={t('tasks.add_placeholder')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Button type="submit" disabled={!newTask.trim()}>
            <Plus className="mr-2 h-4 w-4" />
            {t('tasks.add_button')}
          </Button>
        </form>

        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {tasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 text-muted-foreground"
              >
                <p>{t('tasks.empty_list')}</p>
              </motion.div>
            ) : (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  layout
                  className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                    task.completed ? 'bg-muted/50 border-transparent' : 'bg-background hover:bg-muted/20'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`flex-shrink-0 rounded-md transition-colors ${
                        task.completed ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      {task.completed ? <Check className="h-5 w-5" /> : <Square className="h-5 w-5" />}
                    </button>
                    <span
                      className={`truncate ${
                        task.completed ? 'line-through text-muted-foreground' : ''
                      }`}
                    >
                      {task.text}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTask(task.id)}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
