/**
 * Shared constants for ElevateCover
 */

import type { ColorPreset, DimensionPreset } from '@/types';

export const COLOR_PRESETS: ColorPreset[] = [
  {
    id: 'transformation',
    name: 'Transformation',
    quantityColor: '#EF4444',
    qualityColor: '#10B981'
  },
  {
    id: 'professional',
    name: 'Professional',
    quantityColor: '#3B82F6',
    qualityColor: '#8B5CF6'
  },
  {
    id: 'warm',
    name: 'Warm',
    quantityColor: '#F59E0B',
    qualityColor: '#EC4899'
  },
  {
    id: 'ocean',
    name: 'Ocean',
    quantityColor: '#06B6D4',
    qualityColor: '#3B82F6'
  },
  {
    id: 'sunset',
    name: 'Sunset Glow',
    quantityColor: '#FF6B6B',
    qualityColor: '#FFD93D'
  },
  {
    id: 'forest',
    name: 'Forest',
    quantityColor: '#2D6A4F',
    qualityColor: '#95D5B2'
  },
  {
    id: 'royal',
    name: 'Royal Purple',
    quantityColor: '#5B21B6',
    qualityColor: '#C084FC'
  },
  {
    id: 'midnight',
    name: 'Midnight',
    quantityColor: '#1E293B',
    qualityColor: '#60A5FA'
  },
  {
    id: 'coral',
    name: 'Coral Reef',
    quantityColor: '#FF6B9D',
    qualityColor: '#FEC89A'
  },
  {
    id: 'cyber',
    name: 'Cyberpunk',
    quantityColor: '#FF00FF',
    qualityColor: '#00FFFF'
  },
  {
    id: 'autumn',
    name: 'Autumn',
    quantityColor: '#D97706',
    qualityColor: '#DC2626'
  },
  {
    id: 'mint',
    name: 'Mint Fresh',
    quantityColor: '#10B981',
    qualityColor: '#06B6D4'
  },
  {
    id: 'phoenix',
    name: 'Phoenix Fire',
    quantityColor: '#DC2626',
    qualityColor: '#FB923C'
  },
  {
    id: 'aurora',
    name: 'Aurora',
    quantityColor: '#8B5CF6',
    qualityColor: '#06B6D4'
  },
  {
    id: 'emerald',
    name: 'Emerald Dream',
    quantityColor: '#059669',
    qualityColor: '#34D399'
  },
  {
    id: 'twilight',
    name: 'Twilight',
    quantityColor: '#4C1D95',
    qualityColor: '#F472B6'
  },
  {
    id: 'magma',
    name: 'Magma',
    quantityColor: '#991B1B',
    qualityColor: '#FBBF24'
  },
  {
    id: 'arctic',
    name: 'Arctic Ice',
    quantityColor: '#0EA5E9',
    qualityColor: '#E0F2FE'
  },
  {
    id: 'sapphire',
    name: 'Sapphire',
    quantityColor: '#1E3A8A',
    qualityColor: '#60A5FA'
  },
  {
    id: 'gold',
    name: 'Golden Hour',
    quantityColor: '#B45309',
    qualityColor: '#FDE047'
  },
  {
    id: 'cherry',
    name: 'Cherry Blossom',
    quantityColor: '#DB2777',
    qualityColor: '#FBE2E8'
  },
  {
    id: 'slate',
    name: 'Slate Storm',
    quantityColor: '#334155',
    qualityColor: '#94A3B8'
  },
  {
    id: 'neon',
    name: 'Neon Lights',
    quantityColor: '#FF1493',
    qualityColor: '#00FF7F'
  },
  {
    id: 'cosmic',
    name: 'Cosmic Nebula',
    quantityColor: '#581C87',
    qualityColor: '#C026D3'
  },
  {
    id: 'tropical',
    name: 'Tropical Paradise',
    quantityColor: '#15803D',
    qualityColor: '#FDE047'
  },
  {
    id: 'crimson',
    name: 'Crimson Tide',
    quantityColor: '#9F1239',
    qualityColor: '#FDA4AF'
  },
  {
    id: 'neobrutalism-stark',
    name: 'Neo-Brutalism Stark',
    quantityColor: '#000000',
    qualityColor: '#FFFFFF'
  },
  {
    id: 'neobrutalism-bold',
    name: 'Neo-Brutalism Bold',
    quantityColor: '#1F2937',
    qualityColor: '#FCD34D'
  },
  {
    id: 'neobrutalism-industrial',
    name: 'Neo-Brutalism Industrial',
    quantityColor: '#374151',
    qualityColor: '#EF4444'
  },
  {
    id: 'neobrutalism-earthy',
    name: 'Neo-Brutalism Earthy',
    quantityColor: '#78350F',
    qualityColor: '#FBBF24'
  },
  {
    id: 'neobrutalism-monochrome',
    name: 'Neo-Brutalism Monochrome',
    quantityColor: '#111827',
    qualityColor: '#D1D5DB'
  },
  {
    id: 'neobrutalism-accent',
    name: 'Neo-Brutalism Accent',
    quantityColor: '#1F2937',
    qualityColor: '#EC4899'
  },
  {
    id: 'neobrutalism-concrete',
    name: 'Neo-Brutalism Concrete',
    quantityColor: '#2D3748',
    qualityColor: '#F59E0B'
  }
];

