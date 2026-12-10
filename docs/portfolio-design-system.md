# Portfolio UI design system

## References and interpretation

- [Apple Design Resources](https://developer.apple.com/design/resources/), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Motion](https://developer.apple.com/design/human-interface-guidelines/motion): use a distinct control layer, readable content, restrained tactile feedback.
- [Google Material 3](https://developer.android.com/develop/ui/compose/designsystems/material3), [theming](https://developer.android.com/codelabs/m3-design-theming): use consistent component emphasis, typography, shapes, elevation, motion tokens.
- [Tesla website](https://www.tesla.com/), [TDS button anatomy](https://www.mannybecerra.com/posts/tds-ui-button): prioritize the product visual and a small number of actions. The official site is dynamically rendered; the button article is a supplementary source, not a complete official specification.

The following values are original portfolio decisions, not official brand measurements.

## Foundations

- Warm white and neutral blue-gray surfaces; navy ink; blue for primary actions; warm hues only for metadata and existing semantic accents.
- Use the existing Geist font. Keep company marks unmodified and use contain sizing.
- 4/8/12/16/24/32 px spacing rhythm; section spacing responsive.
- Main name: 42–58 px. Section heading: 26–36 px. Project title: 19–23 px. Body: 15–16 px. Metadata: 12–14 px.
- Panels: 16 px radius and a real 1 px rim; controls: 12 px radius, visible 1 px borders, at least 44 px high for main actions. Use a single restrained shadow on metallic panels; do not simulate thickness with stacked shadows.
- Hybrid materials: project, experience, and activity panels use a satin silver-blue gradient clipped to the actual border with a near-white opaque face. Notes, paper reading, contact, expertise, and the sidebar information group use a restrained translucent surface and a thin neutral rim. Blur is progressive enhancement; keep text readable and original logos untouched.

## Motion

- 160 ms control feedback, 280 ms disclosure, shared ease-out curve.
- Press: 0.97 scale. Small actionable buttons lift by 3 px on hover; whole project cards remain stationary. No hover lift on passive text panels or market console. Respect reduced motion.
- Do not obscure content during scrolling or invent animation to show off a component.
- No new dependency, no external brand assets, no changes to project claims.

## Showcase and console

- All featured project cards use a 40:60 media-to-copy column split at desktop widths. Collapse to full-width media above copy on small screens. Preserve the original image aspect ratio via contain sizing.
- Give Case study a tonal primary button; other resources use lower-emphasis outlined buttons. Main page calls to action retain solid blue.
- Market console retains its data and functionality, sharing control radii and comfortable action targets with the rest of the site.
- Company logos: never redraw, crop, recolor or apply visual filters to source assets.

## Liquid Glass controls

- The upstream MIT-licensed shared WebGL2 engine, DOM snapshot, GlassLayer and GlassLens are vendored unchanged at commit 476bd84cf60d344ce76c76625bfde2ece43bfe4b. See src/components/liquid-glass/UPSTREAM.md.
- Use GlassLayer on the homepage main calls to action, CV and primary resource links. Native links retain their navigation semantics. Secondary actions retain the original outlined CSS controls. No UI SDK dependency.
- Market and chart-range selectors use GlassLens and keyboard-operable native radio-role buttons, with a CSS selection highlight at rest or when WebGL2 is unavailable. Financial data and calculations are unchanged.
- Leave content cards opaque or subtly translucent for reading; no full-page refraction. Keep upstream rendering code unchanged. Respect reduced motion and test fallback styling.

### Performance and tint refinement

- Featured case-study buttons and the primary View Projects action use the tinted WebGL material with restrained lighting and no cursor-following light. Unlike clear material, tinted glass does not reconstruct the DOM backdrop or attach its scroll listener. Other resource links and CV links use CSS with the existing native interactions.
- Market selectors retain the upstream GlassLens for genuine travelling refraction. Large panels retain translucent fills but no expensive backdrop filter; sticky navigation uses a near-opaque fill.
- Preserve the upstream renderer unchanged. Actual performance must be measured in a browser, not inferred solely from the reduced rendering workload.

### Unified on-demand actions

All resource links, CV and homepage actions, project Details, mobile Menu, and market utility buttons share a CSS glass material at rest. A single active control mounts the upstream tinted GlassLayer on mouse/pen hover or keyboard focus; switching controls or scrolling releases it. Reduced motion uses CSS only. The market segmented controls retain GlassLens. Ordinary navigation text and content panels are not glass buttons. This replaces the earlier four-button-only policy; no DOM backdrop reconstruction is added to these actions.
