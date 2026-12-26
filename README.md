# Team Lex — Virtual Law Office

React + Three.js 3D executive office, Supabase Realtime status feed, GitHub Pages frontend. No login is needed for the read-only presence view.

Live presence is a minimal public projection containing only the six agent IDs, observed status, verification time and expiration. The private publisher table remains inaccessible to anonymous browsers. Client names, case details, documents, task content and secret/service keys never enter the public build. Unknown/stale data is visibly labeled; the app does not simulate work. The owner's visitor avatar is manually controlled, not an AI agent.

## Procedural executive office

Seeded geometry and surface generation provide varied legal volumes, beveled walnut furniture, textured upholstery, polished stone and woven carpets. Repeating book spines, keyboard keys and architectural fluting use instanced meshes; the cabinet footprints, seating coordinates, navigation and presence feed are unchanged.

## Local development
npm ci; npm test; npm run dev; npm run build.

## Deployment
GitHub Pages serves main → /docs. Build and test, replace docs/ with dist/, preserving .nojekyll, then commit and publish. Source is in src/.

## Presence feed
Migrations in supabase/ provision an administrator-only publisher table and a public read-only presence projection with RLS and Realtime. Only trusted administrator/server-side publishers may write. Publish actual observed start/completion/blocker events with bounded freshness. Expiration means Unknown. The native agent feed is event-driven from observed task assignments; continuous external telemetry has not been established.
