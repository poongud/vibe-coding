---
description: "Usage guidelines for drop-in styling, design tokens, layouts, and visual customization"
alwaysApply: false
---

# Drop-ins Styling & Layouts

## Styling Drop-ins

Drop-ins use CSS custom properties (design tokens) for styling, allowing you to customize appearance without modifying core code. All styling follows the Enterprise Design System (EDS) token system.

### Design Tokens Overview

Drop-ins use design tokens defined in `styles/styles.css` for:
- **Colors**: Brand, neutral, semantic colors
- **Spacing**: Consistent spacing scale (xxsmall to xxhuge)
- **Typography**: Font families, sizes, weights, line heights
- **Shapes**: Border radius, shadows, strokes
- **Grid**: Layout columns, gutters, margins

### Color Tokens

**Brand Colors:**
```css
--color-brand-300: #6d6d6d;
--color-brand-500: #454545;
--color-brand-600: #383838;
--color-brand-700: #2b2b2b;
```

**Neutral Colors (50-900 scale):**
```css
--color-neutral-50: #fff;
--color-neutral-100: #fafafa;
--color-neutral-200: #f5f5f5;
/* ... through ... */
--color-neutral-900: #292929;
```

**Semantic Colors:**
```css
--color-positive-{200|500|800}    /* Success states */
--color-informational-{200|500|800} /* Info states */
--color-warning-{200|500|800}      /* Warning states */
--color-alert-{200|500|800}         /* Error states */
```

### Spacing Tokens

Spacing scale from `xxsmall` to `xxhuge`:

```css
--spacing-xxsmall: 4px;
--spacing-xsmall: 8px;
--spacing-small: 16px;
--spacing-medium: 24px;
--spacing-big: 32px;
--spacing-xbig: 40px;
--spacing-xxbig: 48px;
--spacing-large: 64px;
--spacing-xlarge: 72px;
--spacing-xxlarge: 96px;
--spacing-huge: 120px;
--spacing-xhuge: 144px;
--spacing-xxhuge: 192px;
```

### Typography Tokens

**Font Families:**
```css
--type-base-font-family: adobe-clean, roboto, roboto-fallback, system-ui, sans-serif;
--type-fixed-font-family: adobe-clean, "Roboto Mono", menlo, consolas, "Liberation Mono", monospace, system-ui, sans-serif;
```

**Type Scales:**
```css
/* Display Styles */
--type-display-1-font: normal normal 300 6rem/7.2rem var(--type-base-font-family);
--type-display-2-font: normal normal 300 4.8rem/5.6rem var(--type-base-font-family);
--type-display-3-font: normal normal 300 3.4rem/4rem var(--type-base-font-family);

/* Headline Styles */
--type-headline-1-font: normal normal 400 2.4rem/3.2rem var(--type-base-font-family);
--type-headline-2-default-font: normal normal 300 2rem/2.4rem var(--type-base-font-family);
--type-headline-2-strong-font: normal normal 700 2rem/2.4rem var(--type-base-font-family);

/* Body Styles */
--type-body-1-default-font: normal normal 300 1.6rem/2.4rem var(--type-base-font-family);
--type-body-2-default-font: normal normal 300 1.4rem/2rem var(--type-base-font-family);

/* Button Styles */
--type-button-1-font: normal normal 400 2rem/2.6rem var(--type-base-font-family);
--type-button-2-font: normal normal 400 1.6rem/2.4rem var(--type-base-font-family);
```

### Shape Tokens

**Border Radius:**
```css
--shape-border-radius-1: 3px;
--shape-border-radius-2: 8px;
--shape-border-radius-3: 24px;
```

**Border Width:**
```css
--shape-border-width-1: 1px;
--shape-border-width-2: 1.5px;
--shape-border-width-3: 2px;
--shape-border-width-4: 4px;
```

