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
