import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export function TodoPage(): JSX.Element {
  const { t } = useTranslation()
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputValue, setInputValue] = useState('')

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim().length === 0) return

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }

    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const activeCount = todos.filter(t => !t.completed).length

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('todo.title')}</h1>
          <p className="text-muted-foreground mt-2">
            {activeCount} {t('todo.items_left')}
          </p>
        </div>

        <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 space-y-6">
            <form onSubmit={handleAddTodo} className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t('todo.add_placeholder')}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button type="submit">
                <Plus className="h-4 w-4 mr-2" />
                {t('todo.add_button')}
              </Button>
            </form>

            <div className="space-y-2">
              {todos.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {t('todo.empty')}
                </div>
              ) : (
                <div className="space-y-2">
                  {todos.map((todo) => (
                    <div
                      key={todo.id}
                      className="group flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          onClick={() => toggleTodo(todo.id)}
                          className={cn(
                            "flex items-center justify-center h-5 w-5 rounded-full border transition-colors",
                            todo.completed
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-muted-foreground hover:border-primary"
                          )}
                        >
                          {todo.completed && <CheckCircle2 className="h-3.5 w-3.5" />}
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
                        onClick={() => deleteTodo(todo.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
