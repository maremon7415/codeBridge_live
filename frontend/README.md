# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Production checklist ✅

- Set `VITE_API_URL` in production (see `.env.production.example`). This should point to your backend API base URL (e.g., `https://api.mycodebridge.app`).
- Build the app: `npm run build` and serve `dist/` with a static host or CDN.
- Ensure CORS is configured on the backend to allow your frontend origin.
- Add runtime monitoring and error reporting (Sentry, LogRocket, etc.) in production.
- Consider enabling HTTP caching and using a CDN for static assets.
- Use code-splitting (already applied for heavy deps like Monaco) and lazy-load large components where possible.
- Verify environment-specific secrets (Clerk, Stream API keys) are only present on the server side.
