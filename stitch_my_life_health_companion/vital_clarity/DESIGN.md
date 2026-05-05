---
name: Vital Clarity
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#3c4a3d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#6c7b6c'
  outline-variant: '#bbcbb9'
  surface-tint: '#006d32'
  primary: '#006d32'
  on-primary: '#ffffff'
  primary-container: '#00d166'
  on-primary-container: '#005324'
  inverse-primary: '#30e375'
  secondary: '#0059bb'
  on-secondary: '#ffffff'
  secondary-container: '#0070ea'
  on-secondary-container: '#fefcff'
  tertiary: '#565e74'
  on-tertiary: '#ffffff'
  tertiary-container: '#aeb5cf'
  on-tertiary-container: '#3f475c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#64ff92'
  primary-fixed-dim: '#30e375'
  on-primary-fixed: '#00210b'
  on-primary-fixed-variant: '#005224'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc7ff'
  on-secondary-fixed: '#001a41'
  on-secondary-fixed-variant: '#004493'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  h1:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 64px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

This design system is built on the pillars of precision, empathy, and clarity. It is designed to transform complex health data into actionable, easy-to-understand insights. The aesthetic direction follows a **Corporate/Modern** movement, prioritizing functional minimalism to reduce cognitive load for users who may be managing stressful health conditions.

The visual language uses expansive whitespace to create a sense of "breathing room," suggesting a calm and organized environment. The UI avoids unnecessary ornamentation, ensuring that the user's health metrics remain the focal point.

**Logo Concept:**
The logo for "My Life" features a minimalist, geometric sans-serif wordmark. A subtle pulse line originates from the leg of the "L" and terminates in a small, solid heart glyph, signifying the continuous monitoring and care the app provides. This icon should be rendered in the primary green to symbolize vitality.

## Colors

The palette is engineered for professional medical trust and high legibility.
- **Primary (Health Green):** Reserved for growth indicators, positive trends, and "Success" states.
- **Secondary (Medical Blue):** Used for primary action buttons, links, and navigation elements to evoke clinical reliability.
- **Tertiary (Deep Navy):** Utilized for primary headings and structural elements to provide a grounding contrast against the light background.
- **Neutral (Slate Gray):** Applied to secondary text and UI borders to maintain a soft, non-distracting hierarchy.

The background uses a very light cool-gray (#F8FAFC) to allow white cards to pop with subtle elevation.

## Typography

The typographic system utilizes a dual-font approach to balance character with utility. **Manrope** is used for headlines to provide a modern, refined, and slightly tech-forward personality. **Inter** is used for all functional body text and UI labels due to its exceptional legibility at small sizes and clinical neutrality.

Tighten letter-spacing on larger headings to maintain a premium feel, while increasing line-height for body text to ensure medical instructions and data summaries are easily readable by all age groups.

## Layout & Spacing

This design system adheres to an **8pt Grid System** to ensure mathematical harmony across all screen sizes. The layout philosophy is **Card-Based Fixed Grid** for desktop and **Fluid** for mobile.

- **Content Containers:** Standardized at 1200px for desktop to prevent line lengths from becoming unreadable.
- **Card Padding:** A standard internal padding of 24px (md) is used to keep data visualization from feeling cramped.
- **Section Margins:** Use 48px or 64px to clearly delineate different health categories (e.g., Vitals vs. Medications).

## Elevation & Depth

To maintain a clean and professional appearance, this design system avoids heavy shadows. Instead, it utilizes **Tonal Layering** and **Ambient Depth**.

- **Level 0 (Background):** #F8FAFC.
- **Level 1 (Cards):** White (#FFFFFF) with a very soft, highly diffused shadow (0px 4px 20px rgba(15, 23, 42, 0.05)).
- **Level 2 (Modals/Popovers):** White with a slightly more defined shadow (0px 10px 30px rgba(15, 23, 42, 0.1)) and a 1px solid border using the Neutral color at 10% opacity.

The depth should feel natural, like paper resting on a desk, rather than digital elements floating in space.

## Shapes

The shape language is defined by **Soft Geometricism**. By utilizing a 0.5rem (8px) corner radius, the UI strikes a balance between the rigid "seriousness" of traditional medical software and the "friendliness" of modern consumer apps.

- **Standard Elements:** Buttons, Input Fields, and small Cards use an 8px radius.
- **Large Containers:** Main dashboard cards and health insight panels use a 16px (1rem) radius to feel more approachable.
- **Data Points:** Graphs and progress bars should use fully rounded (pill-shaped) caps to emphasize a "organic" health-oriented feel.

## Components

### Buttons
Primary buttons use the Secondary Blue (#007BFF) with white text. Success actions (like "Complete Log") use the Primary Green (#00D166). All buttons feature an 8px corner radius and a 16px horizontal padding.

### Cards
Cards are the primary container for health data. They must feature a white background, the Level 1 shadow, and a 16px corner radius. Group related data points (like Blood Pressure: Systolic/Diastolic) within a single card using subtle neutral dividers.

### Input Fields
Inputs should be "Outlined" style. The border is 1px solid Slate Gray (#64748B) at 20% opacity. When focused, the border transitions to Secondary Blue (#007BFF) with a 2px stroke.

### Chips & Tags
Use chips to categorize health entries (e.g., "Diet," "Exercise," "Sleep"). These should have a light tinted background of the category color and a darker text version for accessibility.

### Health Charts
Charts should use the Primary Green for "Normal" ranges and Secondary Blue for "Target" lines. Use the Neutral color for grid lines, ensuring they are extremely subtle (10% opacity) so they do not compete with the data.