import { ArrowLeft, Check, CreditCard, LockKeyhole } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { courses } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, enroll } = useApp();
  const course = useMemo(() => courses.find((item) => item.id === id), [id]);
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);

  if (!course) return <Navigate to="/" replace />;
  if (!user) return <Navigate to={`/auth?course=${course.id}`} replace />;

  const pay = (event: FormEvent) => {
    event.preventDefault();
    setProcessing(true);
    window.setTimeout(() => {
      enroll(course.id);
      setProcessing(false);
      setPaid(true);
      window.setTimeout(() => navigate(`/learn/${course.id}`), 1800);
    }, 1400);
  };

  if (paid) {
    return (
      <div className="payment-success-screen">
        <div className="success-orb"><Check size={42} strokeWidth={3} /></div>
        <p className="eyebrow">Payment successful</p>
        <h1>You're enrolled.</h1>
        <p>Opening <strong>{course.title}</strong> now…</p>
        <div className="success-loader"><span /></div>
      </div>
    );
  }

  return (
    <div className="page-wrap narrow-page checkout-page">
      <Link to={`/course/${course.id}`} className="back-link"><ArrowLeft size={17} /> Back to course</Link>
      <div className="checkout-grid">
        <section className="surface-card payment-card">
          <p className="eyebrow">Secure mock checkout</p><h1>Complete enrollment</h1>
          <form onSubmit={pay}>
            <label>Cardholder name<input defaultValue="Roam Ellis" required /></label>
            <label>Card number<div className="input-shell"><CreditCard size={18} /><input defaultValue="4242 4242 4242 4242" inputMode="numeric" required /></div></label>
            <div className="split-fields"><label>Expiry<input defaultValue="12/30" required /></label><label>CVC<input defaultValue="123" required /></label></div>
            <button className="button button-dark full-width payment-button" disabled={processing} type="submit">
              {processing ? <><span className="spinner" /> Processing payment…</> : <>Pay ${course.price}.00</>}
            </button>
            <p className="form-note"><LockKeyhole size={14} /> Demo payment. Nothing is charged.</p>
          </form>
        </section>
        <aside className={`order-summary accent-${course.accent}`}>
          <span className="pill pill-dark">Order summary</span><h2>{course.title}</h2><p>{course.description}</p>
          <div className="summary-line"><span>Course access</span><strong>${course.price}.00</strong></div><div className="summary-line"><span>Tax</span><strong>$0.00</strong></div><div className="summary-total"><span>Total</span><strong>${course.price}.00</strong></div>
        </aside>
      </div>
    </div>
  );
}
