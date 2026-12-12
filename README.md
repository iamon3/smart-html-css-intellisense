# Smart HTML & CSS IntelliSense

**Version 1.2.0** · JavaScript · Visual Studio Code extension · MIT License

A lightweight, deterministic IntelliSense extension for HTML and CSS. It provides local completion suggestions and documentation without AI features, telemetry, or network requests at runtime.

## Features

### HTML
- Independent HTML element completion (for example, typing `<me` suggests `meta`, `menu`, and `meter`) with descriptions and examples.
- Element-specific attribute completion.
- Input-type-aware attributes for `text`, `email`, `number`, `file`, `checkbox`, `radio`, date/time types, and others.
- Attribute documentation with purpose, accepted-value guidance, and example markup.
- Context-aware values for common attributes such as `input type`, `autocomplete`, `button type`, `form method`, `meta name`, and `link rel`.
- Optional global attributes controlled by settings.

### CSS
- CSS property completion for common layout, typography, sizing, color, border, animation, and related properties.
- Property-aware values, including Flexbox and Grid values.
- Pseudo-class and pseudo-element suggestions.
- CSS, SCSS, and Less language registrations.

### Design principles
- Plain JavaScript (CommonJS); no TypeScript compilation.
- No AI autocomplete, telemetry, remote service, or runtime network dependency.
- Uses the VS Code Completion API and Markdown documentation.

## Screenshots

The screenshots below were captured from the working extension in VS Code.

| HTML element completion | HTML attribute completion |
|---|---|
| ![HTML input element completion](docs/screenshots/html-element-input.png) | ![HTML input attribute completion](docs/screenshots/html-input-attributes.png) |

![HTML meta attribute documentation](docs/screenshots/html-meta-documentation.png)

## Requirements

- Visual Studio Code **1.85.0 or later**.
- macOS, Windows, or Linux with a supported VS Code installation.
- For end users installing the prebuilt VSIX: no Node.js or npm is required.
- For contributors building from source: Node.js 18 or later and npm.

The extension is platform-independent JavaScript and has no native binaries.

## Installation from VSIX

1. Download `bin/smart-html-css-intellisense-1.2.0.vsix` from this repository or the GitHub Release assets.
2. Open VS Code.
3. Open the Command Palette (`Cmd+Shift+P` on macOS; `Ctrl+Shift+P` on Windows/Linux).
4. Run **Extensions: Install from VSIX...**.
5. Select the downloaded VSIX and reload VS Code if prompted.

Alternatively, from a terminal:

```bash
code --install-extension bin/smart-html-css-intellisense-1.2.0.vsix
```

## Recommended VS Code settings

To use this extension as the source of HTML tag and attribute completions, add the following to User `settings.json`:

```json
{
  "html.suggest.html5": false,
  "html.autoClosingTags": true,
  "editor.quickSuggestions": {
    "other": true,
    "comments": false,
    "strings": true
  },
  "editor.suggestOnTriggerCharacters": true,
  "editor.wordBasedSuggestions": "off",
  "smartHtmlCss.html.enabled": true,
  "smartHtmlCss.css.enabled": true,
  "smartHtmlCss.html.showGlobalAttributes": false,
  "smartHtmlCss.html.showElementSpecificAttributes": true,
  "smartHtmlCss.html.showAttributeDocumentation": true
}
```

`html.suggest.html5: false` suppresses the built-in HTML5 completion provider; this extension independently provides its own HTML element, attribute, and value suggestions. HTML syntax highlighting and auto-closing tags remain VS Code features and are not disabled by this setting.

If you prefer VS Code's native suggestions as well, set `html.suggest.html5` to `true`; duplicate or broader suggestions may then appear.

## How to use

Use normal typing or invoke completion manually with `Ctrl+Space` (on macOS, the keybinding may be shown as `Control+Space`; adjust it in Keyboard Shortcuts if macOS or another application captures it).

### HTML element names

Type:

```html
<me
```

