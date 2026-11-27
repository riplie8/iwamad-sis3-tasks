export type Task = {
  id: number;
  title: string;
  notes: string;
};

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Play chess today',
    notes: 'Play one online game after dinner.',
  },
  {
    id: 2,
    title: 'Buy groceries',
    notes: 'Milk, bread, eggs, and some fruit.',
  },
  {
    id: 3,
    title: 'Call grandma',
    notes: 'Call her in the evening.',
  },
];
