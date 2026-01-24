import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export function TodosPage(): JSX.Element {
  const { t } = useTranslation()
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Welcome to Assent Dashboard', completed: true },
    { id: 2, text: 'Create a new app', completed: false }
  ])
  const [newTodo, setNewTodo] = useState('')

  const handleAddTodo = () => {
    if (newTodo.trim() === '') return
    const todo: Todo = {
      id: Date.now(),
      text: newTodo,
      completed: false
    }
    setTodos([...todos, todo])
    setNewTodo('')
  }

  const handleToggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTodo()
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t('todos.title')}</h2>
        <p className="text-muted-foreground">
          {todos.filter((t) => !t.completed).length} {t('todos.items_left')}
        </p>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('todos.add_placeholder')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Button onClick={handleAddTodo}>
          <Plus className="mr-2 h-4 w-4" />
          {t('todos.add_button')}
        </Button>
      </div>

      <div className="space-y-2">
        {todos.length === 0 && (
          <div className="text-center py-10 text-muted-foreground">
            {t('todos.no_tasks')}
          </div>
        )}
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-4 rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex items-center gap-3 flex-1">
              <button
                onClick={() => handleToggleTodo(todo.id)}
                className={cn(
                  "text-muted-foreground hover:text-primary transition-colors",
                  todo.completed && "text-primary"
                )}
              >
                {todo.completed ? (
                  <CheckCircle2 className="h-6 w-6" />
                ) : (
                  <Circle className="h-6 w-6" />
                )}
              </button>
              <span
                className={cn(
                  "text-sm font-medium transition-all",
                  todo.completed && "text-muted-foreground line-through"
                )}
              >
                {todo.text}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDeleteTodo(todo.id)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
