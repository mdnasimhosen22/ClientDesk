import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Moon, Plus, Search, Sun } from 'lucide-react';
import useTheme from '../../hooks/useTheme';
import useDebounce from '../../hooks/useDebounce';
import useAuth from '../../hooks/useAuth';
import { listClients } from '../../api/client.api';
import Avatar from '../common/Avatar';
import Button from '../common/Button';

function GlobalSearch() {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState([]);
  const q = useDebounce(text.trim().toLowerCase(), 200);
  const box = useRef(null);

  useEffect(() => {
    if (!q) return setResults([]);
    let alive = true;
    listClients().then((all) => {
      if (!alive) return;
      setResults(
        all
          .filter((c) => [c.name, c.orgName, c.email, c.phone].some((v) => (v || '').toLowerCase().includes(q)))
          .slice(0, 6)
      );
    });
    return () => {
      alive = false;
    };
  }, [q]);

  useEffect(() => {
    const close = (e) => !box.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const go = (id) => {
    setOpen(false);
    setText('');
    navigate(`/clients/${id}`);
  };

  return (
    <div className="gsearch" ref={box}>
      <Search size={16} />
      <input
        className="input"
        placeholder="Find a client by name, company, email or phone"
        aria-label="Find a client"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      />
      {open && q && (
        <div className="gsearch-results">
          {results.length === 0 ? (
            <div className="gsearch-empty">No clients match “{text}”.</div>
          ) : (
            results.map((c) => (
              <button key={c.id} onClick={() => go(c.id)}>
                <Avatar name={c.name} size={30} />
                <span style={{ minWidth: 0 }}>
                  <b style={{ display: 'block' }} className="truncate">
                    {c.name}
                  </b>
                  <span className="muted small">{c.orgName}</span>
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default function Navbar({ onMenu }) {
  const { theme, toggle } = useTheme();
  const { can } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <Button variant="ghost" iconOnly className="menu-btn" onClick={onMenu} aria-label="Open menu">
        <Menu size={20} />
      </Button>
      <GlobalSearch />
      <div className="spacer" />
      <Button variant="ghost" iconOnly onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </Button>
      {can('client:create') && (
        <Button icon={Plus} onClick={() => navigate('/clients/new')} className="hide-sm">
          Add client
        </Button>
      )}
    </header>
  );
}
