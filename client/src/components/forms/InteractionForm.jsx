import { useState } from 'react';
import { Phone, Users, Mail, StickyNote } from 'lucide-react';
import Input, { Textarea } from '../common/Input';
import Button from '../common/Button';
import { INTERACTION_TYPES } from '../../utils/constants';
import { todayISO } from '../../utils/formatDate';

export const TYPE_ICON = { Call: Phone, Meeting: Users, Email: Mail, Note: StickyNote };

export default function InteractionForm({ onSubmit, submitting }) {
  const blank = { type: 'Call', summary: '', date: todayISO(), followUpDate: '' };
  const [v, setV] = useState(blank);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!v.summary.trim()) return setError('Write a short summary of what was discussed.');
    if (v.followUpDate && v.followUpDate < v.date) return setError('The follow-up date cannot be before the interaction date.');
    setError('');
    const ok = await onSubmit(v);
    if (ok) setV({ ...blank, date: todayISO() });
  };

  return (
    <form className="composer" onSubmit={submit} noValidate>
      <div className="seg" role="group" aria-label="Interaction type" style={{ justifySelf: 'start' }}>
        {INTERACTION_TYPES.map((t) => {
          const Icon = TYPE_ICON[t];
          return (
            <button type="button" key={t} aria-pressed={v.type === t} onClick={() => setV({ ...v, type: t })}>
              <Icon size={15} /> {t}
            </button>
          );
        })}
      </div>
      <Textarea
        aria-label="Summary"
        placeholder="What was discussed? What did the client ask for?"
        value={v.summary}
        onChange={(e) => setV({ ...v, summary: e.target.value })}
        error={error}
      />
      <div className="two">
        <Input label="Date" type="date" value={v.date} max={todayISO()} onChange={(e) => setV({ ...v, date: e.target.value })} />
        <Input
          label="Follow up on"
          type="date"
          hint="Optional. It shows up on your dashboard."
          value={v.followUpDate}
          onChange={(e) => setV({ ...v, followUpDate: e.target.value })}
        />
      </div>
      <div style={{ justifySelf: 'end' }}>
        <Button type="submit" loading={submitting}>
          Log interaction
        </Button>
      </div>
    </form>
  );
}
