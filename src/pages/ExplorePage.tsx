import { Filter, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CourseCard } from '../components/CourseCard';
import { courses } from '../data/mockData';

const filters = ['All', 'IT', 'Finance', 'Career'] as const;

export function ExplorePage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => courses.filter((course) => (filter === 'All' || course.category === filter) && `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);

  return (
    <div className="page-wrap">
      <header className="explore-header"><div><p className="eyebrow">Explore</p><h1>Find your next skill.</h1><p>Browse practical course paths across IT, finance and career development.</p></div><div className="explore-art"><Filter size={30} /></div></header>
      <div className="explore-toolbar surface-card"><div className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses..." /></div><div className="filter-chips">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
      <div className="category-section"><div className="section-heading"><div><p className="eyebrow">{filter === 'All' ? 'All categories' : filter}</p><h2>{filtered.length} learning paths</h2></div></div><div className="course-grid">{filtered.map((course) => <CourseCard key={course.id} course={course} />)}</div></div>
      {filter === 'All' && <section className="video-library surface-card"><div className="section-heading"><div><p className="eyebrow">Preview library</p><h2>Watch a lesson before enrolling</h2></div></div><div className="preview-video-grid">{courses.slice(0,2).flatMap((course) => course.lessons.slice(0,2).map((lesson) => <div className="preview-video-card" key={`${course.id}-${lesson.id}`}><div className="mini-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1`} title={lesson.title} loading="lazy" allowFullScreen /></div><strong>{lesson.title}</strong><span>{course.category} · {lesson.duration}</span></div>))}</div></section>}
    </div>
  );
}
