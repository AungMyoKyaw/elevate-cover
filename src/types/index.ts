/**
 * Shared type definitions for ElevateCover
 */

export type GraphicStyle =
  | 'dots'
  | 'funnel'
  | 'network'
  | 'waves'
  | 'geometric'
  | 'particles'
  | 'rays'
  | 'spiral'
  | 'hexagons'
  | 'flow'
  | 'prism'
  | 'constellation'
  | 'ripple'
  | 'mosaic'
  | 'aurora'
  | 'bricks'
  | 'lines'
  | 'blocks'
  | 'brutalist-grid'
  | 'striped'
  | 'industrial';

export type TextAlignment = 'left' | 'center' | 'right';

export type DownloadQuality = 'normal' | 'high';

export interface ColorPreset {
  id: string;
  name: string;
  quantityColor: string;
  qualityColor: string;
}

export interface DimensionPreset {
  id: string;
  name: string;
  width: number;
  height: number;
  description: string;
}

export interface BannerConfig {
  primaryText: string;
  secondaryText: string;
  quantityColor: string;
  qualityColor: string;
  fontSize: number;
  lineHeight: number;
  textAlign: TextAlignment;
  graphicStyle: GraphicStyle;
  width: number;
  height: number;
}
