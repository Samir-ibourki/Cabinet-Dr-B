# Dr. Bouchra El Berhichi — Master Design System

**Phase:** 1 — Design intelligence and creative direction  
**Status:** Proposed design foundation — awaiting final approval  
**Product:** French-language, one-page medical showcase for a physical specialist clinic in Inezgane, Morocco

## Product and experience contract

This is an informational website for patients, families, referred visitors, and healthcare professionals. Its jobs are to identify the doctor and her specialties, present the approved practice information, build familiarity with the clinic, and make contact or directions easy to find. The next step is an offline contact with the clinic; the site itself does not provide booking, consultation, diagnosis, accounts, or health-data collection.

Treat `src/utils/utils.ts` as the content source of truth. Reuse its approved strings, arrays, links, contact values, and image references through imports. Change their visual hierarchy and presentation only; do not duplicate, invent, or silently rewrite medical or professional information.

## Project governance and skill responsibilities

The approved project brief, content in `utils.ts`, and visual decisions in this `MASTER.md` define the project. Skills provide specialist guidance; none of them supplies a template or overrides the project’s identity, audience, content, or scope.

- **UI UX Pro Max:** use for design intelligence, healthcare UX patterns, typography/color research, landing-page composition, and design-system recommendations. Evaluate each result against this clinic and keep the approved visual identity unless the owner approves a change.
- **Frontend UI Engineering:** use for React architecture, semantic structure, responsive behavior, accessibility, performance, and implementation quality. It guides how the approved design is built; it does not select a replacement art direction.
- **Emil Kowalski skills:** select only the relevant motion or interaction skill for the task. Use them to decide whether motion helps, then to shape and refine an approved interaction. Keep the site’s motion restrained and useful.

Apply professional judgment when a skill recommendation conflicts with this system. Preserve the approved choice, explain any important deviation and its reason, and ask for approval before changing the palette, typography, art direction, content meaning, or project scope.

## 1. Creative direction and design principles

### The clinic as its own signature

The real practice gives this site its identity. Its reception, consultation room, and examination room should feel like an invitation to a real place, not stock imagery behind a generic healthcare template. The visual character is **calm, precise, human, locally grounded, and editorial**.

1. **Lead with the real place.** Use the approved clinic photographs as the strongest visual evidence. Let the patient recognize the environment before decorative medical graphics.
2. **Make the first screen useful.** The doctor’s name, both specialties, Inezgane, and a clear contact or directions path should be understood without scrolling.
3. **Build trust with structure.** Group specialties, services and examinations, professional background, clinic photos, FAQs, and practical contact information under plain headings.
4. **Use editorial contrast with restraint.** Pair expressive serif headings with highly readable sans-serif information. Vary section composition and image scale, while keeping type, alignment, color, and spacing consistent.
5. **Keep the site quiet and direct.** The purpose is clear information and the next appropriate step. Avoid urgency, exaggerated claims, unsupported proof points, and decorative motion.

## 2. Website visual identity

### Identity expression

- **Tone:** professional, warm, assured, and plain-spoken.
- **Surface character:** warm limestone and porcelain, grounded by deep blue text.
- **Human accent:** the approved rose appears sparingly alongside the mark and clinic photography; teal adds a clinical, respiratory cue.
- **Shape language:** mostly open layouts, fine separators, and modest corner radii. Images may have a soft corner; avoid turning every piece of information into a rounded card.
- **Depth:** use spacing, image scale, and background changes for hierarchy. Shadows and gradients are not default tools.
- **Icon language:** consistent, simple line icons. Prefer an icon beside a visible label; never make an icon the only way to understand a medical service or action.

### Semantic color tokens

The hex values below are the approved palette. Semantic tokens may reference these values; do not introduce a competing palette.

| Token | Value | Role |
| --- | --- | --- |
| `--color-canvas` | `#F5F1E8` Limestone | Main page and section background |
| `--color-surface` | `#FFFEFC` Porcelain | Reading surfaces, image captions, and contained information |
| `--color-text-primary` | `#173D55` Deep blue | Headings, body text, navigation, and links |
| `--color-accent-teal` | `#3D8CA0` Teal | Large accents, line icons, markers, and non-text emphasis |
| `--color-accent-rose` | `#CC5778` Rose | Small brand accents and decorative marks |
| `--color-accent-rose-strong` | `#963650` Dark rose | Text accent or secondary emphasis when needed |
| `--color-action` | `#173D55` Deep blue | Primary call-to-action background |
| `--color-action-text` | `#FFFEFC` Porcelain | Text on the primary call to action |
| `--color-focus` | `#173D55` Deep blue | Visible keyboard focus outline |
| `--color-control-border` | `#3D8CA0` Teal | Boundaries for controls when a boundary is needed |

