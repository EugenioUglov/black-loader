# black-loader Test Project

This project demonstrates how to test the [black-loader](https://www.npmjs.com/package/black-loader) npm package — a loading screen component for web applications that blocks UI interactions during asynchronous operations.

## What is black-loader?

`black-loader` provides a loader overlay that covers a target DOM element and blocks user interactions while async operations are in progress.

**Key features:**
- Shows/hides a loading spinner overlay on any DOM element
- Blocks page interactions during loading
- Works as ES module, CommonJS, or via script tag
- CSS and HTML assets are bundled directly in the package

## Project Structure

```
test-black-loader/
├── index.html              # HTML entry point
├── package.json            # Project configuration and scripts
├── README.md               # This file
├── test-node.mjs           # Node.js import test
├── src/
│   ├── main.js             # Main application code
│   └── style.css           # Application styles
└── node_modules/
    ├── black-loader/       # Installed package (v2.0.1)
    └── vite/               # Bundler
```

## Installation

```bash
npm install
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server at http://localhost:5173 |
| `npm run build` | Build for production (output to `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run test:node` | Run Node.js import test |

## Usage

### With bundler (Vite/Webpack/Rollup)

```javascript
import BlackLoaderBootstrapper from 'black-loader';

const controller = await BlackLoaderBootstrapper.create({
  domElement: document.getElementById('loaderTarget'),
});

// Show loader
controller.startLoading();

// Hide loader after async operation
setTimeout(() => {
  controller.stopLoading();
}, 3000);
```

### API

#### `BlackLoaderBootstrapper.create({ domElement } | { targetId })`

Initializes the loader component on a target element.

| Parameter | Type | Description |
|-----------|------|-------------|
| `domElement` | `HTMLElement` | The DOM element where the loader is injected and shown. |
| `targetId` | `string` | ID of the target element (used if `domElement` is not provided). |

**Returns:** `Promise<BlackLoaderController>`

#### `BlackLoaderController`

| Method | Description |
|--------|-------------|
| `startLoading()` | Shows the loader overlay and blocks interactions. |
| `stopLoading()` | Hides the loader overlay and restores interactions. |

## How to Test

### 1. Start the dev server

```bash
npm run dev
```

Open http://localhost:5173/ in your browser.

### 2. Run the tests

The test page provides three buttons:

- **Show Loader** — activates the overlay on the target element
- **Hide Loader** — removes the overlay
- **Auto Test (3 sec)** — automatically shows and hides the loader with a 3-second delay

Watch the log panel on the page for real-time action messages.

### 3. Node.js import test

```bash
npm run test:node
```

This verifies that the module imports correctly in Node.js (it will throw `document is not defined` because black-loader requires a browser DOM environment).

## Requirements

- A DOM environment (browser)
- Node.js 18+ for development tooling

## License

MIT