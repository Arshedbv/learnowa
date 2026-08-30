import { ArrowRight, Bell, BookOpen, Search, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CourseCard } from '../components/CourseCard';
import { courses } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function HomePage() {
  const { user, enrolledCourseIds, getCourseProgress } = useApp();
  const enrolled = courses.filter((course) => enrolledCourseIds.includes(course.id));

  return (
    <div className="page-wrap">
      <header className="topbar">
        <div>
          <p className="eyebrow">Welcome {user ? 'back' : 'to Learnova'}</p>
          <h1>{user ? `Hello, ${user.name.split(' ')[0]}` : 'Build skills that move you forward.'}</h1>
        </div>
        <button className="round-button" aria-label="Notifications"><Bell size={19} /></button>
      </header>

      <section className="hero-grid">
        <div className="hero-panel surface-card">
          <span className="pill pill-dark"><Sparkles size={14} /> Curated learning paths</span>
          <h2>Short lessons. Clear progress. Real momentum.</h2>
          <p>Explore practical learning paths in finance, IT and modern career skills. This demo behaves like a real PWA and keeps mock progress locally on your device.</p>
          <div className="hero-actions">
            <Link to="/explore" className="button button-dark">Explore courses <ArrowRight size={17} /></Link>
            <Link to="/dashboard" className="button button-light">My dashboard</Link>
          </div>
          <div className="floating-learning-card">
            <Trophy size={24} />
            <div><strong>7-day focus</strong><span>Keep your streak alive</span></div>
          </div>
        </div>

        <div className="search-panel surface-card">
          <div className="search-box"><Search size={18} /><input aria-label="Search courses" placeholder="Search finance, IT, career..." /></div>
          <div className="mini-stat-grid">
            <div className="mini-stat"><BookOpen /><strong>{courses.length}</strong><span>Courses</span></div>
            <div className="mini-stat"><Sparkles /><strong>20+</strong><span>Lessons</span></div>
          </div>
          <div className="quote-card">
            <p>“Small lessons beat big plans that never start.”</p>
            <span>Learnova principle</span>
          </div>
        </div>
      </section>

      {enrolled.length > 0 && (
        <section className="section-block">
          <div className="section-heading"><div><p className="eyebrow">Continue learning</p><h2>Your active courses</h2></div><Link to="/dashboard">View dashboard</Link></div>
          <div className="continue-grid">
            {enrolled.map((course) => {
              const progress = getCourseProgress(course.id);
              return (
                <Link key={course.id} to={`/learn/${course.id}`} className="continue-card surface-card">
                  <div className={`continue-art accent-${course.accent}`}><BookOpen size={28} /></div>
                  <div className="continue-copy"><strong>{course.title}</strong><span>{progress}% completed</span><div className="progress-track"><span style={{ width: `${progress}%` }} /></div></div>
                  <ArrowRight size={18} />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">Featured</p><h2>Popular learning paths</h2></div><Link to="/explore">See all</Link></div>
        <div className="course-grid">
          {courses.slice(0, 3).map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      </section>
    </div>
  );
}
