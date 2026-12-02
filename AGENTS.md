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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Backend is the user's own Firebase project (Auth + Firestore), loaded lazily via `src/lib/firebase.ts` in the browser only; do not add Lovable Cloud. Why: user chose Firebase and has existing data there.
- Progress shape `users/{uid}.progress = {d,w,r,n}` and item IDs in `src/lib/catalog.ts` must stay compatible with the legacy HTML tracker. Why: preserves existing saved progress.
- Keep catalog display ordering in `sortOrder` and derived display sections, never by rewriting item IDs or stored progress keys. Why: display changes must preserve legacy progress compatibility.
- Keep legal pages as separate TanStack route files linked from the shared footer. Why: each policy page needs its own URL and page metadata.
- Share progress through the browser-safe catalog bitset and a read-only /share route; exclude notes, ratings and account identifiers to protect private data.
- Keep installation prompts in InstallButton and cache only app assets, public navigation and poster/font media in the service worker; never cache account API traffic.
- Release mode groups the existing stable year-sorted catalog by year, not exact release date; the source catalog has only release years.
