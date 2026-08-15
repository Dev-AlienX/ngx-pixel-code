export interface PixelCodeConfig {
  /**
   * The name of the highlight.js theme, e.g. 'gruvbox-dark'
   * This will be loaded from the CDN:
   * https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/${theme}.min.css
   */
  theme?: string;

  /**
   * CSS height for the <pre> container, e.g. '300px' or '40vh'
   */
  height?: string;

  /**
   * CSS width for the <pre> container, e.g. '100%' or '600px'
   */
  width?: string;

  /**
   * Custom inline styles to apply to the <pre> container.
   * Keys are CSS properties in camelCase or kebab-case (as strings).
   * Values are strings (like '1rem') or numbers (which Angular will treat as CSS numbers).
   */
  customStyle?: Record<string, string | number>;
}
