import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../components/layout/MainLayout';
import Login from '../pages/auth/Login';
import Dashboard from '../pages/dashboard/Dashboard';
import OrganizationList from '../pages/organizations/OrganizationList';
import OrganizationDetails from '../pages/organizations/OrganizationDetails';
import ClientList from '../pages/clients/ClientList';
import ClientDetails from '../pages/clients/ClientDetails';
import ClientAddEdit from '../pages/clients/ClientAddEdit';
import TaskList from '../pages/tasks/TaskList';
import UserManagement from '../pages/settings/UserManagement';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="organizations" element={<OrganizationList />} />
          <Route path="organizations/:id" element={<OrganizationDetails />} />
          <Route path="clients" element={<ClientList />} />
          <Route path="clients/:id" element={<ClientDetails />} />
          <Route path="tasks" element={<TaskList />} />

          <Route element={<ProtectedRoute action="client:create" />}>
            <Route path="clients/new" element={<ClientAddEdit />} />
            <Route path="clients/:id/edit" element={<ClientAddEdit />} />
          </Route>

          <Route element={<ProtectedRoute action="users:manage" />}>
            <Route path="settings/users" element={<UserManagement />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}
