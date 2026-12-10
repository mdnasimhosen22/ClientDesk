import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Globe } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { createOrganization, listOrganizations } from '../../api/organization.api';
import Loader, { ErrorState } from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import Table from '../../components/common/Table';
import Avatar from '../../components/common/Avatar';
import EmptyState from '../../components/common/EmptyState';
import { Select } from '../../components/common/Input';
import OrganizationForm from '../../components/forms/OrganizationForm';
import { INDUSTRIES } from '../../utils/constants';

export default function OrganizationList() {
  const navigate = useNavigate();
  const toast = useToast();
  const { can } = useAuth();
  const { data, error, reload } = useFetch(listOrganizations, []);
  const [q, setQ] = useState('');
  const [industry, setIndustry] = useState('');
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (data || []).filter(
      (o) => (!industry || o.industry === industry) && (!s || [o.name, o.city, o.industry].some((v) => (v || '').toLowerCase().includes(s)))
    );
  }, [data, q, industry]);

  const save = async (values) => {
    setBusy(true);
    setFormError('');
    try {
      await createOrganization(values);
      toast.success('Organization added');
      setAdding(false);
      reload();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loader />;

  const columns = [
    {
      key: 'name',
      header: 'Organization',
      render: (o) => (
        <div className="cell-main">
          <Avatar name={o.name} size={36} />
          <div style={{ minWidth: 0 }}>
            <b>{o.name}</b>
            <span>{o.industry}</span>
          </div>
        </div>
      ),
    },
    { key: 'city', header: 'City', render: (o) => o.city || '—' },
    { key: 'clientCount', header: 'Clients', render: (o) => o.clientCount },
    {
      key: 'website',
      header: 'Website',
      className: 'hide-sm',
      render: (o) =>
        o.website ? (
          <a href={o.website} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="row" style={{ gap: 6 }}>
            <Globe size={14} /> {o.website.replace(/^https?:\/\//, '')}
          </a>
        ) : (
          '—'
        ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Organizations</h1>
          <p>The companies your clients work for.</p>
        </div>
        {can('org:create') && (
          <Button icon={Plus} onClick={() => setAdding(true)}>
            Add organization
          </Button>
        )}
      </div>

      <div className="toolbar">
        <SearchBar value={q} onChange={setQ} placeholder="Search by name, city or industry" />
        <Select aria-label="Filter by industry" value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="All industries" options={INDUSTRIES} />
        <span className="muted small">{rows.length} organizations</span>
      </div>

      <div className="panel">
        <Table
          columns={columns}
          rows={rows}
          onRowClick={(o) => navigate(`/organizations/${o.id}`)}
          empty={
            <EmptyState
              title={data.length === 0 ? 'No organizations yet' : 'No organizations match'}
              message={data.length === 0 ? 'Add the first company your team works with.' : 'Try a different search or clear the industry filter.'}
            />
          }
        />
      </div>

      {adding && (
        <Modal title="Add organization" onClose={() => setAdding(false)}>
          <OrganizationForm onSubmit={save} onCancel={() => setAdding(false)} submitting={busy} error={formError} />
        </Modal>
      )}
    </>
  );
}
