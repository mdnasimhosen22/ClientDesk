import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { createUser, deleteUser, listUsers, updateUser } from '../../api/user.api';
import Loader, { ErrorState } from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Modal, { ConfirmDialog } from '../../components/common/Modal';
import Table from '../../components/common/Table';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import Input, { Select } from '../../components/common/Input';
import { ROLES, ROLE_LABELS } from '../../utils/constants';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function UserForm({ initial, onSubmit, onCancel, submitting, error }) {
  const isEdit = !!initial?.id;
  const [v, setV] = useState({ name: '', email: '', role: 'staff', status: 'Active', password: '', ...initial });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!v.name.trim()) err.name = 'Enter the person’s name.';
    if (!EMAIL.test(v.email)) err.email = 'Enter a valid email, like name@company.com.';
    if (!isEdit && v.password.length < 6) err.password = 'Use at least 6 characters.';
    if (isEdit && v.password && v.password.length < 6) err.password = 'Use at least 6 characters, or leave it blank.';
    setErrors(err);
    if (Object.keys(err).length === 0) onSubmit(v);
  };

  return (
    <form className="stack" onSubmit={submit} noValidate>
      {error && <div className="form-error">{error}</div>}
      <div className="form-grid">
        <Input className="full" label="Full name" value={v.name} onChange={set('name')} error={errors.name} />
        <Input className="full" label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
        <Select label="Role" value={v.role} onChange={set('role')} options={ROLES.map((r) => ({ value: r, label: ROLE_LABELS[r] }))} />
        <Select label="Status" value={v.status} onChange={set('status')} options={['Active', 'Inactive']} />
        <Input
          className="full"
          label={isEdit ? 'New password' : 'Password'}
          type="password"
          autoComplete="new-password"
          value={v.password}
          onChange={set('password')}
          error={errors.password}
          hint={isEdit ? 'Leave blank to keep the current password.' : 'The person can use this to log in right away.'}
        />
      </div>
      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          {isEdit ? 'Save changes' : 'Add user'}
        </Button>
      </div>
    </form>
  );
}

export default function UserManagement() {
  const toast = useToast();
  const { user: me } = useAuth();
  const { data, error, reload } = useFetch(listUsers, []);
  const [form, setForm] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loader />;

  const save = async (v) => {
    setBusy(true);
    setFormError('');
    try {
      if (v.id) await updateUser(v.id, v);
      else await createUser(v);
      toast.success(v.id ? 'User updated' : 'User added');
      setForm(null);
      reload();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await deleteUser(confirm.id);
      toast.success('User deleted');
      setConfirm(null);
      reload();
    } catch (e) {
      toast.error(e.message);
      setConfirm(null);
    } finally {
      setBusy(false);
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      render: (u) => (
        <div className="cell-main">
          <Avatar name={u.name} size={36} />
          <div style={{ minWidth: 0 }}>
            <b>
              {u.name} {u.id === me.id && <span className="muted small">(you)</span>}
            </b>
            <span>{u.email}</span>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role', render: (u) => <StatusBadge value={u.role} label={ROLE_LABELS[u.role]} /> },
    { key: 'status', header: 'Status', render: (u) => <StatusBadge value={u.status} /> },
    { key: 'clientCount', header: 'Clients', className: 'hide-sm' },
    { key: 'openTasks', header: 'Open tasks', className: 'hide-sm' },
    {
      key: 'actions',
      header: '',
      className: 'actions',
      render: (u) => (
        <>
          <button
            className="btn btn-ghost btn-icon btn-sm"
            aria-label={`Edit ${u.name}`}
            onClick={() => {
              setFormError('');
              setForm(u);
            }}
          >
            <Pencil size={15} />
          </button>
          <button
            className="btn btn-ghost btn-icon btn-sm"
            aria-label={`Delete ${u.name}`}
            disabled={u.id === me.id}
            title={u.id === me.id ? 'You cannot delete your own account' : ''}
            onClick={() => setConfirm(u)}
          >
            <Trash2 size={15} />
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Choose who can log in and what they can do.</p>
        </div>
        <Button
          icon={Plus}
          onClick={() => {
            setFormError('');
            setForm({});
          }}
        >
          Add user
        </Button>
      </div>

      <div className="panel">
        <Table columns={columns} rows={data} />
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <div className="panel-head">
          <h2>What each role can do</h2>
        </div>
        <div className="panel-body info-list">
          <div>
            <span className="k">Admin</span>
            <span className="v">Everything, including managing users and deleting clients and organizations.</span>
          </div>
          <div>
            <span className="k">Manager</span>
            <span className="v">Add and edit organizations and clients, assign work, and delete tasks and interactions.</span>
          </div>
          <div>
            <span className="k">Staff</span>
            <span className="v">See their own clients, log interactions, upload documents and work on their tasks.</span>
          </div>
        </div>
      </div>

      {form && (
        <Modal title={form.id ? 'Edit user' : 'Add user'} onClose={() => setForm(null)}>
          <UserForm initial={form.id ? form : undefined} onSubmit={save} onCancel={() => setForm(null)} submitting={busy} error={formError} />
        </Modal>
      )}
      {confirm && (
        <ConfirmDialog
          title="Delete user?"
          message={`${confirm.name} will lose access immediately. If they still own clients or tasks, reassign them first.`}
          onConfirm={remove}
          onClose={() => setConfirm(null)}
          loading={busy}
        />
      )}
    </>
  );
}
