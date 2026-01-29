import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Plus, Trash2, CheckCircle, Circle, CheckSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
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

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return

    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    }

    setTodos([...todos, newTodo])
    setInputValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTodo()
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="p-8 h-full flex flex-col space-y-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('todo.title')}</h2>
          <p className="text-muted-foreground">{t('todo.subtitle')}</p>
        </div>
        <div className="flex items-center space-x-2">
           <div className="bg-primary/10 p-2 rounded-full">
             <CheckSquare className="h-6 w-6 text-primary" />
           </div>
        </div>
      </div>

      <div className="flex gap-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('todo.add_placeholder')}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        <Button onClick={handleAddTodo}>
          <Plus className="mr-2 h-4 w-4" />
          {t('todo.add_button')}
        </Button>
      </div>

      <div className="flex-1 border rounded-md bg-card">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-2">
            {todos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <CheckSquare className="h-12 w-12 mb-4 opacity-20" />
                <p>{t('todo.empty_list')}</p>
              </div>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className={cn(
                    "flex items-center justify-between p-3 rounded-lg border transition-all hover:bg-accent/50",
                    todo.completed ? "bg-accent/30 border-accent" : "bg-card"
                  )}
                >
                  <div className="flex items-center gap-3 flex-1 overflow-hidden">
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      {todo.completed ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <span
                      className={cn(
                        "truncate",
                        todo.completed && "line-through text-muted-foreground"
                      )}
                    >
                      {todo.text}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTodo(todo.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