The extension filters its element catalogue and offers matching elements such as `meta`, `menu`, and `meter`. Select an item to see its description and example.

### HTML attributes

```html
<input type="text" |
<input type="file" |
<meta |
```

The attribute list is based on the current element and, for `input`, its `type` value. Global attributes are hidden by default and can be enabled through settings.

### HTML attribute values

```html
<input type="|"><input autocomplete="|"><button type="|"></button>
<form method="|"></form>
<meta name="|">
```

The extension provides known values for supported attribute contexts. Value coverage is intentionally curated and is not a complete HTML specification validator.

### CSS

```css
.card {
  display: |;
  justify-content: |;
  position: |;
}
.card:ho { }
.card::be { }
```

Use completion to see property values, pseudo-classes, and pseudo-elements. CSS property and value catalogues are curated for common development scenarios.

## Configuration

| Setting | Default | Description |
|---|---:|---|
| `smartHtmlCss.html.enabled` | `true` | Enable HTML completions. |
| `smartHtmlCss.css.enabled` | `true` | Enable CSS/SCSS/Less completions. |
| `smartHtmlCss.html.showGlobalAttributes` | `false` | Include common global attributes (`id`, `class`, `lang`, etc.). |
| `smartHtmlCss.html.showElementSpecificAttributes` | `true` | Include attributes associated with the current element and input type. |
| `smartHtmlCss.html.showAttributeDocumentation` | `true` | Show attribute descriptions, accepted values, and examples. |

Command Palette command: **Smart HTML & CSS IntelliSense: Toggle** toggles HTML and CSS completion on/off together.

## Project structure

```text
smart-html-css-intellisense/
├── bin/
│   └── smart-html-css-intellisense-1.2.0.vsix
├── docs/
│   └── screenshots/
├── src/
│   ├── data/
│   │   ├── css.js
│   │   └── html.js
│   ├── providers/
│   │   ├── cssCompletionProvider.js
│   │   └── htmlCompletionProvider.js
│   ├── utils/
│   │   └── completionItem.js
│   └── extension.js
├── tests/
├── .gitignore
├── .vscodeignore
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── package.json
└── README.md
```

## Build from source

This is a JavaScript VS Code extension. **Gradle and Maven are not applicable**; npm is the build/package tool. The VSIX is packaged with Microsoft's `@vscode/vsce` tooling.

1. Install Node.js 18+ and npm.
2. Clone the repository.
3. Install development dependencies:

   ```bash
   npm install
   ```

4. Check JavaScript syntax:

   ```bash
   npm run check
   ```

5. Run tests:

   ```bash
   npm test
   ```

6. Package the extension:

   ```bash
   npm run package
   ```

The package command creates `bin/smart-html-css-intellisense-1.2.0.vsix`.

To install the locally built package:

```bash
code --install-extension bin/smart-html-css-intellisense-1.2.0.vsix
```

## Run and debug in VS Code

1. Open the repository root in VS Code.
2. Press `F5` (or choose **Run → Start Debugging**).
3. A new **Extension Development Host** window opens.
4. Create or open an `.html` and `.css` file in that window and test the examples above.

## Create a GitHub release

1. Push the project to GitHub.
2. Create a tag such as `v1.2.0`.
3. Create a GitHub Release for that tag.
4. Upload `bin/smart-html-css-intellisense-1.2.0.vsix` as a release asset.
5. Include the release notes from `CHANGELOG.md`.

## Limitations

- This is a completion helper, not a full HTML/CSS parser, validator, formatter, or language server.
- Attribute, value, and CSS catalogues are curated; uncommon or newly standardized items may be missing.
- VS Code extensions can contribute their own suggestions. This extension cannot remove items contributed by unrelated providers.
- Context detection is lightweight and may be less accurate in malformed markup, embedded languages, or complex templating files.
- No live VS Code GUI integration test is run by the repository's basic Node test suite; use the Extension Development Host for manual end-to-end validation.

## License

MIT. See [LICENSE](LICENSE).
