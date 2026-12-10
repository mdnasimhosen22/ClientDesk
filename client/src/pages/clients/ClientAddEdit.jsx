import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { createClient, getClient, updateClient } from '../../api/client.api';
import { listOrganizations } from '../../api/organization.api';
import { listUsers } from '../../api/user.api';
import Loader, { ErrorState } from '../../components/common/Loader';
import ClientForm from '../../components/forms/ClientForm';

export default function ClientAddEdit() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { can } = useAuth();
  const isEdit = !!id;
  const canAssign = can('client:assign');

  const { data, error, reload } = useFetch(async () => {
    const [organizations, users, client] = await Promise.all([
      listOrganizations(),
      canAssign ? listUsers() : Promise.resolve(null),
      isEdit ? getClient(id) : Promise.resolve(null),
    ]);
    return { organizations, users, client };
  }, [id]);

  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loader />;

  const submit = async (values) => {
    setBusy(true);
    setFormError('');
    try {
      const payload = {
        name: values.name,
        orgId: values.orgId,
        designation: values.designation,
        email: values.email,
        phone: values.phone,
        status: values.status,
        ownerId: values.ownerId || undefined,
      };
      const saved = isEdit ? await updateClient(id, { ...payload, ownerId: payload.ownerId || data.client.ownerId }) : await createClient(payload);
      toast.success(isEdit ? 'Client updated' : 'Client added');
      navigate(`/clients/${saved.id}`, { replace: true });
    } catch (e) {
      setFormError(e.message);
      setBusy(false);
    }
  };

  const initial = isEdit ? data.client : { orgId: params.get('org') || '' };

  return (
    <div style={{ maxWidth: 760 }}>
      <Link to={isEdit ? `/clients/${id}` : '/clients'} className="back-link">
        <ArrowLeft size={16} /> {isEdit ? 'Back to client' : 'Clients'}
      </Link>
      <div className="page-header">
        <div>
          <h1>{isEdit ? `Edit ${data.client.name}` : 'Add client'}</h1>
          <p>{isEdit ? 'Update contact details or change the client’s status.' : 'Add the person you work with, and the organization they belong to.'}</p>
        </div>
      </div>
      <div className="panel">
        <div className="panel-body">
          <ClientForm
            initial={initial}
            organizations={data.organizations}
            users={data.users}
            canAssign={canAssign}
            onSubmit={submit}
            onCancel={() => navigate(-1)}
            submitting={busy}
            error={formError}
          />
        </div>
      </div>
    </div>
  );
}
