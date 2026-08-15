# ngx-pixel-code

A lightweight, standalone Angular component that wraps highlight.js and makes it trivial to render syntax-highlighted code blocks with dynamic theme loading, sizing, and custom styles.

ngx-pixel-code is designed to be highly configurable and plug-and-play — drop it into any Angular project (including standalone components) and point it at a string of source code.

## Installation

Install the library — it already includes `highlight.js` as a dependency:

```bash
npm install ngx-pixel-code
```

If you're developing the library itself and want explicit typings for `highlight.js`, install the dev types:

```bash
npm install -D @types/highlight.js
```

## Quick Start

Import and use the component in any Angular module or standalone component template. Because the library's main component is standalone, you can directly import it into a standalone component's `imports` array.

Example (standalone component):

```ts
import { Component } from '@angular/core';
import { HighlighterComponent } from 'ngx-pixel-code';

n@Component({
  standalone: true,
  imports: [HighlighterComponent],
  template: `<ngx-pixel-code [code]="sample" language="javascript"></ngx-pixel-code>`
})
export class DemoComponent {
  sample = 'console.log("Hello, ngx-pixel-code!")';
}
```

## Inputs

| Input     | Type                  | Required | Description |
|-----------|-----------------------|----------|-------------|
| code      | string                | Yes      | The raw code string to display and highlight. This is strictly required — when omitted the component cannot render the expected highlighted output. The component safely injects this value as textContent to avoid XSS. |
| language  | string                | No       | Language identifier for highlight.js (e.g., `typescript`, `javascript`, `css`). Defaults to `typescript`. |
| config    | PixelCodeConfig       | No       | Optional configuration object. See the `PixelCodeConfig` section below for details. |

## PixelCodeConfig

The `PixelCodeConfig` interface allows runtime configuration of theme, sizing and inline styles.

Properties:

n- `theme?: string` — Name of a highlight.js theme to load from CDN. Example: `gruvbox-dark`. When present the component will dynamically add (or update) a `<link>` tag in the document head that loads the CSS from:
  `https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/${theme}.min.css`
  The link tag uses id `ngx-pixel-code-theme-link` so subsequent theme changes replace the prior stylesheet rather than stacking them.

n- `height?: string` — CSS height for the container `<pre>` (e.g. `'300px'`, `'40vh'`, `'auto'`).

n- `width?: string` — CSS width for the container `<pre>` (e.g. `'100%'`, `'600px'`).

n- `customStyle?: Record<string, string | number>` — Inline style map to apply to the `<pre>` container. Typical usage for padding, background overrides, etc.

Example type:

```ts
interface PixelCodeConfig {
  theme?: string;
  height?: string;
  width?: string;
  customStyle?: Record<string, string | number>;
}
```

## Examples

### Basic usage

Place the component in your template and pass the code string. `language` defaults to `typescript` if omitted.

```html
<ngx-pixel-code [code]="myCode"></ngx-pixel-code>
```

### Advanced usage (dynamic theme + sizing + custom styles)

Component TypeScript:

```ts
import { Component } from '@angular/core';
import { PixelCodeConfig } from 'ngx-pixel-code';

@Component({
  selector: 'app-code-demo',
  template: `
    <ngx-pixel-code
      [code]="exampleCode"
      language="typescript"
      [config]="pixelConfig"
    ></ngx-pixel-code>
  `
})
export class CodeDemoComponent {
  exampleCode = `
  import { Component } from '@angular/core';

n  @Component({
    selector: 'app-hello',
    template: '<h1>Hello</h1>'
  })
  export class HelloComponent {}
  `;

  // This will cause the component to dynamically load the gruvbox-dark CSS from cdnjs,
  // set the size and apply extra inline styles.
  pixelConfig: PixelCodeConfig = {
    theme: 'gruvbox-dark',
    height: '320px',
    width: '100%',
    customStyle: {
      // Any valid CSS properties as strings or numbers
      backgroundColor: '#1d2021',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }
  };
}
```

Notes:
- Theme names must match the highlight.js style names available on CDNJS (for v11.9.0). Example names: `default`, `atom-one-dark`, `gruvbox-dark`, `monokai-sublime`, etc.
- Because the component sets the code text using textContent, it avoids executing or interpreting HTML inside code strings (prevents XSS injections).

## Behavior & Implementation Details

- The component uses highlight.js's `highlightElement` to syntax-highlight the `<code>` element after placing the code string into `textContent`.
- Theme loading is dynamic: when `config.theme` is provided/changed, the component updates/creates a `<link id="ngx-pixel-code-theme-link">` in the document head pointing to the corresponding CSS on CDNJS. This avoids stacking multiple theme CSS files.
- The `<pre>` and `<code>` elements are styled with sensible defaults (border-radius, padding, monospace font). Use `config.customStyle` to override inline styles.

## Troubleshooting

- If the theme does not appear to change, confirm the theme name is correct and that the CDN path is reachable.
- If highlight.js cannot detect a language automatically for a given code block, explicitly provide the `language` input (e.g., `language="javascript"`).

## License

Open source — include a LICENSE file in the root of the package (e.g., MIT) when publishing.

## Contributing

Contributions welcome — please open issues or pull requests on the repository. Include reproducible examples and the environment used for testing (Angular version, Node version, etc.).
