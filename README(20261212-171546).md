# json-renderers-build-simple

A small, declarative renderer in the KeshavSoft JSON-renderers family.

The current **v2 public entry point builds `<option>` specifications and inserts them into an existing `<select>` element**. It does not create the `<select>` element itself yet.

- **Current implemented renderer:** `selectOptionsOnly`
- **Input:** an array of option values
- **Output:** option elements appended to a target element through `@keshavsoft/json-to-dom`
- **Browser bundle:** `docs/dist/v2/min.js`
- **Live example:** [GitHub Pages documentation](https://keshavsoft.github.io/json-renderers-build-simple/)

> Scope note: the source tree also contains a v1 renderer set with additional historical renderers. The package root (`src/index.js`) exports v2, so this README documents the current root API rather than presenting the v1 code as part of the active v2 API.

## Installation

```bash
npm install json-renderers-build-simple
```

## Quick start

The target `<select>` must already exist in the page:

```html
<select id="itemSelect" class="form-select"></select>
```

Call the renderer with an array of strings and the target element ID:

```js
import render from "json-renderers-build-simple";

const options = [
  "itemName",
  "baseUnit",
  "batches"
];

render({
  type: "selectOptionsOnly",
  raka: options,
  targetHtmlId: "itemSelect"
});
```

The renderer creates an option for each array item. Each item is used as both the option's text and its `value`.

## API

### `render(config)`

| Property | Required | Description |
| --- | --- | --- |
| `type` | Yes | Currently supported value: `selectOptionsOnly`. |
| `raka` | Yes | Array of values used to build the options. |
| `targetHtmlId` | Yes | ID of the existing DOM element that receives the generated options. |
| `appendPosition` | No | Passed to `@keshavsoft/json-to-dom`; defaults to `"replace"`. |
| `classToApply` | No | Class value passed to the DOM insertion layer. Defaults to an empty string. |
| `showLog` | No | Enables diagnostic logging when truthy. |

### Example configuration

```js
render({
  type: "selectOptionsOnly",
  raka: ["Apple", "Orange", "Mango"],
  targetHtmlId: "fruitSelect",
  appendPosition: "replace",
  showLog: false
});
```

### Input and generated option shape

Input:

```js
["Apple", "Orange", "Mango"]
```

Conceptual output:

```html
<option value="Apple">Apple</option>
<option value="Orange">Orange</option>
<option value="Mango">Mango</option>
```

The renderer generates option nodes; it does not create a surrounding `<select>` node.

## Browser usage

The repository includes a prebuilt ES module bundle at `docs/dist/v2/min.js`.

```html
<select id="itemSelect" class="form-select"></select>

<script type="module">
  import render from "./dist/v2/min.js";

  render({
    type: "selectOptionsOnly",
    raka: ["itemName", "baseUnit", "batches"],
    targetHtmlId: "itemSelect"
  });
</script>
```

For a complete page, open [`docs/index.html`](./docs/index.html) or visit the GitHub Pages site.

## Current scope and limitations

The current v2 renderer map contains one renderer:

- `selectOptionsOnly` — builds option elements and inserts them into an existing target element.

The current v2 entry point does **not** expose a `select` renderer that creates a complete select control. The v1 source folder contains older renderer implementations, but they are not exported by the package root.

The current option template uses each input item as a plain value. Object-based option records (for example, separate `label` and `value` properties), selected-state configuration, placeholder options, and automatic `<select>` creation are not part of the current v2 implementation.

## Repository layout

```text
.
├── src/
│   ├── index.js                 # Package entry; exports v2
│   ├── v2/
│   │   ├── index.js             # Current public renderer
│   │   ├── selectOptionsOnly/   # Option specification builder
│   │   └── register/            # Browser global registration and metadata
│   └── v1/                      # Earlier renderer implementation
├── samples/
│   ├── v1/                      # Source-level option generation sample
│   └── v2/                      # Browser sample using the built bundle
└── docs/
    ├── index.html               # GitHub Pages documentation and live demo
    └── dist/
        └── v2/min.js            # Browser ES module bundle
```

## Browser global

When the module is loaded, the renderer also registers itself at:

```js
globalThis.ks.jsonRenderers.build.simple
```

The registered object contains `meta` and `render`.

## Development

```bash
npm install
npm run build
```

The build script runs `@keshavsoft/build-cli`.

## Related packages

- [`@keshavsoft/json-to-dom`](https://www.npmjs.com/package/@keshavsoft/json-to-dom) — converts JSON element specifications into DOM nodes and inserts them into the page.
- [`declarative-spec`](https://www.npmjs.com/package/declarative-spec) — supplies the declarative option template.
- [`json-transformer-funcs-one-dimension`](https://www.npmjs.com/package/json-transformer-funcs-one-dimension) — applies the option template to the input collection.

## License

MIT
