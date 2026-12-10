import { useState } from 'react';
import Input, { Select } from '../common/Input';
import Button from '../common/Button';
import { INDUSTRIES } from '../../utils/constants';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function OrganizationForm({ initial, onSubmit, onCancel, submitting, error }) {
  const [v, setV] = useState({
    name: '',
    industry: '',
    city: '',
    address: '',
    website: '',
    phone: '',
    email: '',
    ...initial,
  });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!v.name.trim()) err.name = 'Enter the organization’s name.';
    if (!v.industry) err.industry = 'Choose an industry.';
    if (v.email && !EMAIL.test(v.email)) err.email = 'Enter a valid email, like info@company.com.';
    if (v.website && !/^https?:\/\//i.test(v.website)) err.website = 'Start the website with http:// or https://';
    setErrors(err);
    if (Object.keys(err).length === 0) onSubmit(v);
  };

  return (
    <form onSubmit={submit} noValidate className="stack">
      {error && <div className="form-error">{error}</div>}
      <div className="form-grid">
        <Input className="full" label="Organization name" value={v.name} onChange={set('name')} error={errors.name} placeholder="e.g. Padma Textiles Ltd" />
        <Select label="Industry" value={v.industry} onChange={set('industry')} error={errors.industry} placeholder="Select industry" options={INDUSTRIES} />
        <Input label="City" value={v.city} onChange={set('city')} placeholder="e.g. Dhaka" />
        <Input className="full" label="Address" value={v.address} onChange={set('address')} />
        <Input label="Website" value={v.website} onChange={set('website')} error={errors.website} placeholder="https://" />
        <Input label="Phone" value={v.phone} onChange={set('phone')} />
        <Input className="full" label="Email" type="email" value={v.email} onChange={set('email')} error={errors.email} />
      </div>
      <div className="form-actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          Save organization
        </Button>
      </div>
    </form>
  );
}
