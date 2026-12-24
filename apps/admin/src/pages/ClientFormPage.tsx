import { useEffect, useState } from 'react';
import { getClientRecord } from '../lib/clients';
import type { ClientRecord } from '../types';
import { ClientForm } from '../components/ClientForm';

interface ClientFormPageProps {
  clientId?: string;
  onCancel: () => void;
}

export function ClientFormPage({ clientId, onCancel }: ClientFormPageProps) {
  const [client, setClient] = useState<ClientRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(clientId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!clientId) {
      setLoading(false);
      return;
    }
    let active = true;
    getClientRecord(clientId)
      .then((record) => {
        if (active) setClient(record);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : 'Chargement impossible.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [clientId]);

  if (loading) return <div className="page loading-page">Chargement du client…</div>;
  if (error) {
    return (
      <div className="page">
        <div className="alert alert-error" role="alert">
          {error}
        </div>
        <button className="button button-secondary" type="button" onClick={onCancel}>
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  return <ClientForm initialClient={client} onCancel={onCancel} />;
}
