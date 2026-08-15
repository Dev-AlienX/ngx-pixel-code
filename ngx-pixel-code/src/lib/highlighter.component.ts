import { Component, Input, OnChanges, SimpleChanges, ViewChild, ElementRef, Inject } from '@angular/core';
import { NgStyle, DOCUMENT } from '@angular/common';
import hljs from 'highlight.js';
import { PixelCodeConfig } from './pixel-code-config';

@Component({
  selector: 'ngx-pixel-code',
  standalone: true,
  imports: [NgStyle],
  template: `
    <pre
      [style.height]="config?.height"
      [style.width]="config?.width"
      [ngStyle]="config?.customStyle || {}"
    >
      <code #codeBlock [class]="'language-' + language"></code>
    </pre>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      pre {
        border-radius: 8px;
        margin: 0;
        overflow: auto;
      }

      code {
        padding: 1.5rem;
        display: block;
        font-family: monospace;
        min-height: 100%;
        white-space: pre;
      }
    `
  ]
})
export class HighlighterComponent implements OnChanges {
  /**
   * The code string to highlight.
   * This input is required for the component to display anything meaningful.
   */
  @Input({ required: true }) code!: string;

  /**
   * Language for highlight.js (e.g., 'typescript', 'javascript', 'css', etc.)
   */
  @Input({ required: true }) language = 'typescript';

  /**
   * Optional configuration for theme, sizing and custom styles
   */
  @Input() config?: PixelCodeConfig;

  @ViewChild('codeBlock', { static: true }) codeBlock!: ElementRef<HTMLElement>;

  private readonly THEME_LINK_ID = 'ngx-pixel-code-theme-link';
  private readonly HLJS_CDN_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles';

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngOnChanges(changes: SimpleChanges): void {
    // When config changes and has a theme, load it
    if (changes['config']) {
      const newConfig: PixelCodeConfig | undefined = changes['config'].currentValue;
      const themeName = newConfig?.theme;
      if (themeName) {
        this.loadTheme(themeName);
      }
    }

    // When code changes (or initially set), safely set text content and highlight
    if (this.code && this.codeBlock?.nativeElement) {
      // Safely inject raw text (textContent prevents XSS)
      this.codeBlock.nativeElement.textContent = this.code;

      // Make sure highlight.js knows the language class is set on the element
      // and then highlight it
      try {
        hljs.highlightElement(this.codeBlock.nativeElement);
      } catch (e) {
        // If highlight fails for any reason, do not crash the app.
        // Optionally consumers can wrap/use try/catch when rendering.
        // Swallowing the error keeps UI resilient.
        // eslint-disable-next-line no-console
        console.error('ngx-pixel-code: highlight.js failed to highlight element', e);
      }
    }
  }

  /**
   * Dynamically load or replace the theme stylesheet for highlight.js from the CDN.
   * Keeps link id consistent so multiple changes replace the previous link instead of stacking CSS files.
   */
  private loadTheme(themeName: string): void {
    if (!themeName) {
      return;
    }

    const head = this.document.head || this.document.getElementsByTagName('head')[0];
    const existing = this.document.getElementById(this.THEME_LINK_ID) as HTMLLinkElement | null;

    const href = `${this.HLJS_CDN_BASE}/${encodeURIComponent(themeName)}.min.css`;

    if (existing) {
      // If the same href is already present, do nothing
      if (existing.getAttribute('href') === href) {
        return;
      }
      existing.setAttribute('href', href);
      return;
    }

    const linkEl: HTMLLinkElement = this.document.createElement('link');
    linkEl.id = this.THEME_LINK_ID;
    linkEl.rel = 'stylesheet';
    linkEl.type = 'text/css';
    linkEl.href = href;

    head.appendChild(linkEl);
  }
}
