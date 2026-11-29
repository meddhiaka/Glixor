# Storybook + React + TypeScript Setup

## 1. Create the project

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

## 2. Install Storybook

```bash
npx storybook@latest init
```

## 3. Run Storybook

```bash
npm run storybook
```

Runs at `http://localhost:6006`.

## 4. Build Storybook

```bash
npm run build-storybook
```

Outputs static files to `storybook-static/`.
