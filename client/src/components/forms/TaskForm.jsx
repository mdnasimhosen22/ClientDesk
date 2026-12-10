import { useState } from 'react';
import Input, { Select } from '../common/Input';
import Button from '../common/Button';
import { PRIORITIES } from '../../utils/constants';
import { daysFromNow } from '../../utils/formatDate';

export default function TaskForm({ initial, clients, fixedClientId, users, canAssign, onSubmit, onCancel, submitting, error }) {
  const [v, setV] = useState({
    title: '',
    clientId: fixedClientId || '',
    assigneeId: '',
    dueDate: daysFromNow(2),
    priority: 'Medium',
    ...initial,
  });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!v.title.trim()) err.title = 'Describe what needs to be done.';
    if (!v.clientId) err.clientId = 'Choose the client this task is for.';
    if (!v.dueDate) err.dueDate = 'Pick a due date.';
    setErrors(err);
    if (Object.keys(err).length === 0) onSubmit(v);
  };

  return (
    <form onSubmit={submit} noValidate className="stack">
      {error && <div className="form-error">{error}</div>}
      <div className="form-grid">
        <Input className="full" label="Task" value={v.title} onChange={set('title')} error={errors.title} placeholder="e.g. Send revised pricing sheet" />
        {!fixedClientId && (
          <Select
            className="full"
            label="Client"
            value={v.clientId}
            onChange={set('clientId')}
            error={errors.clientId}
            placeholder="Select client"
            options={(clients || []).map((c) => ({ value: c.id, label: `${c.name} — ${c.orgName}` }))}
          />
        )}
        <Input label="Due date" type="date" value={v.dueDate} onChange={set('dueDate')} error={errors.dueDate} />
        <Select label="Priority" value={v.priority} onChange={set('priority')} options={PRIORITIES} />
        {canAssign && users && (
          <Select
            className="full"
            label="Assigned to"
            value={v.assigneeId}
            onChange={set('assigneeId')}
            placeholder="Me"
            options={users.filter((u) => u.status === 'Active').map((u) => ({ value: u.id, label: u.name }))}
          />
        )}
      </div>
      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          Save task
        </Button>
      </div>
    </form>
  );
}
