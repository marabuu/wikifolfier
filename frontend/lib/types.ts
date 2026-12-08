export type Source =
  | 'official'
  | 'wikidot'
  | 'homebrew'
  | 'campaign'
  | 'custom';

export type Visibility = 'public' | 'gm_only';

export type PageType =
  | 'class'
  | 'subclass'
  | 'species'
  | 'background'
  | 'feat'
  | 'spell'
  | 'magic_item'
  | 'equipment'
  | 'weapon'
  | 'armor'
  | 'adventuring_gear'
  | 'rule'
  | 'condition'
  | 'location'
  | 'npc'
  | 'faction'
  | 'lore'
  | 'event'
  | 'session'
  | 'house_rule'
  | 'other';

export interface Category {
  id: number;
  name: string;
  slug: string;
  parent: number | null;
  description: string;
  position: number;
  in_sidebar: boolean;
  sidebar_group: 'core' | 'campaign';
  children: Category[];
  page_count?: number;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
}

export interface PageListItem {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  page_type: PageType;
  source: Source;
  source_label: string;
  module: ContentModule | null;
  edition: string;
  category: Category | null;
  subcategory: Category | null;
  url_path: string;
  visibility: Visibility;
  excerpt: string;
  structured_data?: Record<string, unknown>;
  is_published?: boolean;
  parent_page_slug?: string;
  created_at?: string;
  updated_at?: string;
  app_modified_at?: string;
}

export interface ContentModule {
  id: number;
  slug: string;
  name: string;
  description: string;
  source_url: string;
  version: string;
  is_enabled: boolean;
  page_count?: number;
  url_path: string;
}

export interface PageDetail extends PageListItem {
  source_content: string;
  rendered_content: string;
  structured_data: Record<string, unknown>;
  tags: Tag[];
  parent_page: PageListItem | null;
  created_at: string;
  updated_at: string;
}

export interface PageLink {
  id: number;
  link_text: string;
  source_title?: string;
  target_title: string;
  target_path?: string;
}

export interface Navigation {
  core: Category[];
  campaign: Category[];
}

export interface SpellGroup {
  level: number;
  label: string;
  count: number;
}

export interface SpellIndexResponse {
  count: number;
  results: PageListItem[];
  groups: SpellGroup[];
  schools: string[];
  classes: string[];
}

export interface SearchResponse {
  query: string;
  count: number;
  results: PageListItem[];
  filters: {
    types: PageType[];
    sources: Source[];
    visibilities: Visibility[];
  };
}

/** Structured fields used by the D&D page templates. */
export interface SpellData {
  level?: number;
  school?: string;
  casting_time?: string;
  range?: string;
  components?: string;
  duration?: string;
  classes?: string[];
}

export interface ItemData {
  item_type?: string;
  rarity?: string;
  requires_attunement?: boolean;
  price?: number;
  price_display?: string;
}

export interface WhatsNewItem {
  id: number;
  title: string;
  slug: string;
  url: string;
  type: string;
  type_label: string;
  category_slug?: string | null;
  category_name?: string | null;
  created_at: string;
  updated_at?: string | null;
  is_updated?: boolean;
  edition?: string;
  source?: string;
}

export interface WhatsNewResponse {
  days: number;
  total: number;
  results: WhatsNewItem[];
}
