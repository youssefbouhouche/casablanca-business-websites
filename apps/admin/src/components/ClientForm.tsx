import { useState, type SyntheticEvent } from 'react';
import { colorPalettes } from '~/config/color-palettes';
import { designVariants } from '~/config/design-variants';
import { templateRegistry, templatesForCategory } from '~/config/template-registry';
import { featuresForNiche, packageIds, resolveEntitlements } from '~/config/features';
import type { PackageId, SubscriptionStatus } from '~/config/features';
import type { BusinessCategory, DesignVariantId, Lang, PaletteId, TemplateId } from '~/data/businesses/factory-types';
import { createClientRecord, updateClientRecord } from '../lib/clients';
import { categoryLabels, categoryOptions } from '../lib/categories';
import MediaSection from './MediaSection';
import type { ClientConfiguration, ClientRecord, MediaItem } from '../types';

interface ClientFormProps {
  initialClient: ClientRecord | null;
  onCancel: () => void;
}

interface FormState {
  businessNameFr: string;
  businessNameAr: string;
  slug: string;
  category: BusinessCategory;
  templateId: TemplateId;
  variant: DesignVariantId;
  palette: PaletteId;
  phone: string;
  whatsapp: string;
  email: string;
  addressFr: string;
  addressAr: string;
  languages: Lang[];
  packageId: PackageId;
  subscriptionStatus: SubscriptionStatus;
}

function initialForm(client: ClientRecord | null): FormState {
  if (client) {
    return {
      businessNameFr: client.config.businessName.fr,
      businessNameAr: client.config.businessName.ar,
      slug: client.slug,
      category: client.category,
      templateId: client.config.template.id,
      variant: client.config.design.variant,
      palette: client.config.design.palette,
      phone: client.config.contact.phone,
      whatsapp: client.config.contact.whatsapp ?? '',
      email: client.config.contact.email ?? '',
      addressFr: client.config.contact.address.fr,
      addressAr: client.config.contact.address.ar,
      languages: client.config.languages,
      packageId: client.config.commercial?.packageId ?? 'essential',
      subscriptionStatus: client.config.commercial?.subscriptionStatus ?? 'trial',
    };
  }

  const firstTemplate = templatesForCategory(categoryOptions[0])[0];
  return {
    businessNameFr: '',
    businessNameAr: '',
    slug: '',
    category: categoryOptions[0],
    templateId: firstTemplate.id,
    variant: firstTemplate.designCapabilities.variants[0],
    palette: firstTemplate.designCapabilities.palettes[0],
    phone: '',
    whatsapp: '',
    email: '',
    addressFr: '',
    addressAr: '',
    languages: ['fr', 'ar'],
    packageId: 'essential',
    subscriptionStatus: 'trial',
  };
}

function validateForm(form: FormState): string | null {
  if (!form.businessNameFr.trim() || !form.businessNameAr.trim()) {
    return 'Renseignez le nom de l’entreprise en français et en arabe.';
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
    return 'Le slug doit contenir uniquement des lettres minuscules, des chiffres et des tirets.';
  }
  if (!form.phone.trim()) return 'Le numéro de téléphone est requis.';
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    return 'Adresse e-mail invalide.';
  }
  if (!form.addressFr.trim() || !form.addressAr.trim()) {
    return 'Renseignez l’adresse en français et en arabe.';
  }
  if (form.languages.length === 0) return 'Sélectionnez au moins une langue.';

  const template = templateRegistry[form.templateId];
  if (!template.supportedCategories.includes(form.category)) {
    return 'Le template sélectionné n’est pas compatible avec cette catégorie.';
  }
  if (!template.designCapabilities.variants.includes(form.variant)) {
    return 'La variante sélectionnée n’est pas compatible avec ce template.';
  }
  if (!template.designCapabilities.palettes.includes(form.palette)) {
    return 'La palette sélectionnée n’est pas compatible avec ce template.';
  }
  return null;
}

