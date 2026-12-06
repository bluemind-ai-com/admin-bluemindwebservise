# BlueMind Workspace design rules

- Reuse `public/workspace-header.mjs` and `public/workspace-header.css` for the public Workspace header and navigation; do not duplicate them in new pages.
- Load `public/workspace-design-system.css` after page styles on Workspace frontend pages. The shared hover token is `#80BCE8`, with smooth transitions and reduced-motion support. Exclude the BlueMind logo and name from hover colors: keep the original logo blue and the name black (`#000000`) in every state.
- Use the shared header dropdown motion: white header, downward opening, upward closing before the header becomes transparent; respect reduced motion and keyboard access. Keep the mega-menu container stable when changing sections.
- Pricing is a direct navigation link, not a dropdown item. Preserve existing route destinations.
- Do not apply these frontend rules to the original company administration interface without an explicit request. Do not alter backend, authentication, or the animated background for design-system work.
