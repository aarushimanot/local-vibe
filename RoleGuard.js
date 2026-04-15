import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';

/**
 * RoleGuard – wraps a page and redirects if not authenticated or wrong role.
 * Usage: export default RoleGuard(MyPage, ['admin'])
 */
export default function RoleGuard(WrappedComponent, allowedRoles = []) {
  const GuardedComponent = (props) => {
    const { isAuth, role, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (loading) return;
      if (!isAuth) {
        router.replace(`/login?redirect=${router.asPath}`);
        return;
      }
      if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
        // Redirect to the right dashboard based on their actual role
        if (role === 'admin') router.replace('/admin/dashboard');
        else if (role === 'organiser') router.replace('/organiser/dashboard');
        else router.replace('/');
      }
    }, [isAuth, role, loading, router]);

    if (loading || !isAuth) return null;
    if (allowedRoles.length > 0 && !allowedRoles.includes(role)) return null;

    return <WrappedComponent {...props} />;
  };

  GuardedComponent.displayName = `RoleGuard(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;
  return GuardedComponent;
}