export const DIMENSION_PRESETS: DimensionPreset[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn Cover',
    width: 1584,
    height: 396,
    description: 'LinkedIn banner cover'
  },
  {
    id: 'facebook-cover',
    name: 'Facebook Cover',
    width: 851,
    height: 315,
    description: 'Facebook profile cover photo'
  },
  {
    id: 'facebook-link',
    name: 'Facebook Link Post',
    width: 1200,
    height: 628,
    description: 'Facebook shared link preview'
  },
  {
    id: 'facebook-story',
    name: 'Facebook Story',
    width: 1080,
    height: 1920,
    description: 'Facebook story format'
  },
  {
    id: 'facebook-square',
    name: 'Facebook Square Ad',
    width: 1080,
    height: 1080,
    description: 'Facebook square advertisement'
  }
];

export const GRAPHIC_STYLES = [
  'dots',
  'funnel',
  'network',
  'waves',
  'geometric',
  'particles',
  'rays',
  'spiral',
  'hexagons',
  'flow',
  'prism',
  'constellation',
  'ripple',
  'mosaic',
  'aurora',
  'bricks',
  'lines',
  'blocks',
  'brutalist-grid',
  'striped',
  'industrial'
] as const;

export const GRAPHIC_STYLE_DESCRIPTIONS: Record<string, string> = {
  dots: 'Scattered to refined elements representing quantity transitioning to quality',
  funnel: 'Visualizes the filtering process from wide input to focused output',
  network: 'Shows interconnected growth from simple to complex relationships',
  waves: 'Flowing waves symbolizing smooth transformation and continuous improvement',
  geometric: 'Triangles to circles evolution representing structural refinement',
  particles: 'Dynamic particles growing in size showing quality enhancement',
  rays: 'Radiating energy beams illustrating expansion and focus',
  spiral: 'Dual spirals depicting iterative growth and convergence',
  hexagons: 'Honeycomb pattern showing systematic organization and efficiency',
  flow: 'Flowing streams representing continuous movement toward excellence',
  prism: 'Light refraction symbolizing transformation and spectrum of possibilities',
  constellation: 'Connected stars illustrating patterns emerging from individual elements',
  ripple: 'Expanding ripples showing impact spreading from a single point',
  mosaic: 'Tiles forming a bigger picture representing incremental improvement',
  aurora: 'Dancing lights depicting dynamic and beautiful transformation',
  bricks: 'Stacked bricks creating solid, structured brutalist composition',
  lines: 'Geometric lines forming a grid-based industrial aesthetic',
  blocks: 'Bold rectangular blocks representing raw, architectural strength',
  'brutalist-grid': 'Heavy structural grid emphasizing bold, concrete-like patterns',
  striped: 'Parallel stripes with diagonal accents creating dynamic brutalist effect',
  industrial: 'Metal plating with rivets evoking industrial machinery aesthetic'
};

/**
 * Helper function to get preset colors by ID
 */
export function getPresetColors(presetId: string): {
  quantityColor: string;
  qualityColor: string;
} | undefined {
  const preset = COLOR_PRESETS.find((p) => p.id === presetId);
  return preset
    ? { quantityColor: preset.quantityColor, qualityColor: preset.qualityColor }
    : undefined;
}

/**
 * Convert color presets array to record format for backward compatibility
 */
export const PRESET_COLORS_RECORD: Record<
  string,
  { quantityColor: string; qualityColor: string }
> = Object.fromEntries(
  COLOR_PRESETS.map((preset) => [
    preset.id,
    { quantityColor: preset.quantityColor, qualityColor: preset.qualityColor }
  ])
);