**Shadows:**
```css
--shape-shadow-1: 0 0 16px 0 rgb(0 0 0 / 16%);
--shape-shadow-2: 0 2px 16px 0 rgb(0 0 0 / 16%);
--shape-shadow-3: 0 2px 3px 0 rgb(0 0 0 / 16%);
```

**Icon Stroke:**
```css
--shape-icon-stroke-1: 1px;
--shape-icon-stroke-2: 1.5px;
--shape-icon-stroke-3: 2px;
--shape-icon-stroke-4: 4px;
```

### Grid System Tokens

```css
--grid-1-columns: 4;
--grid-1-margins: 0;
--grid-1-gutters: 16px;
--grid-2-columns: 12;
--grid-2-gutters: 16px;
--grid-3-columns: 12;
--grid-3-gutters: 24px;
--grid-4-columns: 12;
--grid-4-gutters: 24px;
--grid-5-columns: 12;
--grid-5-gutters: 24px;
```

### Inspecting CSS Variables

Use browser DevTools to discover which design tokens components use:

1. **Right-click on any element** and select "Inspect"
2. **In the Styles panel**, look for properties using `var()` syntax
3. **Click the variable name** (e.g., `var(--spacing-medium)`) to see its computed value
4. **In the Computed tab**, filter by "spacing", "color", etc. to see all applied tokens

**Example:**
```css
padding: var(--spacing-small);    /* Resolves to: 16px */
background: var(--color-brand-500); /* Resolves to: #454545 */
```

### Token Flow Through Components

Understanding how tokens flow helps predict what changes when you override a token:

**Default Token Flow:**
1. Design token defined: `--shape-border-radius-3: 24px` (in `.dropin-design {}`)
2. Component uses it: `border-radius: var(--shape-border-radius-3);`
3. Browser resolves: `border-radius: 24px`
4. Visual effect: 24px border radius on component

**Branding Override Flow:**
1. Default token defined: `--shape-border-radius-3: 24px` (library default)
2. Branding override: `--shape-border-radius-3: 4px` (in your `.dropin-design {}`)
3. Component uses it: `border-radius: var(--shape-border-radius-3);`
4. Browser resolves: `border-radius: 4px` (uses overridden value)
5. Visual effect: 4px border radius with merchant branding applied

**Common Token-to-Property Mappings:**
- `--spacing-*` → `gap`, `padding`, `margin` → Controls whitespace
- `--color-*` → `background`, `color`, `border-color` → Controls visual identity
- `--shape-border-radius-*` → `border-radius` → Controls corner roundness
- `--type-*` → `font`, `font-size`, `line-height` → Controls typography

### Scoped Token Overrides

Override design tokens for specific components only, rather than globally:

**Branding Override Pattern (Recommended):**

Use the `.dropin-design {}` class to override design tokens for branding. This is the standard pattern for applying merchant branding:

```mermaid
graph LR
    subgraph "1. Drop-in Design Tokens"
        A1[".dropin-design {}<br/>CSS class for all design tokens"]
        A2["--shape-border-radius-3:<br/>One of many shape tokens"]
        A3["24px<br/>Default token value"]
        A4[("Button<br/>library component")]

        A1 -->|"contains"| A2
        A2 -->|"="| A3
        A3 -.->|"applied to"| A4
    end

    subgraph "2. Branding Default Values"
        B1[".dropin-design {}<br/>Override tokens CSS class"]
        B2["--shape-border-radius-3:<br/>Select token to override"]
        B3["4px<br/>Change default value"]

        B1 -->|"override"| B2
        B2 -->|"="| B3
        A3 -->|"override"| B3
    end

    subgraph "3. Branding Applied"
        C1[".dropin-button {}<br/>Main class for library Button"]
        C2["border-radius:<br/>CSS class rule"]
        C3["var(--shape-border-radius-3)<br/>Embedded dropin token"]
        C4[("Button<br/>Merchant branding applied")]

        C1 -->|"contains"| C2
        C2 -->|"uses"| C3
        B3 -->|"resolves to"| C3
        C3 -.->|"applied to"| C4
        A4 -->|"becomes"| C4
    end

    style A1 fill:#ffebee,stroke:#d32f2f,stroke-width:2px
    style A2 fill:#ffebee,stroke:#d32f2f,stroke-width:2px
    style A3 fill:#ffebee,stroke:#d32f2f,stroke-width:2px
    style A4 fill:#e0e0e0,stroke:#616161,stroke-width:2px
    style B1 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style B2 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style B3 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style C1 fill:#ffebee,stroke:#d32f2f,stroke-width:2px
    style C2 fill:#ffebee,stroke:#d32f2f,stroke-width:2px
    style C3 fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    style C4 fill:#e0e0e0,stroke:#616161,stroke-width:2px
```

