import { ArrowLeft, LockKeyhole, Mail, Sparkles } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mockUser } from '../data/mockData';

export function AuthPage() {
  const { user, login } = useApp();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const courseId = params.get('course');
  const [email, setEmail] = useState(mockUser.email);
  const [password, setPassword] = useState(mockUser.password);
  const [error, setError] = useState('');

  if (user) return <Navigate to={courseId ? `/checkout/${courseId}` : '/dashboard'} replace />;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (!login(email, password)) {
      setError(`Use demo login: ${mockUser.email} / ${mockUser.password}`);
      return;
    }
    navigate(courseId ? `/checkout/${courseId}` : '/dashboard');
  };

  return (
    <div className="auth-screen">
      <Link className="back-link auth-back" to={courseId ? `/course/${courseId}` : '/'}><ArrowLeft size={17} /> Back</Link>
      <div className="auth-layout">
        <section className="auth-visual">
          <span className="pill pill-dark"><Sparkles size={14} /> Demo account</span>
          <h1>Sign in and keep learning.</h1>
          <p>Your mock enrollment and progress are stored locally in the browser, so the demo feels persistent.</p>
          <div className="demo-credential-card"><strong>{mockUser.email}</strong><span>{mockUser.password}</span></div>
        </section>
        <form className="surface-card auth-card" onSubmit={submit}>
          <p className="eyebrow">Welcome back</p><h2>Sign in</h2>
          <label>Email<div className="input-shell"><Mail size={17} /><input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required /></div></label>
          <label>Password<div className="input-shell"><LockKeyhole size={17} /><input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required /></div></label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-dark full-width" type="submit">Continue</button>
          <p className="form-note">Mock authentication only. No data is sent to a server.</p>
        </form>
      </div>
    </div>
  );
}
