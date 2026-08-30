import { ArrowLeft, CheckCircle2, Clock3, Play, ShieldCheck, Star, Users } from 'lucide-react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { courses } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function CoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, enrolledCourseIds } = useApp();
  const course = courses.find((item) => item.id === id);
  if (!course) return <Navigate to="/" replace />;

  const enrolled = enrolledCourseIds.includes(course.id);
  const handleEnroll = () => {
    if (enrolled) return navigate(`/learn/${course.id}`);
    if (!user) return navigate(`/auth?course=${course.id}`);
    navigate(`/checkout/${course.id}`);
  };

  return (
    <div className="page-wrap narrow-page">
      <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to courses</Link>
      <section className={`course-hero accent-${course.accent}`}>
        <div className="course-hero-copy">
          <span className="pill pill-dark">{course.category} · {course.level}</span>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <div className="course-stats">
            <span><Star size={16} fill="currentColor" /> {course.rating}</span>
            <span><Users size={16} /> {course.students}</span>
            <span><Clock3 size={16} /> {course.lessons.length} lessons</span>
          </div>
        </div>
        <div className="course-hero-orb"><Play size={38} fill="currentColor" /></div>
      </section>

      <div className="course-detail-grid">
        <section className="surface-card content-card">
          <p className="eyebrow">Curriculum</p>
          <h2>What you'll learn</h2>
          <div className="lesson-preview-list">
            {course.lessons.map((lesson, index) => (
              <div className="lesson-preview" key={lesson.id}>
                <span className="lesson-index">{String(index + 1).padStart(2, '0')}</span>
                <div><strong>{lesson.title}</strong><span>{lesson.description}</span></div>
                <small>{lesson.duration}</small>
              </div>
            ))}
          </div>
        </section>

        <aside className="surface-card checkout-side-card">
          <p className="eyebrow">One-time demo access</p>
          <div className="price-tag"><strong>${course.price}</strong><span>USD</span></div>
          <div className="benefit-list">
            <span><CheckCircle2 /> All {course.lessons.length} video lessons</span>
            <span><CheckCircle2 /> Progress tracking</span>
            <span><CheckCircle2 /> PWA offline shell</span>
            <span><ShieldCheck /> Mock checkout — no real charge</span>
          </div>
          <button className="button button-dark full-width" onClick={handleEnroll}>{enrolled ? 'Continue learning' : 'Enroll now'}</button>
        </aside>
      </div>
    </div>
  );
}
