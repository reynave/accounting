# Design System Document: The Precision Ledger

## 1. Overview & Creative North Star
**Creative North Star: "The Architectural Ledger"**

Accounting software is often burdened by "data-density fatigue"—the result of overwhelming grids and rigid, boxy structures. This design system rejects the "spreadsheet-in-a-browser" aesthetic in favor of **Architectural Clarity**. We treat financial data as a high-end editorial piece: authoritative, spacious, and meticulously structured.

By utilizing intentional asymmetry, tonal layering instead of borders, and a sophisticated typographic scale, we transform a "Simple GL System" into a premium workspace. The goal is to move the user from a state of "data entry" to "financial curation." We achieve this through "The Breathing Grid"—a layout that prioritizes white space and subtle shifts in surface depth to guide the eye without the mental friction of heavy lines.

---

## 2. Colors & Surface Philosophy

### The "No-Line" Rule
To achieve a modern, high-end feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined solely through background color shifts.
- **Example:** A main ledger table should sit on `surface-container-lowest` (#ffffff), placed against a `surface` (#f7f9fb) or `surface-container-low` (#f0f4f7) backdrop.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the following tiers to define importance:
- **Base Level:** `surface` (#f7f9fb) for the main application background.
- **Sectioning:** `surface-container-low` (#f0f4f7) for sidebars or secondary navigation areas.
- **Action Workspace:** `surface-container-lowest` (#ffffff) for primary content cards, data tables, and forms.
- **Emphasis:** `surface-container-high` (#e1e9ee) for inactive states or subtle callouts.

### The "Glass & Gradient" Rule
Standard corporate blues can feel "flat." To add "soul":
- **Main CTAs:** Use a subtle linear gradient from `primary` (#436182) to `primary_dim` (#365575).
- **Floating Overlays:** Use Glassmorphism for modals or pop-overs using `surface_container_lowest` at 80% opacity with a `20px` backdrop-blur. This keeps the user grounded in their previous context.

---

## 3. Typography
Our typography creates an "Editorial Authority." We pair the functional precision of **Inter** with the structural elegance of **Manrope**.

| Role | Token | Font | Size | Weight/Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-md` | Manrope | 2.75rem | Used for high-level dashboard summaries (e.g., Total Assets). |
| **Headline** | `headline-sm` | Manrope | 1.5rem | Section headers. Use `on_surface` for maximum contrast. |
| **Title** | `title-md` | Inter | 1.125rem | Bold, authoritative labels for table headers and card titles. |
| **Body** | `body-md` | Inter | 0.875rem | The workhorse for ledger entries. Optimized for readability. |
| **Label** | `label-sm` | Inter | 0.6875rem | Used for metadata, breadcrumbs, and micro-copy. |

**The Typographic Contrast Rule:** Always pair a `display-lg` numeric value with a `label-md` uppercase descriptor to create a "Museum Label" effect for financial data.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved by "stacking" tones. For a General Ledger entry form:
1. App Background: `surface`
2. Form Container: `surface-container-lowest`
3. Input Fields: `surface-container-low` (creating an "inset" look) or `outline_variant` (Ghost Border).

### Ambient Shadows
Avoid heavy black shadows. Use "Atmospheric Shadows":
- **Token:** `on_surface` at 6% opacity.
- **Properties:** `0px 12px 32px`.
- **Logic:** This mimics natural light, making elements appear to float gently above the surface without creating visual "noise."

### The "Ghost Border" Fallback
If a border is required for accessibility in input fields:
- Use `outline_variant` (#a9b4b9) at **20% opacity**.
- **Never** use 100% opaque borders for decorative containment.

---

## 5. Components

### Structured Data Tables (The Ledger)
- **Gridless Design:** Forbid horizontal and vertical divider lines.
- **Separation:** Use alternating row fills with `surface-container-low` or simply rely on `8px` vertical padding and the `title-sm` font weight for headers.
- **Hover State:** On row hover, transition the background to `primary-container` at 30% opacity.

### Input Fields & Ease of Entry
- **Architecture:** Fields should be "Stark." Use a `surface-container-low` background with a bottom-only `outline` (#717c82) that grows to 2px `primary` on focus.
- **Focus State:** Use a soft glow (4px spread of `primary` at 10% opacity).
- **Validation:** Use `error` (#9f403d) for text, but keep the field background `on_error` (#fff7f6) to ensure the user isn't visually "shouted at."

### Buttons
- **Primary:** `primary` (#436182) background, `on_primary` (#f5f8ff) text. No border. `0.375rem` (md) roundedness.
- **Secondary:** `surface-container-highest` background. No border.
- **Tertiary:** Ghost style. No background, `primary` text. Use for "Cancel" or secondary navigation.

### Chips (Account Tags)
- Use `tertiary-container` (#e3dbfd) for "Asset" accounts and `secondary-container` (#d3e4fe) for "Liability" accounts. This subtle color-coding provides instant recognition without the harshness of high-saturation colors.

---

## 6. Do's and Don'ts

### Do
- **DO** use the `DEFAULT` (0.25rem) or `md` (0.375rem) roundedness for most elements. High-end systems feel "stable" with subtle rounding, not "bubbly" with `xl` rounding.
- **DO** prioritize "Breathing Room." If an element feels cramped, increase the padding rather than adding a line.
- **DO** use `surface-dim` (#cfdce3) for disabled buttons to maintain the monochromatic sophisticated palette.

### Don't
- **DON'T** use pure black (#000000) for text. Always use `on_surface` (#2a3439) to maintain a soft, premium ink-on-paper feel.
- **DON'T** use standard 1px borders to separate table columns. Use alignment and white space (the "Invisible Grid").
- **DON'T** use drop shadows on buttons. Let the color shift and the subtle `primary_dim` gradient communicate the "pressability."
- **DON'T** use bright, saturated reds for errors. Use the sophisticated `error` (#9f403d) and `error_container` (#fe8983) tones provided in the palette.