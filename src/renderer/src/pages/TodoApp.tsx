import { useState } from 'react'
import { Plus, Trash2, Check, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface Todo {
  id: string
  text: string
  completed: boolean
}

export function TodoApp(): JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    if (!input.trim()) return
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: input.trim(),
      completed: false
    }
    setTodos([...todos, newTodo])
    setInput('')
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Todo App</h1>
        <p className="text-muted-foreground">Manage your tasks simply and effectively.</p>
      </div>

      <div className="bg-card rounded-xl border shadow-sm p-6">
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a new task..."
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
          <Button onClick={addTodo}>
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>

        <div className="space-y-2">
          {todos.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">
              No tasks yet. Add one above!
            </div>
          )}

          {todos.map((todo) => (
            <div
              key={todo.id}
              className={cn(
                "group flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors",
                todo.completed && "bg-muted/50"
              )}
            >
              <div className="flex items-center gap-3 flex-1 overflow-hidden">
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                    todo.completed
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-muted-foreground/50 hover:border-primary"
                  )}
                >
                  {todo.completed ? <Check className="h-3 w-3" /> : <Circle className="h-3 w-3 opacity-0 group-hover:opacity-100" />}
                </button>
                <span className={cn(
                  "truncate",
                  todo.completed && "line-through text-muted-foreground"
                )}>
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
      </div>
    </div>
  )
}

export default TodoApp
