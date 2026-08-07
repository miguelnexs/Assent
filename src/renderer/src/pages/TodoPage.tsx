import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export function TodoPage(): JSX.Element {
  const { t } = useTranslation()
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Create a simple app', completed: true },
    { id: 2, text: 'Review the code', completed: false }
  ])
  const [newTodo, setNewTodo] = useState('')

  const handleAddTodo = () => {
    if (!newTodo.trim()) return
    const todo: Todo = {
      id: Date.now(),
      text: newTodo,
      completed: false
    }
    setTodos([...todos, todo])
    setNewTodo('')
  }

  const handleToggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTodo()
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 max-w-3xl mx-auto"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Todo List</h2>
        <p className="text-muted-foreground">A simple todo application to manage your tasks.</p>
      </div>

      <motion.div variants={item} className="flex gap-4">
        <Input
          placeholder="Add a new task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1"
        />
        <Button onClick={handleAddTodo}>
          <Plus className="mr-2 h-4 w-4" />
          Add
        </Button>
      </motion.div>

      <motion.div variants={item} className="bg-card border rounded-xl shadow-sm overflow-hidden">
        {todos.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No tasks yet. Add one above!
          </div>
        ) : (
          <ul className="divide-y">
            {todos.map((todo) => (
              <motion.li
                layout
                key={todo.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <button
                    onClick={() => handleToggleTodo(todo.id)}
                    className={`text-muted-foreground hover:text-primary transition-colors ${todo.completed ? 'text-green-500' : ''}`}
                  >
                    {todo.completed ? <CheckCircle className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
                  </button>
                  <span className={`text-lg transition-all ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
                    {todo.text}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>
    </motion.div>
  )
}
