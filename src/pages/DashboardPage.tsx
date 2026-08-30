import { ArrowRight, BookOpen, CalendarDays, Flame, LogIn, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProgressRing } from '../components/ProgressRing';
import { courses } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function DashboardPage() {
  const { user, enrolledCourseIds, progress, getCourseProgress } = useApp();
  const enrolled = courses.filter((course) => enrolledCourseIds.includes(course.id));
  const completedLessons = Object.values(progress).reduce((sum, lessons) => sum + lessons.length, 0);
  const totalLessons = enrolled.reduce((sum, course) => sum + course.lessons.length, 0);
  const overall = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;

  if (!user) {
    return <div className="page-wrap"><section className="empty-dashboard surface-card"><LogIn size={28} /><h1>Sign in to see your dashboard</h1><p>Use the included demo account to preview enrollment, payment and progress tracking.</p><Link className="button button-dark" to="/auth">Sign in to demo</Link></section></div>;
  }

  return (
    <div className="page-wrap">
      <header className="topbar"><div><p className="eyebrow">Learning dashboard</p><h1>Good to see you, {user.name.split(' ')[0]}.</h1></div><div className="avatar">RE</div></header>

      <section className="dashboard-overview">
        <div className="surface-card progress-feature"><ProgressRing value={overall} label="overall" /><div><p className="eyebrow">Weekly momentum</p><h2>{completedLessons} lessons completed</h2><p>Keep moving through one lesson at a time. Your demo progress stays saved on this device.</p></div></div>
        <div className="dashboard-stat accent-orange"><Flame /><strong>4 days</strong><span>Study streak</span></div>
        <div className="dashboard-stat accent-pink"><Trophy /><strong>{enrolled.length}</strong><span>Active courses</span></div>
      </section>

      <section className="dashboard-grid">
        <div className="surface-card dashboard-main-card">
          <div className="section-heading"><div><p className="eyebrow">My learning</p><h2>Continue where you left off</h2></div></div>
          {enrolled.length ? <div className="dashboard-course-list">{enrolled.map((course) => {
            const percent = getCourseProgress(course.id);
            return <Link key={course.id} to={`/learn/${course.id}`} className="dashboard-course-row"><div className={`course-square accent-${course.accent}`}><BookOpen size={22} /></div><div className="grow"><strong>{course.title}</strong><span>{percent}% complete · {course.lessons.length} lessons</span><div className="progress-track"><span style={{ width: `${percent}%` }} /></div></div><ArrowRight size={18} /></Link>;
          })}</div> : <div className="empty-inline"><p>You haven't enrolled yet.</p><Link to="/explore" className="button button-dark">Explore courses</Link></div>}
        </div>

        <aside className="dashboard-side-stack">
          <div className="surface-card widget-card"><CalendarDays /><p className="eyebrow">This week</p><h3>3 learning sessions planned</h3><div className="weekday-row">{['M','T','W','T','F','S','S'].map((d, i) => <span className={i < 3 ? 'done' : ''} key={`${d}-${i}`}>{d}</span>)}</div></div>
          <div className="surface-card widget-card ai-widget"><Sparkles /><p className="eyebrow">AI study coach</p><h3>“Finish one 10-minute lesson today.”</h3><button className="text-button">Generate new plan</button></div>
        </aside>
      </section>
    </div>
  );
}
