import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Plus, Trash2 } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { deleteOrganization, getOrganization, updateOrganization } from '../../api/organization.api';
import Loader, { ErrorState } from '../../components/common/Loader';
import Button from '../../components/common/Button';
import Modal, { ConfirmDialog } from '../../components/common/Modal';
import Table from '../../components/common/Table';
import Avatar from '../../components/common/Avatar';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import OrganizationForm from '../../components/forms/OrganizationForm';
import { formatDate } from '../../utils/formatDate';

export default function OrganizationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { can } = useAuth();
  const { data: org, error, reload } = useFetch(() => getOrganization(id), [id]);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!org) return <Loader />;

  const save = async (values) => {
    setBusy(true);
    setFormError('');
    try {
      await updateOrganization(id, values);
      toast.success('Organization updated');
      setEditing(false);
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
      await deleteOrganization(id);
      toast.success('Organization deleted');
      navigate('/organizations', { replace: true });
    } catch (e) {
      toast.error(e.message);
      setDeleting(false);
      setBusy(false);
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Client',
      render: (c) => (
        <div className="cell-main">
          <Avatar name={c.name} size={34} />
          <div>
            <b>{c.name}</b>
            <span>{c.designation || '—'}</span>
          </div>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (c) => <StatusBadge value={c.status} /> },
    { key: 'ownerName', header: 'Owner', className: 'hide-sm' },
  ];

  return (
    <>
      <Link to="/organizations" className="back-link">
        <ArrowLeft size={16} /> Organizations
      </Link>

      <div className="detail-head">
        <Avatar name={org.name} size={56} />
        <div className="titles">
          <h1>{org.name}</h1>
          <div className="row">
            <span className="badge plain">{org.industry}</span>
            {org.city && <span className="muted">{org.city}</span>}
          </div>
        </div>
        <div className="row">
          {can('org:edit') && (
            <Button variant="secondary" icon={Pencil} onClick={() => setEditing(true)}>
              Edit
            </Button>
          )}
          {can('org:delete') && (
            <Button variant="danger-ghost" icon={Trash2} onClick={() => setDeleting(true)}>
              Delete
            </Button>
          )}
        </div>
      </div>

      <div className="detail-grid">
        <section className="panel">
          <div className="panel-head">
            <h2>Clients ({org.clients.length})</h2>
            {can('client:create') && (
              <Button size="sm" icon={Plus} onClick={() => navigate(`/clients/new?org=${org.id}`)}>
                Add client
              </Button>
            )}
          </div>
          <Table
            columns={columns}
            rows={org.clients}
            onRowClick={(c) => navigate(`/clients/${c.id}`)}
            empty={<EmptyState title="No clients yet" message="Clients you add for this organization will appear here." />}
          />
        </section>

        <aside className="panel">
          <div className="panel-head">
            <h2>Details</h2>
          </div>
          <div className="panel-body info-list">
            <div>
              <span className="k">Email</span>
              <span className="v">{org.email ? <a href={`mailto:${org.email}`}>{org.email}</a> : '—'}</span>
            </div>
            <div>
              <span className="k">Phone</span>
              <span className="v">{org.phone ? <a href={`tel:${org.phone.replace(/\s/g, '')}`}>{org.phone}</a> : '—'}</span>
            </div>
            <div>
              <span className="k">Website</span>
              <span className="v">
                {org.website ? (
                  <a href={org.website} target="_blank" rel="noreferrer">
                    {org.website.replace(/^https?:\/\//, '')}
                  </a>
                ) : (
                  '—'
                )}
              </span>
            </div>
            <div>
              <span className="k">Address</span>
              <span className="v">{org.address || '—'}</span>
            </div>
            <div>
              <span className="k">Added</span>
              <span className="v">{formatDate(org.createdAt)}</span>
            </div>
          </div>
        </aside>
      </div>

      {editing && (
        <Modal title="Edit organization" onClose={() => setEditing(false)}>
          <OrganizationForm initial={org} onSubmit={save} onCancel={() => setEditing(false)} submitting={busy} error={formError} />
        </Modal>
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete organization?"
          message={`“${org.name}” will be removed permanently. This only works if it has no clients.`}
          onConfirm={remove}
          onClose={() => setDeleting(false)}
          loading={busy}
        />
      )}
    </>
  );
}