**Code Example:**

```css
/* Step 1: Default drop-in design tokens (defined by library) */
.dropin-design {
  --shape-border-radius-3: 24px; /* Default value */
  /* ... other default tokens ... */
}

/* Step 2: Override tokens for branding */
.dropin-design {
  --shape-border-radius-3: 4px; /* Branded value */
  /* Override other tokens as needed for branding */
}

/* Step 3: Components use var() to reference tokens */
.dropin-button {
  border-radius: var(--shape-border-radius-3); /* Resolves to 4px */
}
```

**How Branding Override Works:**

1. **Default tokens**: Drop-in library defines default values in `.dropin-design {}` (e.g., `--shape-border-radius-3: 24px`)
2. **Branding override**: Your CSS overrides the same token in `.dropin-design {}` (e.g., `--shape-border-radius-3: 4px`)
3. **Token resolution**: Components reference tokens via `var(--shape-border-radius-3)`, which resolves to the overridden value (4px)
4. **Result**: All components using this token now display with branded styling

**Global Override:**
```css
/* Affects all drop-ins */
:root {
  --spacing-small: 12px;
}
```

**Component-Specific Override:**
```css
/* Only affects Cart drop-in */
.cart-cart-summary-grid {
  --spacing-small: 16px;
  /* This component now uses 16px, others still use global value */
}
```

**State-Specific Override:**
```css
/* Scoped to hover state */
.dropin-button:hover {
  --color-brand-500: #0066cc;
  background: var(--color-brand-500);
}
```

**Styling Best Practices:**
- Always use design tokens instead of hardcoded values
- Use scoped overrides for component-specific styling
- Inspect components in DevTools to find which tokens they use
- Test token overrides across different components
- Maintain consistency with EDS standards

## Layouts

Drop-ins provide flexible layout options through containers and CSS Grid/Flexbox. Layout handling is common across all drop-ins.

### Layout Containers

Different containers provide different layout options:

**Grid Layouts:**
- `CartSummaryGrid` - Grid-based product display
- `ProductList` - Grid layout for product listings

**List Layouts:**
- `CartSummaryList` - List-based product display
- `OrdersList` - List layout for order history

**Table Layouts:**
- `CartSummaryTable` - Table-based product display

### Layout Customization

**Using CSS Grid:**
```css
.custom-dropin-container {
  display: grid;
  grid-template-columns: repeat(var(--grid-4-columns), 1fr);
  gap: var(--grid-4-gutters);
  margin: var(--grid-4-margins);
}
```

**Using Flexbox:**
```css
.custom-dropin-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-medium);
}
```

**Responsive Layouts:**
```css
.custom-dropin-container {
  display: grid;
  grid-template-columns: repeat(var(--grid-1-columns), 1fr);
  gap: var(--grid-1-gutters);
}

@media (min-width: 900px) {
  .custom-dropin-container {
    grid-template-columns: repeat(var(--grid-4-columns), 1fr);
    gap: var(--grid-4-gutters);
  }
}
```

### Layout Best Practices

- Use grid tokens for responsive layouts
- Follow mobile-first approach
- Use spacing tokens for consistent gaps
- Test layouts across different viewport sizes
- Maintain accessibility in layout changes

## References

- **Styling**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/styling/
- **Layouts**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/layouts/

