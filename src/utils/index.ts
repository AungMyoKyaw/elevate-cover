/**
 * Utility functions for ElevateCover
 */

/**
 * Validates if a string is a valid hex color
 */
export function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * Sanitizes hex color input, adding # prefix if missing
 */
export function sanitizeHexColor(color: string): string {
  const trimmed = color.trim();
  if (trimmed.startsWith('#')) {
    return trimmed;
  }
  return `#${trimmed}`;
}

/**
 * Formats a filename for download
 */
export function formatDownloadFilename(
  platform: string,
  quality: 'normal' | 'high',
  timestamp?: number
): string {
  const qualitySuffix = quality === 'high' ? '-hd' : '';
  const time = timestamp ?? Date.now();
  return `elevate-cover-${platform}${qualitySuffix}-${time}.png`;
}

/**
 * Creates a download link and triggers the download
 */
export function triggerDownload(url: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  link.click();
}

/**
 * Revokes an object URL safely
 */
export function revokeObjectUrl(url: string): void {
  try {
    URL.revokeObjectURL(url);
  } catch {
    // Ignore errors when revoking
  }
}

/**
 * Clamps a number between min and max values
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Debounce function for performance optimization
 */
export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => func(...args), wait);
  };
}
