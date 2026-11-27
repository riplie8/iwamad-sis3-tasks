import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

import { initialTasks, type Task } from '@/data/tasks';

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string, notes: string) => void;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: PropsWithChildren) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const nextId = useRef(Math.max(...initialTasks.map((task) => task.id)) + 1);

  const addTask = useCallback((title: string, notes: string) => {
    const newTask: Task = {
      id: nextId.current,
      title: title.trim(),
      notes: notes.trim(),
    };

    nextId.current += 1;
    setTasks((currentTasks) => [...currentTasks, newTask]);
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }, []);

  const value = useMemo(
    () => ({ tasks, addTask, deleteTask }),
    [tasks, addTask, deleteTask],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (context === null) {
    throw new Error('useTasks must be used inside TasksProvider');
  }

  return context;
}
