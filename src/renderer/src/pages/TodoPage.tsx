import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Check, Square, CheckSquare } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'

interface Todo {
  id: string
  text: string
  completed: boolean
}

export function TodoPage(): JSX.Element {
  const { t } = useTranslation()
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Bienvenido a tu lista de tareas', completed: false },
    { id: '2', text: 'Completa esta tarea', completed: true },
  ])
  const [inputValue, setInputValue] = useState('')

  const addTodo = () => {
    if (inputValue.trim() === '') return
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputValue,
      completed: false,
    }
    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
           {t('sidebar.todo', 'Tareas')}
        </h1>
        <p className="text-muted-foreground">
          Gestiona tus tareas diarias de forma sencilla.
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <input
          type="text"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Añadir nueva tarea..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button onClick={addTodo}>
          <Plus className="mr-2 h-4 w-4" />
          Añadir
        </Button>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {todos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center justify-between p-4 rounded-lg border bg-card text-card-foreground shadow-sm"
            >
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className="text-primary hover:text-primary/80 transition-colors focus:outline-none"
                >
                  {todo.completed ? (
                    <CheckSquare className="h-6 w-6" />
                  ) : (
                    <Square className="h-6 w-6" />
                  )}
                </button>
                <span
                  className={`text-lg transition-all ${
                    todo.completed
                      ? 'text-muted-foreground line-through decoration-2'
                      : ''
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteTodo(todo.id)}
                className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
        {todos.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No hay tareas pendientes. ¡Añade una nueva!
          </div>
        )}
      </div>
    </div>
  )
}
