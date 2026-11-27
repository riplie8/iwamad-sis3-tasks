export type Task = {
  id: number;
  title: string;
  notes: string;
};

export const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Review mobile UI notes',
    notes: 'Revisit the touch target and navigation examples from class.',
  },
  {
    id: 2,
    title: 'Test the app on my phone',
    notes: 'Check the create, open, swipe, and delete flows in Expo Go.',
  },
  {
    id: 3,
    title: 'Prepare the SIS submission',
    notes: 'Export the web build, verify the deep link, and add a phone screenshot.',
  },
];
