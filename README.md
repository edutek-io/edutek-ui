# @edutek-io/ui

Small, dependency-light React components extracted from the [Edutek](https://edutek.io) website.
They are styled with [Tailwind CSS](https://tailwindcss.com) and designed to be copied or imported
into any React / Next.js project.

> Status: early extraction (v0.1). The API is not stable yet and the package is not published to npm.

## Components

| Group | Components |
|---|---|
| Actions | `Button`, `ButtonGradient`, `SwitchCustom`, `Options` |
| Forms | `Input`, `InputGroup`, `CheckBox` |
| Display | `Badge`, `Breadcrumb`, `Container`, `Star`, `GoTop` |
| Cards | `FeatureCard`, `IntroCard`, `QACard` |
| Overlays | `Modal`, `ModalTitle`, `ModalConfirm` |
| Data | `Table`, `SimpleCell`, `TablePagination` |
| Feedback | `LoadingComponent`, `SpinnerCustom`, `SpinnerLoading` |

All components are self-contained: they do not call any API, read any store or use project-specific
configuration. Text is passed in through props.

## Requirements

Peer dependencies: `react`, `react-dom`, `next` (only `Breadcrumb`, `FeatureCard`, `IntroCard`
use `next/link` / `next/image`), `classnames`, `prop-types`, `@headlessui/react`, `react-feather`,
`react-icons`, `react-paginate`.

## Usage

```js
// tailwind.config.js
module.exports = {
  presets: [require('./path/to/edutek-ui/tailwind-preset')],
  content: ['./pages/**/*.js', './path/to/edutek-ui/src/**/*.js'],
}
```

```js
// _app.js
import 'path/to/edutek-ui/styles/theme.css' // colour tokens + a few helper classes
```

```js
import { Button, Modal, Input } from 'path/to/edutek-ui/src'

export default function Example() {
  return <Button onClick={() => alert('hi')}>Click me</Button>
}
```

## Development

```bash
npm install
npm run check   # bundles src/index.js with esbuild to catch syntax/import errors
```

## License

[MIT](./LICENSE) © 2019–2026 Edutek Technology Joint Stock Company
