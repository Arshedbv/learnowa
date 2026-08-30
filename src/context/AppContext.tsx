import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { courses, mockUser } from '../data/mockData';

type StoredUser = { name: string; email: string };
type ProgressMap = Record<string, string[]>;

type AppContextValue = {
  user: StoredUser | null;
  enrolledCourseIds: string[];
  progress: ProgressMap;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  enroll: (courseId: string) => void;
  completeLesson: (courseId: string, lessonId: string) => void;
  getCourseProgress: (courseId: string) => number;
};

const AppContext = createContext<AppContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(() => readJson('learnova:user', null));
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(() => readJson('learnova:enrolled', []));
  const [progress, setProgress] = useState<ProgressMap>(() => readJson('learnova:progress', {}));

  const login = (email: string, password: string) => {
    const valid = email.trim().toLowerCase() === mockUser.email && password === mockUser.password;
    if (!valid) return false;
    const next = { name: mockUser.name, email: mockUser.email };
    setUser(next);
    localStorage.setItem('learnova:user', JSON.stringify(next));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('learnova:user');
  };

  const enroll = (courseId: string) => {
    setEnrolledCourseIds((current) => {
      const next = current.includes(courseId) ? current : [...current, courseId];
      localStorage.setItem('learnova:enrolled', JSON.stringify(next));
      return next;
    });
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    setProgress((current) => {
      const existing = current[courseId] ?? [];
      const next: ProgressMap = {
        ...current,
        [courseId]: existing.includes(lessonId) ? existing : [...existing, lessonId]
      };
      localStorage.setItem('learnova:progress', JSON.stringify(next));
      return next;
    });
  };

  const getCourseProgress = (courseId: string) => {
    const course = courses.find((item) => item.id === courseId);
    if (!course) return 0;
    const done = progress[courseId]?.length ?? 0;
    return Math.round((done / course.lessons.length) * 100);
  };

  const value = useMemo(
    () => ({ user, enrolledCourseIds, progress, login, logout, enroll, completeLesson, getCourseProgress }),
    [user, enrolledCourseIds, progress]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppProvider');
  return value;
}
