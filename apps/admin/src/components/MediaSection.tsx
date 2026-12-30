import { useState, type DragEvent } from 'react';
import { deleteMedia, mediaPublicUrl, uploadMedia } from '../lib/media';
import type { MediaItem, MediaRole } from '../types';

const ROLES: { id: MediaRole; label: string }[] = [
  { id: 'hero', label: 'Hero (page d’accueil)' },
  { id: 'about', label: 'À propos / cabinet' },
  { id: 'gallery', label: 'Galerie' },
  { id: 'team', label: 'Équipe' },
  { id: 'treatment', label: 'Soin' },
  { id: 'logo', label: 'Logo' },
];

interface Props {
  slug: string;
  media: MediaItem[];
  onChange: (media: MediaItem[]) => void;
}

export default function MediaSection({ slug, media, onChange }: Props) {
  const [busy, setBusy] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const sorted = [...media].sort((a, b) => a.order - b.order);
  const missing = [
    ...(!media.some((m) => m.role === 'hero') ? ['image Hero'] : []),
    ...(!media.some((m) => m.role === 'gallery') ? ['au moins une photo de galerie'] : []),
  ];

  async function addFiles(files: FileList | File[], role: MediaRole = 'gallery') {
    if (!slug) {
      setErrors(['Renseignez d’abord le slug du client pour associer les photos.']);
      return;
    }
    const list = [...files];
    setBusy(list.map((f) => f.name));
    const added: MediaItem[] = [];
    const errs: string[] = [];
    for (const file of list) {
      try {
        added.push(await uploadMedia(slug, file, role, media.length + added.length));
      } catch (e) {
        errs.push(e instanceof Error ? e.message : `${file.name}: échec d’envoi.`);
      }
    }
    setBusy([]);
    setErrors(errs);
    if (added.length) onChange([...media, ...added]);
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    void addFiles(event.dataTransfer.files);
  }

  function update(id: string, patch: Partial<MediaItem>) {
    onChange(media.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }

  function move(id: string, delta: number) {
    const gallery = sorted.filter((m) => m.role === 'gallery');
    const index = gallery.findIndex((m) => m.id === id);
    const target = gallery[index + delta];
    if (!target) return;
    const current = gallery[index];
    onChange(
      media.map((m) =>
        m.id === current.id ? { ...m, order: target.order } : m.id === target.id ? { ...m, order: current.order } : m
      )
    );
  }

  async function remove(item: MediaItem) {
    if (!window.confirm(`Supprimer définitivement ${item.path} ?`)) return;
    try {
      await deleteMedia(item.path);
      onChange(media.filter((m) => m.id !== item.id));
    } catch (e) {
      setErrors([e instanceof Error ? e.message : 'Suppression impossible.']);
    }
  }

  async function replace(item: MediaItem, file: File) {
    try {
      const uploaded = await uploadMedia(slug, file, item.role, item.order);
      await deleteMedia(item.path);
      update(item.id, { path: uploaded.path });
    } catch (e) {
      setErrors([e instanceof Error ? e.message : 'Remplacement impossible.']);
    }
  }

  return (
    <section>
      <h2>Images / Médias</h2>
      {missing.length > 0 && <p role="alert">Images requises manquantes : {missing.join(', ')}.</p>}
      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        style={{ border: '2px dashed #999', padding: 16, textAlign: 'center' }}
      >
        Glissez-déposez les photos ici (JPEG/PNG/WebP/AVIF, 5 Mo max) ou
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          onChange={(e) => e.target.files && void addFiles(e.target.files)}
        />
      </div>
      {busy.map((name) => (
        <p key={name}>Envoi de {name}…</p>
      ))}
      {errors.map((error) => (
        <p key={error} role="alert">
          {error}
        </p>
      ))}
      <ul>
        {sorted.map((item) => (
          <li key={item.id}>
            <img src={mediaPublicUrl(item.path)} alt={item.alt.fr} width={160} />
            <span>{item.path}</span>
            <label>
              Rôle
              <select value={item.role} onChange={(e) => update(item.id, { role: e.target.value as MediaRole })}>
                {ROLES.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.label}
                  </option>
                ))}
              </select>
            </label>
            {item.role === 'treatment' && (
              <label>
                Slug du soin
                <input
                  value={item.treatmentSlug ?? ''}
                  onChange={(e) => update(item.id, { treatmentSlug: e.target.value })}
                />
              </label>
            )}
            {item.role === 'team' && (
              <label>
                Nom du membre
                <input value={item.teamName ?? ''} onChange={(e) => update(item.id, { teamName: e.target.value })} />
              </label>
            )}
            <label>
              Alt FR
              <input value={item.alt.fr} onChange={(e) => update(item.id, { alt: { ...item.alt, fr: e.target.value } })} />
            </label>
            <label>
              Alt AR
              <input
                dir="rtl"
                value={item.alt.ar}
                onChange={(e) => update(item.id, { alt: { ...item.alt, ar: e.target.value } })}
              />
            </label>
            {item.role === 'gallery' && (
              <>
                <button type="button" onClick={() => move(item.id, -1)}>
                  ↑
                </button>
                <button type="button" onClick={() => move(item.id, 1)}>
                  ↓
                </button>
              </>
            )}
            <label>
              Remplacer
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={(e) => e.target.files?.[0] && void replace(item, e.target.files[0])}
              />
            </label>
            <button type="button" onClick={() => void remove(item)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
