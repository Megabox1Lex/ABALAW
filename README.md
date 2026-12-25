# Team Lex — Virtual Law Office

React + Three.js 3D executive office, private Supabase Realtime status feed, GitHub Pages frontend.

Public preview mode uses fictional status examples; it does not represent live work. Live mode requires authenticated owner access. Unknown/stale data is visibly labeled, never presented as idle or working. The public build contains no client names, case details, documents, or secret/service keys.

## Local development
`npm ci`, `npm test`, `npm run dev`, `npm run build`.

## Deployment
Deploy the static `docs/` build from the main branch using GitHub Pages (Settings → Pages → Deploy from a branch → main → /docs). To update: run `npm ci`, `npm test`, `npm run build`, replace the tracked `docs/` output with `dist/`, preserving `.nojekyll`, then commit. Source is in `src/`.

## Secure feed
The additive migration in `supabase/001_agent_status.sql` provisions a locked status table with owner UUID, authenticated-only RLS and Realtime publication. Authorize the verified owner's UUID using an administrator-only connection after they sign in. Add the actual GitHub Pages URL to allowed Auth redirect URLs. Only trusted administrator/server-side status publishers may update rows; ordinary browser clients can only read assigned rows. Publish observed task start/wait/complete events with bounded freshness; expiration means Unknown. No continuous native-agent telemetry API has been verified. This is an event-driven status integration, not a guarantee that all activity is observable.
