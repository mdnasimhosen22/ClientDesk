import { useState } from 'react';
import Input, { Select } from '../common/Input';
import Button from '../common/Button';
import { CLIENT_STATUSES } from '../../utils/constants';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s-]{6,}$/;

export default function ClientForm({ initial, organizations, users, canAssign, onSubmit, onCancel, submitting, error }) {
  const [v, setV] = useState({
    name: '',
    orgId: '',
    designation: '',
    email: '',
    phone: '',
    status: 'Potential',
    ownerId: '',
    ...initial,
  });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!v.name.trim()) err.name = 'Enter the client’s full name.';
    if (!v.orgId) err.orgId = 'Choose the organization this client works for.';
    if (v.email && !EMAIL.test(v.email)) err.email = 'Enter a valid email, like name@company.com.';
    if (v.phone && !PHONE.test(v.phone)) err.phone = 'Enter a valid phone number, like +880 1711 000 000.';
    setErrors(err);
    if (Object.keys(err).length === 0) onSubmit(v);
  };

  return (
    <form onSubmit={submit} noValidate className="stack">
      {error && <div className="form-error">{error}</div>}
      <div className="form-grid">
        <Input label="Full name" value={v.name} onChange={set('name')} error={errors.name} placeholder="e.g. Kamal Hossain" />
        <Select
          label="Organization"
          value={v.orgId}
          onChange={set('orgId')}
          error={errors.orgId}
          placeholder="Select organization"
          options={organizations.map((o) => ({ value: o.id, label: o.name }))}
        />
        <Input label="Designation" value={v.designation} onChange={set('designation')} placeholder="e.g. Procurement Manager" />
        <Select label="Status" value={v.status} onChange={set('status')} options={CLIENT_STATUSES} />
        <Input label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} placeholder="name@company.com" />
        <Input label="Phone" value={v.phone} onChange={set('phone')} error={errors.phone} placeholder="+880 1711 000 000" />
        {canAssign && users && (
          <Select
            className="full"
            label="Account owner"
            hint="The team member responsible for this client."
            value={v.ownerId}
            onChange={set('ownerId')}
            options={users.filter((u) => u.status === 'Active').map((u) => ({ value: u.id, label: u.name }))}
            placeholder="Assign to me"
          />
        )}
      </div>
      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          Save client
        </Button>
      </div>
    </form>
  );
}
