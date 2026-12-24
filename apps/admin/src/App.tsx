import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { useAuth } from './hooks/useAuth';
import { AppShell } from './components/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { ClientFormPage } from './pages/ClientFormPage';
import { LoginPage } from './pages/LoginPage';

type Route = { name: 'dashboard' } | { name: 'create' } | { name: 'edit'; clientId: string };

function parseRoute(): Route {
  const path = window.location.hash.slice(1) || '/';
  if (path === '/clients/new') return { name: 'create' };
  if (path.startsWith('/clients/')) {
    const clientId = decodeURIComponent(path.slice('/clients/'.length));
    if (clientId) return { name: 'edit', clientId };
  }
  return { name: 'dashboard' };
}

export function App() {
  const { session, loading, signIn, signOut } = useAuth();
  const [route, setRoute] = useState<Route>(parseRoute);

  useEffect(() => {
    const updateRoute = () => setRoute(parseRoute());
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  function navigate(hash: string) {
    window.location.hash = hash;
  }

  if (loading) return <div className="loading-page">Chargement…</div>;
  if (!session) return <LoginPage configured={Boolean(supabase)} onSignIn={signIn} />;

  return (
    <AppShell onSignOut={signOut}>
      {route.name === 'dashboard' && <DashboardPage onNavigate={navigate} />}
      {route.name === 'create' && <ClientFormPage onCancel={() => navigate('/')} />}
      {route.name === 'edit' && <ClientFormPage clientId={route.clientId} onCancel={() => navigate('/')} />}
    </AppShell>
  );
}
