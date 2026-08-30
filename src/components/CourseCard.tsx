import { ArrowUpRight, Play, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '../data/mockData';

export function CourseCard({ course, compact = false }: { course: Course; compact?: boolean }) {
  return (
    <Link to={`/course/${course.id}`} className={`course-card accent-${course.accent} ${compact ? 'compact' : ''}`}>
      <div className="course-card-topline">
        <span className="pill pill-soft">{course.category}</span>
        <span className="icon-chip"><ArrowUpRight size={17} /></span>
      </div>
      <div className="course-art">
        <span className="play-orb"><Play size={24} fill="currentColor" /></span>
        <span className="course-number">0{course.lessons.length}</span>
      </div>
      <div>
        <p className="eyebrow">{course.eyebrow}</p>
        <h3>{course.title}</h3>
        <p className="muted clamp-2">{course.description}</p>
      </div>
      <div className="course-meta-row">
        <span><Star size={15} fill="currentColor" /> {course.rating}</span>
        <span>{course.students} learners</span>
        <strong>${course.price}</strong>
      </div>
    </Link>
  );
}
