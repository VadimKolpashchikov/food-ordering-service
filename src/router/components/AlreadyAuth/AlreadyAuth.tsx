import routes from '@/router/routes';
import { Navigate, Outlet } from 'react-router';

export function AlreadyAuth() {
  const jwt = localStorage.getItem('jwt');

  if (jwt) {
    return <Navigate to={routes.main.path} replace />;
  }

  return <Outlet />;
}
