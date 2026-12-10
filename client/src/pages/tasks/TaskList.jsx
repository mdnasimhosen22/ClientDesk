import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { createTask, deleteTask, listTasks, toggleTask, updateTask } from '../../api/task.api';
import { listClients } from '../../api/client.api';
import { listUsers } from '../../api/user.api';
import Loader, { ErrorState } from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Modal, { ConfirmDialog } from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { Select } from '../../components/common/Input';
import TaskForm from '../../components/forms/TaskForm';
import { formatDate, isOverdue, isToday, relativeDay } from '../../utils/formatDate';

const VIEWS = [
  { key: 'open', label: 'Open' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'done', label: 'Done' },
  { key: 'all', label: 'All' },
];

export default function TaskList() {
  const toast = useToast();
  const { user, can } = useAuth();
  const { data, error, reload } = useFetch(async () => {
    const [tasks, clients, users] = await Promise.all([listTasks(), listClients(), can('task:assign') ? listUsers() : Promise.resolve(null)]);
    return { tasks, clients, users };
  }, []);

  const [view, setView] = useState('open');
  const [q, setQ] = useState('');
  const [assignee, setAssignee] = useState('');
  const [form, setForm] = useState(null); // null | {} (new) | task (edit)
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  const counts = useMemo(() => {
    const t = data?.tasks || [];
    return {
      open: t.filter((x) => x.status === 'Pending').length,
      overdue: t.filter((x) => x.status === 'Pending' && isOverdue(x.dueDate)).length,
      done: t.filter((x) => x.status === 'Done').length,
      all: t.length,
    };
  }, [data]);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (data?.tasks || [])
      .filter((t) => {
        if (view === 'open' && t.status !== 'Pending') return false;
        if (view === 'overdue' && !(t.status === 'Pending' && isOverdue(t.dueDate))) return false;
        if (view === 'done' && t.status !== 'Done') return false;
        if (assignee && t.assigneeId !== assignee) return false;
        return !s || [t.title, t.clientName, t.orgName].some((v) => (v || '').toLowerCase().includes(s));
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [data, view, q, assignee]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loader />;

  const canToggle = (t) => can('task:assign') || t.assigneeId === user.id;

  const act = async (fn, msg) => {
    setBusy(true);
    try {
      await fn();
      if (msg) toast.success(msg);
      await reload();
      return true;
    } catch (e) {
      toast.error(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const save = async (v) => {
    setBusy(true);
    setFormError('');
    try {
      if (form.id) await updateTask(form.id, { title: v.title, dueDate: v.dueDate, priority: v.priority, assigneeId: v.assigneeId || form.assigneeId, clientId: v.clientId });
      else await createTask({ ...v, assigneeId: v.assigneeId || undefined });
      toast.success(form.id ? 'Task updated' : 'Task added');
      setForm(null);
      await reload();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Tasks</h1>
          <p>{can('task:assign') ? 'Everything your team owes its clients.' : 'What you owe your clients.'}</p>
        </div>
        {can('task:create') && (
          <Button
            icon={Plus}
            onClick={() => {
              setFormError('');
              setForm({});
            }}
          >
            Add task
          </Button>
        )}
      </div>

      <div className="toolbar">
        <div className="seg" role="group" aria-label="Task view">
          {VIEWS.map((v) => (
            <button key={v.key} aria-pressed={view === v.key} onClick={() => setView(v.key)}>
              {v.label} <span className="muted">{counts[v.key]}</span>
            </button>
          ))}
        </div>
        <SearchBar value={q} onChange={setQ} placeholder="Search tasks or clients" />
        {data.users && (
          <Select
            aria-label="Filter by assignee"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
            placeholder="Everyone"
            options={data.users.map((u) => ({ value: u.id, label: u.name }))}
          />
        )}
      </div>

      <div className="panel">
        {rows.length === 0 ? (
          <EmptyState
            title={view === 'open' ? 'No open tasks' : 'Nothing here'}
            message={view === 'open' ? 'You are all caught up. Add a task when something new comes up.' : 'No tasks match this view and search.'}
          />
        ) : (
          rows.map((t) => (
            <div className={`task-row ${t.status === 'Done' ? 'done' : ''}`} key={t.id}>
              <button
                className="check"
                role="checkbox"
                aria-checked={t.status === 'Done'}
                aria-label={`Mark “${t.title}” as ${t.status === 'Done' ? 'pending' : 'done'}`}
                disabled={!canToggle(t)}
                title={canToggle(t) ? '' : 'Only the assignee or a manager can change this task'}
                onClick={() => act(() => toggleTask(t.id))}
              >
                {t.status === 'Done' && '✓'}
              </button>
              <div className="grow">
                <div className="title" style={{ fontWeight: 600 }}>
                  {t.title}
                </div>
                <div className="small muted">
                  <Link to={`/clients/${t.clientId}`}>{t.clientName}</Link>
                  {t.orgName && ` · ${t.orgName}`}
                </div>
              </div>
              <span className={`small hide-sm ${t.status === 'Pending' && isOverdue(t.dueDate) ? 'due-overdue' : t.status === 'Pending' && isToday(t.dueDate) ? 'due-today' : 'muted'}`}>
                {t.status === 'Done' ? formatDate(t.dueDate) : relativeDay(t.dueDate)}
              </span>
              <StatusBadge value={t.priority} dot={false} />
              <span title={t.assigneeName} className="hide-sm">
                <Avatar name={t.assigneeName} size={28} />
              </span>
              {canToggle(t) && (
                <button
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Edit task"
                  onClick={() => {
                    setFormError('');
                    setForm(t);
                  }}
                >
                  <Pencil size={15} />
                </button>
              )}
              {can('task:delete') && (
                <button
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Delete task"
                  onClick={() =>
                    setConfirm({
                      title: 'Delete this task?',
                      message: `“${t.title}” will be removed.`,
                      action: () => deleteTask(t.id),
                    })
                  }
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {form && (
        <Modal title={form.id ? 'Edit task' : 'Add task'} onClose={() => setForm(null)}>
          <TaskForm
            initial={form.id ? form : undefined}
            clients={data.clients}
            users={data.users}
            canAssign={can('task:assign')}
            onSubmit={save}
            onCancel={() => setForm(null)}
            submitting={busy}
            error={formError}
          />
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog
          title={confirm.title}
          message={confirm.message}
          loading={busy}
          onClose={() => setConfirm(null)}
          onConfirm={async () => {
            const ok = await act(confirm.action, 'Task deleted');
            if (ok) setConfirm(null);
          }}
        />
      )}
    </>
  );
}
