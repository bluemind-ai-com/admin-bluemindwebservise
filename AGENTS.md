# BlueMind Workspace design rules

- Reuse `public/workspace-header.mjs` and `public/workspace-header.css` for the public Workspace header and navigation; do not duplicate them in new pages.
- Load `public/workspace-design-system.css` after page styles on Workspace frontend pages. The shared hover token is `#80BCE8`, with smooth transitions and reduced-motion support. Exclude the BlueMind logo and name from hover colors: keep the original logo blue and the name black (`#000000`) in every state.
- Header navigation, sign-in, and language trigger hover use text/icon color `#4494D8` without a colored background. Mega-menu links use `#80BCE8` text and a small animated right arrow after the label, without a background or layout shift. Language names use `#4494D8` text only, with their selection mark preserved. Use the shared header for these rules across Workspace pages.
- Load `public/workspace-input-modality.js` along with the shared design system on Workspace pages. Text fields keep their original borders without extra focus rings or shadows for pointer input; keyboard navigation must retain a visible focus indicator. The language search uses its existing close control, not the browser's search-clear button.
- Use the shared header dropdown motion: white header, downward opening, upward closing before the header becomes transparent; respect reduced motion and keyboard access. Keep the mega-menu container stable when changing sections.
- Pricing is a direct navigation link, not a dropdown item. Preserve existing route destinations.
- Do not apply these frontend rules to the original company administration interface without an explicit request. Do not alter backend, authentication, or the animated background for design-system work.
