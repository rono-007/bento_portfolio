# Ranajoy Nag's portfolio

An Astro Bento portfolio for Ranajoy Nag, a software engineer focused on Python, backend development, and applied ML. It uses the responsive grid and theme controls from [Ladvace/astro-bento-portfolio](https://github.com/Ladvace/astro-bento-portfolio).

## Run locally

Use Node.js 26.13.0 (see `.nvmrc`) and pnpm 12.16.1 (pinned in `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Astro normally serves development at `http://localhost:4321`.

## Edit the content

- Update profile details, contact links, technical skills, and Kolkata time settings in `src/site-config.ts`.
- Edit the experience and education cards in `src/pages/index.astro`.
- Edit the four project case studies in `src/data/works/`. The Works page uses each Markdown file’s frontmatter for its card, source link, demo link, and optional year. The Markdown body appears at `/works/<file-name>/`.
- The optional `pnpm site-setup` command updates basic profile fields and writes `SITE_URL` to `.env`.

## Build and deploy

```sh
pnpm check
pnpm build
```

The production build uses the upstream Netlify adapter. Set `SITE_URL` to the deployed origin in the Netlify environment. Astro uses it for canonical URLs, the sitemap, and robots.txt. Builds without a site URL can be reviewed locally and request that search engines skip indexing them.

The portfolio pages can run without a database. If you choose to configure the optional guestbook, see the upstream [database and deployment documentation](https://github.com/Ladvace/astro-bento-portfolio#database-guestbook-optional).

## License

The template is available under the [MIT License](LICENSE) and was created by [Gianmarco Cavallo](https://github.com/Ladvace).