export function ClientForm({ initialClient, onCancel }: ClientFormProps) {
  const [form, setForm] = useState<FormState>(() => initialForm(initialClient));
  const [media, setMedia] = useState<MediaItem[]>(() => initialClient?.config.media ?? []);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const templateOptions = templatesForCategory(form.category);
  const template = templateRegistry[form.templateId];
  const variantOptions = template.designCapabilities.variants;
  const paletteOptions = template.designCapabilities.palettes;

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setSaved(false);
    setValidationError(null);
    setSaveError(null);
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleCategoryChange(category: BusinessCategory) {
    const nextTemplate = templatesForCategory(category)[0];
    setSaved(false);
    setValidationError(null);
    setSaveError(null);
    setForm((current) => ({
      ...current,
      category,
      templateId: nextTemplate.id,
      variant: nextTemplate.designCapabilities.variants[0],
      palette: nextTemplate.designCapabilities.palettes.includes(current.palette)
        ? current.palette
        : nextTemplate.designCapabilities.palettes[0],
    }));
  }

  function handleTemplateChange(templateId: TemplateId) {
    const nextTemplate = templateRegistry[templateId];
    setSaved(false);
    setValidationError(null);
    setSaveError(null);
    setForm((current) => ({
      ...current,
      templateId,
      variant: nextTemplate.designCapabilities.variants[0],
      palette: nextTemplate.designCapabilities.palettes.includes(current.palette)
        ? current.palette
        : nextTemplate.designCapabilities.palettes[0],
    }));
  }

  function toggleLanguage(language: Lang) {
    const languages = form.languages.includes(language)
      ? form.languages.filter((item) => item !== language)
      : [...form.languages, language];
    updateField('languages', languages);
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const error = validateForm(form);
    if (error) {
      setValidationError(error);
      return;
    }

    setSaving(true);
    setSaveError(null);
    setValidationError(null);
    const configuration: ClientConfiguration = {
      businessName: { fr: form.businessNameFr.trim(), ar: form.businessNameAr.trim() },
      template: { id: form.templateId, version: templateRegistry[form.templateId].version },
      // Preserve recorded direction/token overrides on save (D1
      // round-trip fix). No direction selector in D1; recording a
      // direction never implies a live site changed (D-7).
      design: {
        variant: form.variant,
        palette: form.palette,
        ...(initialClient?.config.design.direction ? { direction: initialClient.config.design.direction } : {}),
        ...(initialClient?.config.design.fonts ? { fonts: initialClient.config.design.fonts } : {}),
        ...(initialClient?.config.design.radius ? { radius: initialClient.config.design.radius } : {}),
        ...(initialClient?.config.design.buttonStyle ? { buttonStyle: initialClient.config.design.buttonStyle } : {}),
        ...(initialClient?.config.design.sectionSpacing
          ? { sectionSpacing: initialClient.config.design.sectionSpacing }
          : {}),
        ...(initialClient?.config.design.imageTreatment
          ? { imageTreatment: initialClient.config.design.imageTreatment }
          : {}),
      },
      contact: {
        phone: form.phone.trim(),
        ...(form.whatsapp.trim() ? { whatsapp: form.whatsapp.trim() } : {}),
        ...(form.email.trim() ? { email: form.email.trim() } : {}),
        address: { fr: form.addressFr.trim(), ar: form.addressAr.trim() },
      },
      languages: form.languages,
      media,
      commercial: {
        packageId: form.packageId,
        subscriptionStatus: form.subscriptionStatus,
        addOns: initialClient?.config.commercial?.addOns,
        disabled: initialClient?.config.commercial?.disabled,
        audit: [
          ...(initialClient?.config.commercial?.audit ?? []),
          {
            at: new Date().toISOString(),
            actor: 'admin',
            change: `package=${form.packageId} subscription=${form.subscriptionStatus}`,
          },
        ],
      },
    };

    try {
      const draft = { slug: form.slug, category: form.category, config: configuration };
      if (initialClient) {
        await updateClientRecord(initialClient.id, draft);
      } else {
        await createClientRecord(draft);
      }
      setSaved(true);
    } catch (submitError) {
      setSaveError(submitError instanceof Error ? submitError.message : 'Enregistrement impossible.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">{initialClient ? 'Modifier le client' : 'Nouveau client'}</p>
          <h1>{initialClient ? 'Modifier la configuration' : 'Créer un site client'}</h1>
          <p className="muted">Les informations sont enregistrées dans Supabase.</p>
        </div>
        <button className="button button-secondary" type="button" onClick={onCancel}>
          Retour au tableau de bord
        </button>
      </header>

      {(validationError || saveError) && (
        <div className="alert alert-error" role="alert">
          {validationError ?? saveError}
        </div>
      )}
      {saved && (
        <div className="alert alert-success" role="status">
          Configuration enregistrée avec succès.
          <button className="text-button" type="button" onClick={onCancel}>
            Retour au tableau de bord
          </button>
        </div>
      )}

      <form className="form-layout" onSubmit={handleSubmit}>
        <section className="panel form-section">
          <div className="section-heading">
            <span className="section-number">1</span>
            <div>
              <h2>Identité de l’entreprise</h2>
              <p className="muted">Nom, catégorie et adresse du site.</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Nom de l’entreprise <span>Français</span>
              <input
                value={form.businessNameFr}
                onChange={(event) => updateField('businessNameFr', event.target.value)}
                required
              />
            </label>
            <label dir="rtl">
              Nom de l’entreprise <span>العربية</span>
              <input
                value={form.businessNameAr}
                onChange={(event) => updateField('businessNameAr', event.target.value)}
                required
              />
            </label>
            <label>
              Slug du site
              <input
                value={form.slug}
                onChange={(event) => updateField('slug', event.target.value.toLowerCase())}
                onBlur={() => updateField('slug', form.slug.trim())}
                placeholder="mon-entreprise"
                required
              />
              <small>Utilisé pour identifier le client. Lettres minuscules, chiffres et tirets uniquement.</small>
            </label>
            <label>
              Catégorie
              <select
                value={form.category}
                onChange={(event) => handleCategoryChange(event.target.value as BusinessCategory)}
              >
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {categoryLabels[category]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="panel form-section">
          <div className="section-heading">
            <span className="section-number">2</span>
            <div>
              <h2>Design et template</h2>
              <p className="muted">Choisissez un template compatible, puis sa variante et sa palette.</p>
            </div>
          </div>
          <fieldset>
            <legend>Template compatible</legend>
            <div className="choice-grid">
              {templateOptions.map((option) => (
                <label className="choice-card" key={option.id}>
                  <input
                    type="radio"
                    name="template"
                    value={option.id}
                    checked={form.templateId === option.id}
                    onChange={() => handleTemplateChange(option.id)}
                  />
                  <span>
                    <strong>{option.name}</strong>
                    <small>{option.description}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="form-grid form-grid-top">
            <fieldset>
              <legend>Variante de design</legend>
              <div className="choice-list">
                {variantOptions.map((variant) => (
                  <label className="choice-line" key={variant}>
                    <input
                      type="radio"
                      name="variant"
                      value={variant}
                      checked={form.variant === variant}
                      onChange={() => updateField('variant', variant)}
                    />
                    <span>{designVariants[variant].name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Palette de couleurs</legend>
              <div className="choice-list">
                {paletteOptions.map((palette) => (
                  <label className="choice-line" key={palette}>
                    <input
                      type="radio"
                      name="palette"
                      value={palette}
                      checked={form.palette === palette}
                      onChange={() => updateField('palette', palette)}
                    />
                    <span className="palette-preview">
                      <i style={{ background: colorPalettes[palette].colors.primary }} />
                      <i style={{ background: colorPalettes[palette].colors.accent }} />
                      {colorPalettes[palette].name}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </section>

        <section className="panel form-section">
          <MediaSection slug={form.slug} media={media} onChange={setMedia} />
          <div className="section-heading">
            <span className="section-number">3</span>
            <div>
              <h2>Contact et langues</h2>
              <p className="muted">Informations de base visibles sur le futur site.</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Téléphone
              <input
                type="tel"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                required
              />
            </label>
            <label>
              WhatsApp
              <input
                type="tel"
                value={form.whatsapp}
                onChange={(event) => updateField('whatsapp', event.target.value)}
              />
            </label>
            <label>
              E-mail
              <input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} />
            </label>
            <fieldset>
              <legend>Langues du site</legend>
              <div className="language-options">
                <label>
                  <input
                    type="checkbox"
                    checked={form.languages.includes('fr')}
                    onChange={() => toggleLanguage('fr')}
                  />
                  Français
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={form.languages.includes('ar')}
                    onChange={() => toggleLanguage('ar')}
                  />
                  العربية
                </label>
              </div>
            </fieldset>
            <label>
              Adresse <span>Français</span>
              <textarea
                value={form.addressFr}
                onChange={(event) => updateField('addressFr', event.target.value)}
                rows={3}
                required
              />
            </label>
            <label dir="rtl">
              Adresse <span>العربية</span>
              <textarea
                value={form.addressAr}
                onChange={(event) => updateField('addressAr', event.target.value)}
                rows={3}
                required
              />
            </label>
          </div>
        </section>

        <div className="form-actions">
          <button className="button button-secondary" type="button" onClick={onCancel}>
            Annuler
          </button>
          <button className="button button-primary" type="submit" disabled={saving}>
            {saving ? 'Enregistrement…' : initialClient ? 'Enregistrer les modifications' : 'Créer le client'}
          </button>
        </div>
        <fieldset>
          <legend>Formule et fonctionnalités</legend>
          <label>
            Formule
            <select
              value={form.packageId}
              onChange={(event) => updateField('packageId', event.target.value as PackageId)}
            >
              {packageIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>
          <label>
            Abonnement
            <select
              value={form.subscriptionStatus}
              onChange={(event) => updateField('subscriptionStatus', event.target.value as SubscriptionStatus)}
            >
              {(['trial', 'active', 'suspended', 'cancelled'] as SubscriptionStatus[]).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <ul>
            {featuresForNiche(form.category).map((feature) => {
              const included = resolveEntitlements(
                {
                  packageId: form.packageId,
                  subscriptionStatus: form.subscriptionStatus,
                  addOns: initialClient?.config.commercial?.addOns,
                  disabled: initialClient?.config.commercial?.disabled,
                },
                form.category
              ).has(feature.id);
              return (
                <li key={feature.id}>
                  {feature.label.fr} — {included ? 'inclus' : `formule ${feature.tier} requise`}
                </li>
              );
            })}
          </ul>
        </fieldset>
      </form>
    </div>
  );
}