**Contrast guidance:** Deep blue provides approximately 10.15:1 contrast on Limestone and 11.35:1 on Porcelain. Dark rose provides approximately 6.34:1 and 7.09:1 respectively. Teal provides approximately 3.41:1 and 3.82:1; rose provides approximately 3.58:1 and 4.01:1. Therefore, teal and rose are not normal-size body-text colors. Use deep blue for body text and ordinary links; use dark rose when colored text is necessary. The primary deep-blue action with porcelain text has ample contrast. Check every final foreground/background pairing, including focus and hover states.

Do not use color alone to communicate specialty, state, focus, or action. Pair color with labels, shape, underlining, or another visible cue.

## 3. Typography system and hierarchy

The approved type pair is **Newsreader** for headings and **Source Sans 3** for body and interface text. UI UX Pro Max returned Newsreader in an editorial pairing and Source Sans 3 in an accessible, professional pairing; this supports their separate roles. Keep the approved pair rather than replacing it with the tool’s alternative fonts.

| Role | Typeface | Desktop size / line-height | Small-screen size / line-height | Use |
| --- | --- | --- | --- | --- |
| Hero title / H1 | Newsreader, 500–600 | 56–64px / 1.04–1.1 | 40–48px / 1.08–1.12 | One clear page-level title |
| Section heading / H2 | Newsreader, 500–600 | 40–48px / 1.1–1.18 | 32–38px / 1.12–1.2 | Major content sections |
| Subheading / H3 | Newsreader, 500–600 | 26–30px / 1.2 | 23–27px / 1.22 | Specialty and content-group titles |
| Lead | Source Sans 3, 400–500 | 19–20px / 1.5 | 18px / 1.5 | Introductory copy |
| Body | Source Sans 3, 400 | 16–18px / 1.55–1.7 | 16px / 1.55–1.7 | Explanations and practical information |
| Navigation / controls | Source Sans 3, 600 | 16px / 1.35 | 16px / 1.35 | Links and actions |
| Eyebrow / secondary label | Source Sans 3, 600 | 14px / 1.35 | 14px / 1.35 | Short section labels, never essential copy |

Keep body text at 16px or larger, and long paragraphs around 60–70 characters per line. Use Newsreader for display hierarchy, not for dense service details. Preserve French accents and normal French sentence casing; do not force long navigation or medical terms into all caps. Load real font weights with a sensible Georgia/serif and system-sans fallback so the layout remains legible if the web fonts are unavailable.

## 4. Spacing scale

Use a 4px base with an 8px rhythm for most layout decisions. Do not add arbitrary one-off values when a scale step works.

| Token | Value | Typical use |
| --- | --- | --- |
| `space-1` | 4px | Fine icon/text alignment |
| `space-2` | 8px | Tight label and control gaps |
| `space-3` | 12px | Compact component spacing |
| `space-4` | 16px | Standard text and control spacing |
| `space-6` | 24px | Related content groups |
| `space-8` | 32px | Component padding and small section gaps |
| `space-12` | 48px | Major content grouping |
| `space-16` | 64px | Compact section separation |
| `space-20` | 80px | Standard desktop section separation |
| `space-24` | 96px | Large editorial section separation |

On phones, section spacing is usually 56–72px. On wider screens, use 80–112px according to content density. Keep smaller gaps inside related groups and reserve the largest gaps for transitions between sections.

## 5. Layout and container rules

