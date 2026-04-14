# Design System Specification: Editorial Noir

## 1. Overview & Creative North Star
This design system moves away from the "software-as-a-utility" look, embracing the aesthetic of a high-end digital monograph. The Creative North Star is **"The Curated Sanctuary."** It is designed to feel quiet, authoritative, and deeply intentional, utilizing a dark, tonal palette that prioritizes the user's focus through excessive whitespace and high-contrast typography.

To break the traditional "template" feel, we employ **Intentional Asymmetry**. Layouts should not always be centered; use the tension between a large `display-lg` headline anchored to the left and a quiet `body-md` paragraph pushed to the far right. Overlapping elements—such as a floating image container partially obscuring a background title—create a sense of physical depth and sophisticated composition that standard grids cannot replicate.

---

## 2. Colors: Tonal Depth & Warmth
The palette is rooted in deep earth tones, utilizing the rich browns of `surface` (#19120e) to create a sense of grounded luxury.

### The "No-Line" Rule
Standard UI relies on 1px borders to separate ideas. In this system, **borders are prohibited for sectioning.** Boundaries must be defined solely through background color shifts. For example, a content block using `surface_container_low` (#211a16) sits atop a `surface` (#19120e) background. This "edge-less" design creates a more fluid, organic experience.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked materials. 
*   **Base:** `surface` (#19120e)
*   **Sectioning:** `surface_container_low` (#211a16) 
*   **Cards/Elements:** `surface_container` (#261e1a) or `surface_container_high` (#302824)
Nesting an "inner" container with a higher luminosity creates a natural lift that signals importance without visual clutter.

### The "Glass & Gradient" Rule
For floating menus or high-end interactive elements, use **Glassmorphism**. Apply `surface_container_highest` (#3c332f) at 60% opacity with a `20px` backdrop-blur. To add "soul" to primary actions, use a subtle linear gradient transitioning from `primary` (#e6bea7) to `primary_container` (#c39e88) at a 45-degree angle.

---

## 3. Typography: The Editorial Voice
The system relies on a sharp contrast between the intellectual weight of a serif and the clinical precision of a sans-serif.

*   **The Narrative (Noto Serif):** Used for `display`, `headline`, and `title` levels. This conveys the medical authority and heritage of the brand. Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero moments.
*   **The Information (Inter):** Used for `body` and `label` levels. The neutral, clean nature of Inter ensures that complex medical data remains highly legible. 
*   **Hierarchy Tip:** Pair a `headline-lg` in Noto Serif with a `label-sm` in Inter (all-caps, 0.1em letter spacing) immediately above it to create a sophisticated "eyebrow" heading effect.

---

## 4. Elevation & Depth: Tonal Layering
We reject traditional drop shadows in favor of **Tonal Layering**.

*   **Ambient Shadows:** If a component must float (e.g., a modal), the shadow must be nearly invisible. Use a blur of `40px`, a spread of `-10px`, and a color derived from `surface_container_lowest` at 10% opacity.
*   **The "Ghost Border" Fallback:** If a layout requires a boundary for accessibility, use the `outline_variant` (#4f453e) at **15% opacity**. It should be felt, not seen.
*   **Depth through Blur:** Use backdrop-blur on navigation bars and persistent overlays to allow the underlying warm browns to bleed through, maintaining a cohesive "warm dark" atmosphere across the entire journey.

---

## 5. Components: Minimalist Primitives

### Buttons
*   **Primary:** Solid `primary` (#e6bea7) with `on_primary` (#432b1b) text. No border. `0.25rem` (sm) corner radius.
*   **Secondary:** `surface_container_highest` background with `on_surface` text. 
*   **Tertiary:** Ghost style. No background, `primary` text. Underline on hover only.

### Cards & Lists
*   **The Divider Ban:** Strictly forbid the use of horizontal lines. To separate list items, use increased vertical padding (e.g., `24px`) or a subtle hover state shift to `surface_container_low`.
*   **Cards:** Use `surface_container` (#261e1a) with no border and a `0.5rem` (lg) radius.

### Input Fields
*   **Style:** Minimalist underline style or "soft box." If using a box, use `surface_container_highest` with a `Ghost Border`. 
*   **Focus State:** Transition the underline/border to `primary` (#e6bea7) with a subtle `2px` outer glow using the same color at 20% opacity.

### Editorial Signature: The "Data Sheet"
A custom component for medical data. Large Noto Serif numbers (Primary color) paired with small Inter labels (Secondary color), separated by significant whitespace rather than boxes.

---

## 6. Do's and Don'ts

### Do
*   **Do** use extreme whitespace. If a section feels "full," double the padding.
*   **Do** use `on_surface_variant` (#d3c3bb) for secondary text to maintain a soft contrast ratio that is easy on the eyes in dark mode.
*   **Do** lean into the "Warmth." Ensure the deep browns are the dominant visual force, not pure black.

### Don't
*   **Don't** use pure `#000000` or pure white. It breaks the editorial "fine paper" feel.
*   **Don't** use 1px solid high-contrast borders. This is the quickest way to make the system look like a generic template.
*   **Don't** crowd the corners. Allow the `0.25rem` to `0.75rem` radiuses room to breathe within the layout.
*   **Don't** use standard "Blue" for links. Use `primary` (#e6bea7) or `tertiary` (#d4c4aa) to stay within the tonal family.