<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Restaurant frontend architecture
- Preserve TanStack Start, its generated routing, and TypeScript route modules because the workspace requires this runtime.
- Keep restaurant facts and illustrative samples in shared data modules and access adapters in services; this avoids duplicated content and permits the owner's Express backend to replace preview data.
- Use Motion for React for all animated interactions and i18next for the three public languages; honor reduced-motion preferences.
- Keep public subjects on dedicated pages and shared scroll scenes in the scene module; boundary wheel, swipe and keyboard navigation lives in scroll-navigation and preserves native scrolling within each page.
- Keep the final-page return control and rocket animation in the scene module; navigate home only after launch completes, or immediately for reduced motion, to preserve a coherent accessible return flow.
- Read reduced-motion preferences through the hydration-safe shared hook; matching the initial server and browser preference prevents animation markup mismatches.
- Enable the decorative drink cursor only for fine pointers, leaving text entry and touch controls native; this preserves usability across devices.
- Reuse food symbols for cursor cycling, page transitions and offline feedback; mount the connectivity monitor in the root shell and show the global screen only from browser online/offline state, never route, image or API status, so pending and failed content stays separate.
- The owner workspace is a public frontend preview with ephemeral state, not authentication; never store private data or imply that preview edits publish content.
- Keep owner-provided Express/MongoDB/Cloudinary integration external; do not add a second backend or browser-held private credentials.
