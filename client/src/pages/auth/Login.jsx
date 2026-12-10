import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, CalendarClock, History, ShieldCheck } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Avatar from '../../components/common/Avatar';
import { APP_NAME, ROLE_LABELS } from '../../utils/constants';

const DEMO = [
  { name: 'Rafiq Ahmed', role: 'admin', email: 'admin@clientdesk.com', password: 'admin123' },
  { name: 'Nusrat Jahan', role: 'manager', email: 'manager@clientdesk.com', password: 'manager123' },
  { name: 'Tanvir Hasan', role: 'staff', email: 'staff@clientdesk.com', password: 'staff123' },
];

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={location.state?.from?.pathname || '/'} replace />;

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError('Enter your email and password.');
    setBusy(true);
    setError('');
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <section className="login-side">
        <div className="brand">
          <span className="brand-mark">C</span>
          {APP_NAME}
        </div>
        <div>
          <h1>Every client conversation, in one place.</h1>
          <ul>
            <li>
              <CalendarClock size={20} />
              <span>See who needs a call today, before they have to ask twice.</span>
            </li>
            <li>
              <History size={20} />
              <span>Keep the full history of calls, meetings and emails for every client.</span>
            </li>
            <li>
              <ShieldCheck size={20} />
              <span>Give each teammate the access their role needs, and nothing more.</span>
            </li>
          </ul>
        </div>
        <span className="small" style={{ color: 'var(--ink-muted)' }}>
          Learning project · demo data is stored in your browser
        </span>
      </section>

      <section className="login-main">
        <div className="login-card">
          <h1 style={{ marginBottom: 6 }}>Log in</h1>
          <p className="muted" style={{ marginBottom: 24 }}>
            Use your work email to continue.
          </p>

          <form className="stack" onSubmit={submit} noValidate>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
            <Input label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="field">
              <label htmlFor="pw">Password</label>
              <div className="pw-wrap">
                <input
                  id="pw"
                  className="input"
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <Button type="submit" loading={busy} style={{ height: 42 }}>
              Log in
            </Button>
          </form>

          <div className="demo-accounts">
            <div className="small muted">Try a demo account</div>
            {DEMO.map((d) => (
              <button
                key={d.email}
                type="button"
                onClick={() => {
                  setEmail(d.email);
                  setPassword(d.password);
                  setError('');
                }}
              >
                <Avatar name={d.name} size={32} />
                <span style={{ flex: 1 }}>
                  <b style={{ display: 'block' }}>{d.name}</b>
                  <span className="muted small">{ROLE_LABELS[d.role]}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
