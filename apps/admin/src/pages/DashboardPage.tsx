import { useEffect, useMemo, useState } from 'react';
import { templateRegistry } from '~/config/template-registry';
import { getClientRecords } from '../lib/clients';
import { categoryLabels, categoryOptions } from '../lib/categories';
import type { ClientRecord } from '../types';

interface DashboardPageProps {
  onNavigate: (hash: string) => void;
}

const statusLabels: Record<ClientRecord['status'], string> = {
  draft: 'Brouillon',
  concept: 'Concept',
  demo: 'Démo',
  approved: 'Approuvé',
  published: 'Publié',
};

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadClients() {
    setLoading(true);
    setError(null);
    try {
      setClients(await getClientRecords());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Chargement impossible.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadClients();
  }, []);

  const categoryCounts = useMemo(
    () =>
      categoryOptions.map((category) => ({
        category,
        count: clients.filter((client) => client.category === category).length,
      })),
    [clients]
  );

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Administration</p>
          <h1>Tableau de bord</h1>
          <p className="muted">Créez et gérez les configurations des sites clients.</p>
        </div>
        <button className="button button-primary" type="button" onClick={() => onNavigate('/clients/new')}>
          ＋ Créer un site
        </button>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
          <button className="text-button" type="button" onClick={() => void loadClients()}>
            Réessayer
          </button>
        </div>
      )}

      <section className="stat-grid" aria-label="Résumé des clients">
        <article className="stat-card stat-card-primary">
          <span className="stat-label">Total clients</span>
          <strong>{loading ? '—' : clients.length}</strong>
          <span>Configurations enregistrées</span>
        </article>
        {categoryCounts.map(({ category, count }) => (
          <article className="stat-card" key={category}>
            <span className="stat-label">{categoryLabels[category]}</span>
            <strong>{loading ? '—' : count}</strong>
            <span>Client{count > 1 ? 's' : ''}</span>
          </article>
        ))}
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Clients</h2>
            <p className="muted">Les configurations sont enregistrées dans Supabase.</p>
          </div>
          {!loading && clients.length > 0 && <span className="count-pill">{clients.length}</span>}
        </div>

        {loading ? (
          <div className="empty-state">Chargement des clients…</div>
        ) : clients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">＋</div>
            <h3>Aucun client pour le moment</h3>
            <p>Créez la première configuration de site client.</p>
            <button className="button button-primary" type="button" onClick={() => onNavigate('/clients/new')}>
              Créer un site
            </button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Catégorie</th>
                  <th>Template</th>
                  <th>Dernière modification</th>
                  <th>Statut</th>
                  <th>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td>
                      <strong>{client.config.businessName.fr}</strong>
                      <span className="table-secondary">{client.slug}</span>
                    </td>
                    <td>{categoryLabels[client.category]}</td>
                    <td>{templateRegistry[client.config.template.id].name}</td>
                    <td>{new Date(client.updated_at).toLocaleDateString('fr-FR')}</td>
                    <td>
                      <span className={`status status-${client.status}`}>{statusLabels[client.status]}</span>
                    </td>
                    <td>
                      <button
                        className="button button-secondary button-small"
                        type="button"
                        onClick={() => onNavigate(`/clients/${client.id}`)}
                      >
                        Modifier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
