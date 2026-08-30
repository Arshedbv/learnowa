export type Lesson = {
  id: string;
  title: string;
  duration: string;
  youtubeId: string;
  description: string;
};

export type Course = {
  id: string;
  title: string;
  category: 'Finance' | 'IT' | 'Career';
  eyebrow: string;
  description: string;
  price: number;
  rating: number;
  students: string;
  level: string;
  accent: 'blue' | 'pink' | 'orange' | 'mint';
  lessons: Lesson[];
};

const financeLessons: Lesson[] = [
  {
    id: 'fin-1',
    title: 'Budgeting 101: Build a Money System',
    duration: '08 min',
    youtubeId: 'Fl_EwJxuU1c',
    description: 'Understand the core habits behind a practical personal budget.'
  },
  {
    id: 'fin-2',
    title: 'Saving & Investing Fundamentals',
    duration: '10 min',
    youtubeId: 'jhvCc5tKAno',
    description: 'Learn the difference between saving and investing and how goals affect both.'
  },
  {
    id: 'fin-3',
    title: 'Compound Interest Explained',
    duration: '09 min',
    youtubeId: 'Rm6UdfRs3gw',
    description: 'See how compounding changes long-term wealth and borrowing costs.'
  },
  {
    id: 'fin-4',
    title: 'The Rule of 72',
    duration: '07 min',
    youtubeId: 'mec-QpjQMXY',
    description: 'Estimate how quickly money can double using a simple mental model.'
  },
  {
    id: 'fin-5',
    title: 'Emergency Funds: Your Financial Safety Net',
    duration: '08 min',
    youtubeId: 'n4YoZDQs6VA',
    description: 'Learn why emergency savings matter and how they reduce financial risk.'
  }
];

const itLessons: Lesson[] = [
  { id: 'it-1', title: 'How the Web Works', duration: '12 min', youtubeId: 'hJHvdBlSxug', description: 'A simple mental model of browsers, servers and requests.' },
  { id: 'it-2', title: 'HTML in 15 Minutes', duration: '15 min', youtubeId: 'salY_Sm6mv4', description: 'Build the semantic skeleton of a modern web page.' },
  { id: 'it-3', title: 'CSS Fundamentals', duration: '14 min', youtubeId: '1PnVor36_40', description: 'Understand selectors, layout, sizing and styling basics.' },
  { id: 'it-4', title: 'JavaScript Fundamentals', duration: '18 min', youtubeId: 'W6NZfCO5SIk', description: 'Variables, conditions, functions and the browser runtime.' },
  { id: 'it-5', title: 'React in 100 Seconds', duration: '02 min', youtubeId: 'Tn6-PIqc4UM', description: 'A fast overview of components, state and the React model.' }
];

export const courses: Course[] = [
  {
    id: 'money-foundations',
    title: 'Money Foundations',
    category: 'Finance',
    eyebrow: 'Finance starter path',
    description: 'Build confidence with budgeting, saving, investing, debt and compound growth.',
    price: 19,
    rating: 4.9,
    students: '2.8k',
    level: 'Beginner',
    accent: 'blue',
    lessons: financeLessons
  },
  {
    id: 'smart-investing',
    title: 'Smart Investing Starter',
    category: 'Finance',
    eyebrow: 'Investing essentials',
    description: 'Understand risk, returns, compounding and portfolio thinking without the jargon.',
    price: 24,
    rating: 4.8,
    students: '1.9k',
    level: 'Beginner',
    accent: 'orange',
    lessons: financeLessons.slice().reverse()
  },
  {
    id: 'web-development',
    title: 'Web Development Launchpad',
    category: 'IT',
    eyebrow: 'Developer starter path',
    description: 'Learn how websites work, then move through HTML, CSS, JavaScript and React.',
    price: 29,
    rating: 4.9,
    students: '4.1k',
    level: 'Beginner',
    accent: 'pink',
    lessons: itLessons
  },
  {
    id: 'digital-skills',
    title: 'Digital Skills for Work',
    category: 'Career',
    eyebrow: 'Modern work toolkit',
    description: 'A practical digital confidence path using selected web and finance fundamentals.',
    price: 15,
    rating: 4.7,
    students: '1.2k',
    level: 'Beginner',
    accent: 'mint',
    lessons: [...itLessons.slice(0, 3), ...financeLessons.slice(0, 2)]
  }
];

export const mockUser = {
  name: 'Roam Ellis',
  email: 'roam@demo.com',
  password: 'demo1234'
};
