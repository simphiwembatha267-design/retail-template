<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Static hosting: `bun run build:static` (GH_PAGES=true) builds a client-only SPA into `dist/client` for GitHub Pages; normal builds stay SSR on Lovable. Why: keeps one codebase deployable to both. GitHub Actions derives the repo subpath from `GITHUB_REPOSITORY`; set `GH_PAGES_BASE_PATH=/` for a custom domain. Keep the app free of server functions/server routes or the static build loses them.
- App images that must work on static hosts are bundled from `src/assets/*` (not Lovable CDN `.asset.json` pointers), since `/__l5e/assets-v1/` URLs only resolve on Lovable hosting.
