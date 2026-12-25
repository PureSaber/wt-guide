export type ZonePriority = 'kill' | 'disable' | 'avoid';

export interface FrontalZone {
  zone: string;
  priority: ZonePriority;
  note: string;
}

export interface Archetype {
  id: string;
  name: string;
  short_label: string;
  tagline: string;
  visual_cues: string[];
  nations: string[];
  svg_diagram: string;
  image_url: string;
  frontal_zones: FrontalZone[];
  side_kill_rule: string;
  exceptions: string[];
}

export type TierBand = 'ww2' | 'heavy_early_coldwar' | 'mid_coldwar' | 'top';

export interface Vehicle {
  id: string;
  name_zh: string;
  name_en: string;
  aliases: string[];
  nation: string;
  br_rb: number;
  tier_band: TierBand;
  archetype_id: string;
  threat_level: 1 | 2 | 3;
  has_spall_liner: boolean;
  frontal_primary: string;
  hulldown_or_angled: string;
  side_oneshot: string;
  fallback_combo: string;
  ammo_notes: string;
  svg_override: string | null;
  image_url?: string | null;
}

export interface VehiclesDataset {
  meta: {
    schema_version: string;
    mode: string;
    last_br_sync: string;
    note: string;
  };
  vehicles: Vehicle[];
}
