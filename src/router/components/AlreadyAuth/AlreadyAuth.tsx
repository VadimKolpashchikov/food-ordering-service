import routes from '@/router/routes';
import { useAppStore } from '@/store/hooks';
import { Navigate, Outlet } from 'react-router';

export function AlreadyAuth() {
  const jwt = useAppStore((state) => state.user.jwt);

  if (jwt) {
    return <Navigate to={routes.main.path} replace />;
  }

  return <Outlet />;
}
