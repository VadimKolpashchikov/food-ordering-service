import routes from '@/router/routes';
import { Navigate, Outlet } from 'react-router';

export function RequiredAuth() {
  const jwt = localStorage.getItem('jwt');

  if (!jwt) {
    return <Navigate to={routes.login.path} replace />;
  }

  return <Outlet />;
}
