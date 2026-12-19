# Meru Admin

## Development Environment

Install [mise](https://mise.jdx.dev/) and run `mise install` in the project root. This installs the Node and pnpm versions pinned in `mise.toml`.

```sh
mise install
pnpm install
pnpm dev
```

That's it!

- Admin: http://localhost:3000

### Changing the Node or pnpm version

`mise.toml` is the single source of truth for the Node and pnpm versions. Local development, GitHub Actions, and the Docker image all use the versions pinned there.

1. Edit `node_version` or `pnpm_version` in `mise.toml`.
2. Run `mise install`. A postinstall hook (`mise/tasks/sync-tool-versions`) rewrites `packageManager` and `engines.node` in `package.json` and the `FROM` line in `Dockerfile` to match.
3. Commit the synced files alongside `mise.toml`.

### Client architecture

- `/pages` — a single component that dynamically generates static pages for all routes.
- `/components` — all React components for generating portions of static pages. These are further organized by type (see below).
- `/lib` — shared API, routing, auth, and theme code, plus the ESLint config in `/lib/lint`.
- `/theme` — global styles, mixins, and font files. Component styles are defined in the same directory as their components using `styled-components`, and are compiled into a single stylesheet on the server.
- `/types` — reusuable types for recurring data structures like pages, images, locales, etc.
- `/public` — static assets like favicons that are passed directly to the output directory without hashing.

### Component architecture

The components are separated out into these folders:

- `/atomic/` - Small, reusable components such as links, buttons, and inputs. Should not be tied to any particular routes, models, or other api data.
- `/auth/` - Shared authentication components
- `/composed/` - Larger, reusable composed components such as page layouts. Can be tied to api data structures.
- `/factories/` - Mapped components with shared props, such as icons
- `/form/` - Form atomics and scaffolding
- `/layout/` - Small reusable layout components such as grids and cards
- `/global/` - Composed, app wide components, that are visible on every page
- `/svgs/` - Svgs, such as icons and logos

Folders are lower case if they contain a collection of components, and camel case if they contain one component or a component with parent/child relationships. Components can be grouped into sub folders, ie `/atomic/buttons/` and `/composed/entities/`, but further nesting should be avoided.

Folders that contain many components should have an `index.ts` file with default exports. Single components should be in a camel cased folder, with an index, stories, and styles file (if applicable). For example:

```
components/global/Header
index.tsx // Exports the component
Header.tsx // Defines the component
styles.ts // Styled components
```

### Browser support

- Edge (Chromium latest)
- Firefox (Windows and OSX)
- Chrome (Windows and OSX)
- Safari
- Latest release of Safari on iOS and Chrome on Android
