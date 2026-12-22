# 04 — Motion

Live Baseten motion is specific: canvas shimmer, a scroll-linked headline fade, hover menus, and chevron buttons. This clone rebuilds those moments in CSS and canvas. Transitions.dev recipes stay only where they still match a live interaction.

| Moment | Where it shows up |
| --- | --- |
| texts reveal | Home hero lines |
| scroll color fade | Home “Scale beyond the frontier…” copy in `src/components/Reveal.tsx` |
| canvas idle shimmer | `IsoCanvas` pauses when offscreen |
| menu dropdown | Products and Resources panels, hover on desktop |
| button chevron | Split buttons nudge the arrow cell on hover |
| product switcher | Home workload scene redraws when the left list changes |
| accordion | Security FAQ and book FAQs |
| focus ring | Buttons, inputs, menu triggers |
| route enter | A short fade in `Shell` |

`prefers-reduced-motion` freezes the canvas on a still frame, skips the scroll fade, and honors the recipe CSS through `html[data-reduced-motion="true"]`.

The rule: motion should explain a state change or the live page’s own idle art. A generic blur-in is the wrong default.

Next: [05-routing.md](./05-routing.md)
