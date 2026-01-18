import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, CheckCircle2, Circle } from 'lucide-react'
import { cn } from '@/utils/cn'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export function TodoPage(): JSX.Element {
  const { t } = useTranslation()
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todo-app-data')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        return []
      }
    }
    return []
  })
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    localStorage.setItem('todo-app-data', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (inputValue.trim() === '') return
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }
    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  const pendingCount = todos.filter(t => !t.completed).length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">{t('todo.title')}</h2>
      </div>

      <div className="bg-card rounded-lg border shadow-sm max-w-2xl mx-auto">
        <div className="p-6 space-y-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('todo.add_placeholder')}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <Button onClick={addTodo}>
              <Plus className="h-4 w-4 mr-2" />
              {t('todo.add_button')}
            </Button>
          </div>

          <div className="space-y-2">
            {todos.length === 0 && (
              <div className="text-center py-10 text-muted-foreground">
                {t('todo.no_tasks')}
              </div>
            )}

            {todos.map((todo) => (
              <div
                key={todo.id}
                className={cn(
                  "flex items-center justify-between p-3 rounded-md border transition-all hover:bg-muted/50",
                  todo.completed ? "bg-muted/30" : "bg-card"
                )}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={cn(
                      "flex-shrink-0 transition-colors hover:text-primary",
                      todo.completed ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    {todo.completed ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <span
                    className={cn(
                      "truncate text-sm transition-all",
                      todo.completed && "text-muted-foreground line-through"
                    )}
                  >
                    {todo.text}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteTodo(todo.id)}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          {todos.length > 0 && (
            <div className="text-xs text-muted-foreground pt-4 border-t">
              {pendingCount} {t('todo.items_left')}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
