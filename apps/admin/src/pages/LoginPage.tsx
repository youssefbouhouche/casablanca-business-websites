import { useState, type SyntheticEvent } from 'react';

interface LoginPageProps {
  configured: boolean;
  onSignIn: (email: string, password: string) => Promise<string | null>;
}

export function LoginPage({ configured, onSignIn }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    const signInError = await onSignIn(email, password);
    setSubmitting(false);
    setError(signInError);
  }

  return (
    <div className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="brand brand-large">
          <span className="brand-mark">CB</span>
          <span>Casablanca Admin</span>
        </div>
        <h1 id="login-title">Administration privée</h1>
        <p className="muted">Connectez-vous avec le compte administrateur configuré dans Supabase.</p>
        {!configured && (
          <div className="alert alert-error" role="alert">
            Supabase n’est pas configuré. Ajoutez les variables <code>VITE_SUPABASE_URL</code> et{' '}
            <code>VITE_SUPABASE_ANON_KEY</code>.
          </div>
        )}
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Adresse e-mail
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={!configured || submitting}
            />
          </label>
          <label>
            Mot de passe
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              disabled={!configured || submitting}
            />
          </label>
          {error && (
            <div className="alert alert-error" role="alert">
              {error}
            </div>
          )}
          <button className="button button-primary" type="submit" disabled={!configured || submitting}>
            {submitting ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </section>
    </div>
  );
}
