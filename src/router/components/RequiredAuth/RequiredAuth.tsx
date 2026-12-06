import Loader from '@/components/Loader/Loader';
import routes from '@/router/routes';
import { useAppStore } from '@/store/hooks';
import { Navigate, Outlet } from 'react-router';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import ColumnPageLayout from '../layouts/ColumnPageLayout/ColumnPageLayout';

export function RequiredAuth() {
  const {
    jwt, loading, error,
  } = useAppStore((state) => state.user);

  if (!jwt) {
    return <Navigate to={routes.login.path} replace />;
  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ColumnPageLayout><ErrorMessage error={error} /></ColumnPageLayout>;
  }

  return <Outlet />;
}
