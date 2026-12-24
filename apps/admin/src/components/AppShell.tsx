import type { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  onSignOut: () => Promise<void>;
}

export function AppShell({ children, onSignOut }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <span className="brand-mark">CB</span>
            <span>Casablanca Admin</span>
          </div>
          <nav className="sidebar-nav" aria-label="Navigation principale">
            <a href="#/" className="nav-link active">
              <span aria-hidden="true">▦</span>
              Tableau de bord
            </a>
            <a href="#/clients/new" className="nav-link">
              <span aria-hidden="true">＋</span>
              Nouveau client
            </a>
          </nav>
        </div>
        <button className="button button-ghost sidebar-signout" type="button" onClick={() => void onSignOut()}>
          Se déconnecter
        </button>
      </aside>
      <main className="main-panel">{children}</main>
    </div>
  );
}
