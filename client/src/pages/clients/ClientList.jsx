import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { listClients } from '../../api/client.api';
import { listOrganizations } from '../../api/organization.api';
import Loader, { ErrorState } from '../../components/common/Loader';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Table from '../../components/common/Table';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { Select } from '../../components/common/Input';
import { CLIENT_STATUSES } from '../../utils/constants';
import { isOverdue, isToday, relativeDay } from '../../utils/formatDate';

export default function ClientList() {
  const navigate = useNavigate();
  const { can, user } = useAuth();
  const { data, error, reload } = useFetch(async () => {
    const [clients, orgs] = await Promise.all([listClients(), listOrganizations()]);
    return { clients, orgs };
  }, []);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [orgId, setOrgId] = useState('');

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (data?.clients || []).filter(
      (c) =>
        (!status || c.status === status) &&
        (!orgId || c.orgId === orgId) &&
        (!s || [c.name, c.orgName, c.email, c.phone, c.designation].some((v) => (v || '').toLowerCase().includes(s)))
    );
  }, [data, q, status, orgId]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loader />;

  const columns = [
    {
      key: 'name',
      header: 'Client',
      render: (c) => (
        <div className="cell-main">
          <Avatar name={c.name} size={36} />
          <div style={{ minWidth: 0 }}>
            <b>{c.name}</b>
            <span>{c.designation || '—'}</span>
          </div>
        </div>
      ),
    },
    { key: 'orgName', header: 'Organization' },
    { key: 'status', header: 'Status', render: (c) => <StatusBadge value={c.status} /> },
    { key: 'ownerName', header: 'Owner', className: 'hide-sm' },
    { key: 'lastContact', header: 'Last contact', className: 'hide-sm', render: (c) => (c.lastContact ? relativeDay(c.lastContact) : '—') },
    {
      key: 'nextFollowUp',
      header: 'Next follow-up',
      render: (c) =>
        c.nextFollowUp ? (
          <span className={isOverdue(c.nextFollowUp) ? 'due-overdue' : isToday(c.nextFollowUp) ? 'due-today' : ''}>{relativeDay(c.nextFollowUp)}</span>
        ) : (
          <span className="muted">—</span>
        ),
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Clients</h1>
          <p>{user.role === 'staff' ? 'The clients you are responsible for.' : 'Everyone your team works with.'}</p>
        </div>
        {can('client:create') && (
          <Button icon={Plus} onClick={() => navigate('/clients/new')}>
            Add client
          </Button>
        )}
      </div>

      <div className="toolbar">
        <SearchBar value={q} onChange={setQ} placeholder="Search by name, company, email or phone" />
        <Select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} placeholder="All statuses" options={CLIENT_STATUSES} />
        <Select
          aria-label="Filter by organization"
          value={orgId}
          onChange={(e) => setOrgId(e.target.value)}
          placeholder="All organizations"
          options={data.orgs.map((o) => ({ value: o.id, label: o.name }))}
        />
        <span className="muted small">{rows.length} clients</span>
      </div>

      <div className="panel">
        <Table
          columns={columns}
          rows={rows}
          onRowClick={(c) => navigate(`/clients/${c.id}`)}
          empty={
            <EmptyState
              title={data.clients.length === 0 ? 'No clients yet' : 'No clients match'}
              message={data.clients.length === 0 ? 'Clients assigned to you will appear here.' : 'Try a different search, or clear the filters.'}
              action={
                data.clients.length > 0 && (
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setStatus('');
                      setOrgId('');
                    }}
                  >
                    Clear filters
                  </Button>
                )
              }
            />
          }
        />
      </div>
    </>
  );
}