- **Main container:** max-width 1200px, centered. Use 20px minimum side gutters on narrow screens, 32px on tablets, and 40–48px on wide screens.
- **Reading measure:** 60–70ch for prose; shorter measures for captions and supporting notes.
- **Breakpoints:** 640px, 768px, 1024px, and 1280px. These are layout transitions, not fixed device assumptions.
- **Navigation:** one clear horizontal row on larger screens; a compact, labelled, keyboard-operable menu on narrow screens. Keep all approved anchor destinations reachable. If the header is sticky, anchor targets need enough scroll offset so headings are not covered.
- **Hero:** keep the approved desktop composition unchanged: concise identity and location copy beside a prominent real clinic image. On small screens, make the clinic photograph the main visual element and overlap its lower edge with an opaque identity panel. Keep the doctor’s name, both specialties, and location clearly readable with sufficient contrast; position the panel so it does not obscure important photographic context. Keep contact and directions actions visible without turning the hero into a booking funnel.
- **Specialties:** present pneumology and allergology as two distinct, easy-to-scan groups. Use clear headings, short approved descriptions, and readable service/examination lists. Stack groups on narrow screens; do not compress the details into tiny cards.
- **Doctor profile:** use the approved professional background with a simple vertical or grouped reading order. Preserve its meaning and avoid decorative credential badges.
- **Clinic:** vary image size and placement to create an editorial gallery. A larger lead image with smaller supporting images is preferred to a carousel or repetitive equal-card grid.
- **FAQ:** use a plainly labelled disclosure pattern. Answers must remain readable and keyboard accessible; animation is optional.
- **Contact and directions:** place phone, WhatsApp, address, hours, and directions in a clear practical grouping. Keep a text address and direct directions link available even if a map embed is present.
- **Responsive behavior:** no horizontal page scrolling. Let long French labels wrap cleanly, preserve list order, and avoid image crops that hide the room or equipment being identified.

## 6. Photography and image treatment

Clinic photography is the main visual signature. The approved references in `src/utils/utils.ts` map `img2.jpg` to the consultation space, `br.jpg` to reception, and `img3.jpg` to examination equipment. Let the photograph’s natural warm wood, limestone, and teal details inform the interface; do not apply heavy filters, color overlays, artificial blur, or stock-style framing.

- Use the consultation image as the strongest large-format image where the composition allows.
- Use reception and examination images to make the visit and equipment more familiar.
- Choose crops deliberately with `object-position`; preserve useful room context and avoid relying on a single crop across every breakpoint.
- Keep meaningful images in the document flow with descriptive alt text. Use empty alt only for purely decorative details.
- Reserve image dimensions/aspect ratios to prevent layout shift. Load below-the-fold photos lazily; keep the hero image prioritized.
- Do not put essential copy directly over a photo unless a tested opaque surface provides the required text contrast.

## 7. Component design principles

- Build page sections from small, named React components with one clear responsibility. Prefer semantic HTML and composition over a large configurable component.
- Keep content separate from presentation. Import the approved `utils.ts` data instead of retyping it into components.
- Use links for navigation and destinations, and buttons for actions that change interface state. Use descriptive visible labels, not icon-only controls.
- Keep specialty information in open, readable groups rather than a wall of uniform cards. Use dividers, headings, and spacing to establish the structure.
- Treat the navigation, section heading, image-and-copy block, specialty list, FAQ disclosure, contact action, and address/map grouping as the core reusable patterns.
- Keep decorative borders and corner radii consistent. Use strong boundaries on interactive controls and lighter separators between non-interactive content.
- Use one consistent line-icon family. Keep icon weight and size steady; hide a purely redundant icon from assistive technology when a visible text label already names it.
- Keep `utils.ts` as the source for destinations and contact details. Do not add a patient message form, booking flow, account, or health-data input.

## 8. Motion and interaction principles

Motion should explain a state change, confirm an action, or preserve spatial context. Static, immediately usable content is the default for this one-page information site.

- Do not animate every section as the visitor scrolls. Avoid parallax, looping decoration, animated counters, and word-by-word text effects.
- If a first-load entrance is later justified, give the hero one restrained entrance. Do not animate the container and stagger every child as a second entrance.
- Frequent actions such as anchor navigation and opening the compact navigation should feel immediate. Never delay access to visible information or contact controls.
- Use small color/opacity or transform feedback without moving surrounding layout. Keep ordinary UI transitions around 140–220ms; reserve longer timing for a component whose state change needs it.
- Use CSS transitions for simple feedback. GSAP is installed, but use it only if a later, specific interaction genuinely needs coordinated choreography.
- FAQ expansion may use a modest height/opacity transition only if it remains readable, reversible, and keyboard accessible.
- Under `prefers-reduced-motion: reduce`, remove nonessential travel and stagger; keep state changes and focus feedback obvious.

## 9. Accessibility requirements

