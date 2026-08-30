import { ArrowLeft, CheckCircle2, Circle, ListVideo, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { courses } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function LearnPage() {
  const { id } = useParams();
  const { user, enrolledCourseIds, progress, completeLesson, getCourseProgress } = useApp();
  const course = courses.find((item) => item.id === id);
  const [activeLessonId, setActiveLessonId] = useState(course?.lessons[0]?.id ?? '');
  if (!course) return <Navigate to="/" replace />;
  if (!user || !enrolledCourseIds.includes(course.id)) return <Navigate to={`/course/${course.id}`} replace />;

  const activeLesson = course.lessons.find((lesson) => lesson.id === activeLessonId) ?? course.lessons[0];
  const done = progress[course.id] ?? [];
  const percent = getCourseProgress(course.id);

  return (
    <div className="learning-page">
      <div className="learning-topbar">
        <Link to="/dashboard" className="back-link"><ArrowLeft size={17} /> Dashboard</Link>
        <div><strong>{course.title}</strong><span>{percent}% complete</span></div>
        <div className="progress-track lesson-progress"><span style={{ width: `${percent}%` }} /></div>
      </div>

      <div className="learning-layout">
        <section className="video-stage">
          <div className="video-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeLesson.youtubeId}?rel=0&modestbranding=1`}
              title={activeLesson.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="video-copy">
            <p className="eyebrow">Now playing</p><h1>{activeLesson.title}</h1><p>{activeLesson.description}</p>
            <button className="button button-dark" onClick={() => completeLesson(course.id, activeLesson.id)} disabled={done.includes(activeLesson.id)}>
              {done.includes(activeLesson.id) ? <><CheckCircle2 size={17} /> Completed</> : <>Mark as complete</>}
            </button>
          </div>
        </section>

        <aside className="lesson-sidebar surface-card">
          <div className="lesson-sidebar-title"><ListVideo size={19} /><div><strong>Course lessons</strong><span>{done.length}/{course.lessons.length} completed</span></div></div>
          <div className="lesson-list">
            {course.lessons.map((lesson, index) => {
              const isDone = done.includes(lesson.id); const active = lesson.id === activeLesson.id;
              return (
                <button key={lesson.id} className={`lesson-row ${active ? 'active' : ''}`} onClick={() => setActiveLessonId(lesson.id)}>
                  <span className="lesson-status">{isDone ? <CheckCircle2 size={18} /> : active ? <PlayCircle size={18} /> : <Circle size={18} />}</span>
                  <div><small>Lesson {index + 1} · {lesson.duration}</small><strong>{lesson.title}</strong></div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
