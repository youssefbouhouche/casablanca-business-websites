import type {
  BusinessCategory,
  DesignDirectionId,
  DesignVariantId,
  Lang,
  LocalizedText,
  PaletteId,
  TemplateId,
  CommercialConfig,
} from '~/data/businesses/factory-types';

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type ClientStatus = 'draft' | 'concept' | 'demo' | 'approved' | 'published';

export interface ClientConfiguration {
  businessName: LocalizedText;
  template: {
    id: TemplateId;
    version: string;
  };
  design: {
    variant: DesignVariantId;
    palette: PaletteId;
    /** D1: recorded direction choice. Recording a direction here does
     *  not publish it — the public site does not read the CMS (D-7). */
    direction?: DesignDirectionId;
    /** Token overrides, preserved round-trip (previously dropped). */
    fonts?: { heading: string; body: string; arabic: string };
    radius?: string;
    buttonStyle?: 'square' | 'soft' | 'pill';
    sectionSpacing?: 'compact' | 'regular' | 'spacious';
    imageTreatment?: 'natural' | 'warm' | 'cool';
  };
  contact: {
    phone: string;
    whatsapp?: string;
    email?: string;
    address: LocalizedText;
  };
  languages: Lang[];
  commercial?: CommercialConfig;
  media?: MediaItem[];
}

export type MediaRole = 'logo' | 'hero' | 'about' | 'treatment' | 'team' | 'gallery';

export interface MediaItem {
  id: string;
  /** Storage path inside the client-media bucket: <slug>/<file>. */
  path: string;
  role: MediaRole;
  alt: LocalizedText;
  order: number;
  /** For role=treatment: treatment slug this image belongs to. */
  treatmentSlug?: string;
  /** For role=team: team member name this photo belongs to. */
  teamName?: string;
}

export interface ClientRecord {
  id: string;
  slug: string;
  category: BusinessCategory;
  config: ClientConfiguration;
  status: ClientStatus;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      clients: {
        Row: {
          id: string;
          slug: string;
          category: string;
          config: Json;
          status: ClientStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          category: BusinessCategory;
          config: Json;
          status?: ClientStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          category?: BusinessCategory;
          config?: Json;
          status?: ClientStatus;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      admin_users: {
        Row: {
          user_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          created_at?: string;
        };
        Update: {
          user_id?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