- Meet WCAG AA text contrast: at least 4.5:1 for normal text and 3:1 for large text. Check the rendered color pairings rather than judging by hue.
- Set the document language to French. Use one H1, followed by section H2s and nested H3s in a logical order.
- Provide a skip link, semantic header/nav/main/footer landmarks, visible keyboard focus, and a tab order matching the visual reading order.
- Make every menu, disclosure, link, and contact action keyboard-operable. Expose expanded/collapsed state when a custom disclosure is used.
- Aim for touch areas of at least 44×44px, with enough space between adjacent actions. Do not rely on hover to reveal essential information.
- Give meaningful clinic photographs descriptive alt text. Ensure accessible names for controls, maps, and icon buttons; hide only decorative or redundant icons.
- Do not communicate meaning by color alone. Preserve zoom and ensure readable reflow at narrow widths.
- Reserve space for images and embeds. Keep text and contact details available when a map or remote font does not load.
- Respect reduced-motion preferences. No essential information should be hidden until an animation completes.

## 10. Anti-patterns to avoid

- Generic medical-template hero art that competes with the real clinic.
- Heavy gradients, glass effects, excessive shadows, or oversized rounded cards.
- A repetitive 3-up card grid for every section.
- Unverified medical claims, statistics, testimonials, credentials, or service descriptions.
- A sales-led or urgent booking funnel, repeated sticky booking prompts, or forms that collect patient information.
- Small, low-contrast text or rose/teal body copy on the approved light surfaces.
- Essential text over busy photos, map-only directions, hover-only controls, or missing focus styles.
- Continuous motion, parallax, automatic carousels, and staggered entrances that delay reading or contact.

## 11. Implementation quality checklist

- [ ] Use the six approved page areas in order: navigation/hero, specialties, doctor, clinic, FAQ, contact/location.
- [ ] Use the approved French copy and all repeated content from `src/utils/utils.ts`; preserve meaning.
- [ ] Keep the doctor’s identity, both specialties, location, and a clear next step visible in the first screen.
- [ ] Apply Newsreader to headings and Source Sans 3 to body/UI text with working fallbacks.
- [ ] Use only approved palette colors and verify the actual text, control, hover, and focus contrast.
- [ ] Follow the spacing scale and container rules; avoid horizontal overflow at 320px, 375px, 768px, 1024px, and 1440px.
- [ ] Use the approved clinic photographs with intentional crops, descriptive alternatives, and reserved dimensions.
- [ ] Use semantic landmarks, a skip link, ordered headings, keyboard-accessible controls, visible focus, and touch-friendly targets.
- [ ] Keep phone, WhatsApp, map, address, and hours sourced from `utils.ts`; never rely on an embedded map alone.
- [ ] Ensure reduced-motion settings remove nonessential motion and that no content depends on animation.
- [ ] Keep the site informational: no online booking interface, telemedicine, diagnosis, patient account, patient data form, or medical-record feature.
- [ ] Add no library or animation unless a later implementation requirement justifies it.

## Incremental implementation and review gate

Implementation proceeds one component at a time. Complete and review a component before starting another; do not bundle multiple components or major visual decisions into one iteration.

For each component:

1. Keep the approved palette, typography, art direction, and source content intact. Apply responsive, semantic, keyboard, reduced-motion, and performance requirements from the start.
2. Render the component in the running site and inspect its actual appearance on a phone-sized viewport (375px) and a desktop viewport (1440px). Check the relevant intermediate breakpoints when the layout changes.
3. Report what was implemented and how it behaved on both viewports. Explain any meaningful deviation from a skill recommendation or this design system.
4. Stop and wait for the owner’s feedback before beginning the next component or making another major design decision.

Do not start implementation during this design-system phase. Treat approval of this foundation as approval of the direction, not automatic approval to build several components at once.

## Research references

- [Landgoed van Maurik](https://landgoedvanmaurik.nl/) — reference for place-led storytelling and varied image/text pacing.
- [São Tomé & Príncipe Citizenship by Investment Program](https://cip.gov.st/) — reference for clear topic grouping and scannable navigation hierarchy.
- [PL Group](https://www.plgroup.com/) — reference for consistent typographic rhythm and institutional tone.
- UI UX Pro Max local design-system, product, landing, typography, UX, and React searches — used as recommendations, with the approved palette, type pair, content, and no-booking scope taking precedence.
- Frontend UI Engineering guidance — used for semantic structure, small components, responsive layout, contrast, and avoiding generic template patterns.
- Emil Kowalski `find-animation-opportunities`, `choreograph`, and `animate` guidance — useful later to decide whether motion earns a place, coordinate any multi-element transition, and implement only the necessary interaction. Here they informed restraint, purposeful motion, immediate interaction, and reduced-motion behavior. `animation-vocabulary` is a terminology reference only; it does not select the site’s motion direction.
