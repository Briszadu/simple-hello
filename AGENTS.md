# Project guidance

- Keep a `build:dev` script for the platform's development-mode publishing check.
- Use explicit relative TypeScript path mappings without `baseUrl` for compatibility with the platform typechecker.
- Keep tracking pixel image fallbacks inside `<body>`, not `<head>`, so Vite can parse valid HTML during publishing.