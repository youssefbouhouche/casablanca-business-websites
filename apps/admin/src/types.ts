import type {
  BusinessCategory,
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
  };
  contact: {
    phone: string;
    whatsapp?: string;
    email?: string;
    address: LocalizedText;
  };
  languages: Lang[];
  commercial?: CommercialConfig;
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
