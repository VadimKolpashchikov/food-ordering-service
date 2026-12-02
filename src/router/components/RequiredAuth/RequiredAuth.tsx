import routes from '@/router/routes';
import { useAppStore } from '@/store/store';
import { Navigate, Outlet } from 'react-router';

export function RequiredAuth() {
  const jwt = useAppStore((state) => state.user.jwt);

  if (!jwt) {
    return <Navigate to={routes.login.path} replace />;
  }

  return <Outlet />;
}
