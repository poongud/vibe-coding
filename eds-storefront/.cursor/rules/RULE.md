---
description: "Adobe Commerce Storefront SDK & Boilerplate development rules - comprehensive standards for SDK architecture, components, blocks, commerce integration, performance, code organization, and quality"
alwaysApply: true
---

# Adobe Commerce Storefront SDK & Boilerplate Development Rules

This is the main rule file that applies to all development work on this project. It references and consolidates all specialized rule categories.

## Rule Categories

This project follows organized development rules across multiple categories:

### SDK Architecture (`sdk/architecture/RULE.md`)
- Drop-ins SDK structure and directory organization
- Initialization patterns with `initializeDropin()` and `setEndpoint()`
- GraphQL endpoint management (Core vs Catalog Service)
- Placeholder fetching and localization

### SDK Components (`sdk/components/RULE.md`)
- Component usage from `@dropins/tools/components.js`
- Design system tokens (colors, typography, spacing, shapes, grid)
- Available SDK components (Button, Card, Input, Modal, etc.)
- Accessibility compliance requirements

### SDK Reference (`sdk/reference/RULE.md`)
- Event-driven architecture with event bus
- Rendering patterns with `render.render()` and slots
- Navigation and routing utilities
- GraphQL utilities and reCAPTCHA integration
- SDK utilities (debounce, deepmerge, getCookie, etc.)

### Boilerplate Configuration (`boilerplate/configuration/RULE.md`)
- Environment-specific configuration (local, preview, production)
- Configuration files (`config.json`, `default-site.json`, `default-fstab.yaml`, etc.)
- Configuration Service vs repository-based config
- Drop-in initializers configuration
- Configuration best practices and security

### Boilerplate Blocks (`boilerplate/blocks/RULE.md`)
- Block structure requirements (`{block-name}.js`, `.css`, `README.md`)
- Decoration patterns with `decorate()` function
- Configuration management with `readBlockConfig()`
- Documentation standards following block-readme-template.md
- Block customization best practices

### Commerce Integration (`integration/commerce/RULE.md`)
- GraphQL endpoint selection (CORE_FETCH_GRAPHQL vs CS_FETCH_GRAPHQL)
- Authentication and authorization patterns
- Data fetching patterns with placeholders
- Event-driven architecture for cross-component communication
- Commerce-specific patterns (cart, orders, products)

### Drop-ins Quick Start (`integration/drop-ins/RULE.md`)
- Drop-ins usage patterns and quick start guide
- Rendering containers (simple, multiple, nested)
- Slots for advanced customization
- Combining multiple drop-ins
- Using API functions without containers
- Error handling patterns
- Event bus integration

### Performance Optimization (`quality/performance/RULE.md`)
- Lazy loading strategies for critical content
- Asset optimization with SDK Image component
- Initialization optimization to prevent duplicates
- Performance monitoring and metrics

### Code Organization (`quality/code-organization/RULE.md`)
- File structure conventions (initializers, blocks, styles)
- Import patterns and ordering
- Error handling standards
- Code quality and documentation requirements

### Testing & Quality (`quality/testing/RULE.md`)
- Testing requirements (blocks, user flows, accessibility)
- Code quality standards
- Quality checklists
- Testing tools and approaches

## Core Principles

### Always Follow These Patterns

1. **SDK Initialization**: Always use `initializeDropin()` wrapper and set endpoints before initialization
2. **Component Usage**: Use SDK components from `@dropins/tools/components.js` for consistency
3. **Block Structure**: Follow the standard block structure with `decorate()` function
4. **Error Handling**: Always wrap async operations in try-catch with fallback behavior
5. **Documentation**: Document all blocks following the README template structure
6. **Performance**: Optimize assets and use lazy loading for non-critical content
7. **Accessibility**: Ensure all components meet accessibility standards

### Import Order

Always group imports in this order:
1. External packages
2. Drop-in APIs (`@dropins/{drop-in-name}/api.js`)
3. SDK Tools (`@dropins/tools/`)
4. SDK Components (`@dropins/tools/components.js`)
5. Local utilities (relative imports)
6. Local files (relative imports)

### Error Handling Pattern

```javascript
try {
  // Operation
} catch (error) {
  console.error('Error description:', error);
  // Fallback behavior
}
```

### Block Decoration Pattern

```javascript
import { readBlockConfig } from '../../scripts/aem.js';
import { render } from '@dropins/tools/render.js';

export default async function decorate(block) {
  const blockConfig = readBlockConfig(block);
  // Block logic
}
```

## Design System & Figma Integration

### Variables - Design Token Mapping

Design tokens are CSS custom properties (variables) defined in `styles/styles.css` following **Enterprise Design System (EDS)** standards. All tokens are scoped to `:root` and `.dropin-design` selectors for global availability.

#### Token Naming Convention

Design tokens follow a semantic naming pattern: `--{category}-{property}-{variant}`

**Categories:**
- `color` - Color palette tokens
- `spacing` - Spacing scale tokens
- `type` - Typography tokens
- `shape` - Border radius, shadows, strokes
- `grid` - Layout grid system tokens

#### Color Tokens

```css
/* Brand Colors */
--color-brand-300: #6d6d6d;
--color-brand-500: #454545;
--color-brand-600: #383838;
--color-brand-700: #2b2b2b;

/* Neutral Colors (50-900 scale) */
--color-neutral-50: #fff;
--color-neutral-100: #fafafa;
--color-neutral-200: #f5f5f5;
/* ... through ... */
--color-neutral-900: #292929;

/* Semantic Colors */
--color-positive-{200|500|800}    /* Success states */
--color-informational-{200|500|800} /* Info states */
--color-warning-{200|500|800}      /* Warning states */
--color-alert-{200|500|800}         /* Error states */

/* Component-specific Colors */
--color-button-active: var(--color-brand-700);
--color-button-focus: var(--color-neutral-400);
--color-button-hover: var(--color-brand-600);
```

**Usage Pattern:**
```css
.my-component {
  background-color: var(--color-brand-500);
  color: var(--color-neutral-50);
  border-color: var(--color-neutral-300);
}
```

#### Spacing Tokens

Spacing scale follows a consistent progression from `xxsmall` to `xxhuge`:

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

**Usage Pattern:**
```css
.my-component {
  padding: var(--spacing-medium);
  margin-bottom: var(--spacing-small);
  gap: var(--spacing-xsmall);
}
```

#### Typography Tokens

Typography tokens combine font properties into single variables:

```css
/* Font Family */
--type-base-font-family: adobe-clean, roboto, roboto-fallback, system-ui, sans-serif;

/* Display Styles (Large Headings) */
--type-display-1-font: normal normal 300 6rem/7.2rem var(--type-base-font-family);
--type-display-2-font: normal normal 300 4.8rem/5.6rem var(--type-base-font-family);
--type-display-3-font: normal normal 300 3.4rem/4rem var(--type-base-font-family);

/* Headline Styles */
--type-headline-1-font: normal normal 400 2.4rem/3.2rem var(--type-base-font-family);
--type-headline-2-default-font: normal normal 300 2rem/2.4rem var(--type-base-font-family);
--type-headline-2-strong-font: normal normal 700 2rem/2.4rem var(--type-base-font-family);

/* Body Styles */
--type-body-1-default-font: normal normal 300 1.6rem/2.4rem var(--type-base-font-family);
--type-body-1-strong-font: normal normal 700 1.6rem/2.4rem var(--type-base-font-family);
--type-body-2-default-font: normal normal 300 1.4rem/2rem var(--type-base-font-family);

/* Button Styles */
--type-button-1-font: normal normal 400 2rem/2.6rem var(--type-base-font-family);
--type-button-2-font: normal normal 400 1.6rem/2.4rem var(--type-base-font-family);

/* Detail Styles */
--type-details-caption-1-font: normal normal 400 1.2rem/1.6rem var(--type-base-font-family);
--type-details-overline-font: normal normal 400 1.2rem/2rem var(--type-base-font-family);
```

**Usage Pattern:**
```css
.my-heading {
  font: var(--type-headline-1-font);
  letter-spacing: var(--type-headline-1-letter-spacing);
}

.my-body-text {
  font: var(--type-body-1-default-font);
  letter-spacing: var(--type-body-1-default-letter-spacing);
}
```

#### Shape Tokens

```css
/* Border Radius */
--shape-border-radius-1: 3px;
--shape-border-radius-2: 8px;
--shape-border-radius-3: 24px;

/* Border Width */
--shape-border-width-1: 1px;
--shape-border-width-2: 1.5px;
--shape-border-width-3: 2px;
--shape-border-width-4: 4px;

/* Shadows */
--shape-shadow-1: 0 0 16px 0 rgb(0 0 0 / 16%);
--shape-shadow-2: 0 2px 16px 0 rgb(0 0 0 / 16%);
--shape-shadow-3: 0 2px 3px 0 rgb(0 0 0 / 16%);

/* Icon Strokes */
--shape-icon-stroke-1: 1px;
--shape-icon-stroke-2: 1.5px;
--shape-icon-stroke-3: 2px;
--shape-icon-stroke-4: 4px;
```

#### Grid Tokens

Grid system tokens define responsive layout columns, margins, and gutters:

```css
/* Grid 1: 4 columns, 16px gutters */
--grid-1-columns: 4;
--grid-1-margins: 0;
--grid-1-gutters: 16px;

/* Grid 2-5: 12 columns, varying gutters */
--grid-2-columns: 12;
--grid-2-gutters: 16px;
--grid-3-gutters: 24px;
--grid-4-gutters: 24px;
--grid-5-gutters: 24px;
```

**Usage Pattern:**
```css
.my-grid-layout {
  display: grid;
  grid-template-columns: repeat(var(--grid-4-columns), 1fr);
  gap: var(--grid-4-gutters);
  margin: var(--grid-4-margins);
}
```

#### Token Mapping from Figma

When working with Figma designs:

1. **Identify Design Tokens**: Extract color, spacing, typography, and shape values from Figma
2. **Map to EDS Tokens**: Match Figma values to existing EDS tokens in `styles/styles.css`
3. **Use Semantic Names**: Always use semantic token names (e.g., `--color-brand-500`) rather than hardcoded values
4. **Extend When Needed**: If a token doesn't exist, add it following the EDS naming convention
5. **Document Custom Tokens**: Document any custom tokens added for project-specific needs

**Example Mapping:**
```css
/* Figma: Primary Button Background = #454545 */
/* Map to: --color-brand-500 */

/* Figma: Card Padding = 24px */
/* Map to: --spacing-medium */

/* Figma: Heading Font = 2.4rem, 400 weight */
/* Map to: --type-headline-1-font */
```

### Components - SDK Components & Commerce Blocks

#### SDK Components

SDK components are imported from `@dropins/tools/components.js` and provide consistent, accessible UI elements:

**Available SDK Components:**
- **Layout**: Accordion, Card, ContentGrid, Divider, Header, Modal, Portal
- **Forms**: Button, ActionButton, ActionButtonGroup, Checkbox, Field, Input, InputDate, InputFile, InputPassword, RadioButton, TextArea, ToggleButton, Picker
- **Commerce**: CartItem, CartList, Price, PriceRange, ProductItemCard
- **Feedback**: AlertBanner, InlineAlert, IllustratedMessage, ProgressSpinner, Skeleton
- **Navigation**: Breadcrumbs, Pagination
- **Media**: Image, Icon
- **Product**: ColorSwatch, ImageSwatch, TextSwatch, Incrementer
- **Content**: Tag

**Usage Pattern:**
```javascript
import {
  Button,
  Card,
  Input,
  Modal,
  Price,
  ProductItemCard
} from '@dropins/tools/components.js';

// Use with render.render() or Preact h()
const button = h(Button, {
  variant: 'primary',
  onClick: handleClick
}, 'Click Me');
```

#### Commerce Blocks

Commerce blocks are located in `/blocks/commerce-{block-name}/` and integrate drop-in containers with custom UI:

**Account Management Blocks:**
- `commerce-account-header` - Account dashboard header with navigation
- `commerce-account-sidebar` - Account navigation sidebar
- `commerce-addresses` - Address management (add, edit, delete)
- `commerce-customer-details` - Customer profile display
- `commerce-customer-information` - Customer information editing

**Authentication Blocks:**
- `commerce-login` - User login form
- `commerce-create-account` - Account registration
- `commerce-confirm-account` - Account confirmation
- `commerce-create-password` - Password creation/reset
- `commerce-forgot-password` - Password recovery

**Cart & Checkout Blocks:**
- `commerce-cart` - Full shopping cart with item management
- `commerce-mini-cart` - Compact cart for header
- `commerce-checkout` - One-page checkout flow
- `commerce-gift-options` - Gift wrapping and messaging

**Order Management Blocks:**
- `commerce-orders-list` - Order history listing
- `commerce-order-header` - Order details header
- `commerce-order-product-list` - Order items listing
- `commerce-order-cost-summary` - Order totals and costs
- `commerce-order-status` - Order status tracking
- `commerce-order-returns` - Order return information
- `commerce-search-order` - Order lookup/search
- `commerce-shipping-status` - Shipping tracking

**Returns Management Blocks:**
- `commerce-create-return` - Create return request
- `commerce-returns-list` - Return history listing
- `commerce-return-header` - Return details header

**Product Blocks:**
- `product-details` - Product detail page (PDP)
- `product-list-page` - Product listing/category page
- `product-recommendations` - Product recommendations

**Other Blocks:**
- `commerce-wishlist` - Wishlist management

#### Block Types

**1. Commerce Blocks** (`commerce-*`)
- Integrate with Adobe Commerce backend via GraphQL
- Use drop-in containers for data fetching and state management
- Handle authentication, cart, orders, and account management
- Emit and listen to events via event bus
- Require drop-in initializers for proper setup

**2. Content Blocks** (non-commerce)
- `accordion`, `cards`, `cards-list`, `carousel`, `columns`, `hero`, `modal`, `fragment`, `targeted-block`
- Content-focused blocks without commerce integration
- May use SDK components for UI consistency

**3. Layout Blocks**
- `header`, `footer`, `columns`
- Structural blocks for page layout
- May include commerce components (e.g., mini-cart in header)

#### Block Structure

Each block follows this structure:

```
blocks/{block-name}/
├── {block-name}.js      # Main decoration logic
├── {block-name}.css     # Block-specific styles using design tokens
└── README.md            # Documentation (for commerce blocks)
```

**Block Decoration Pattern:**
```javascript
import { readBlockConfig } from '../../scripts/aem.js';
import { render } from '@dropins/tools/render.js';
import { Button, Card } from '@dropins/tools/components.js';

export default async function decorate(block) {
  const config = readBlockConfig(block);

  // Clear block content
  block.innerHTML = '';

  // Use SDK components or drop-in containers
  await render(MyDropInContainer, config)(block);
}
```

### Design - Applying Components Based on EDS Standards

#### Design System Application Principles

All components and blocks must follow **Enterprise Design System (EDS)** standards:

**1. Token-First Approach**
- Always use design tokens instead of hardcoded values
- Reference tokens from `styles/styles.css`
- Maintain consistency across all blocks

**2. Component Composition**
- Use SDK components as building blocks
- Compose complex UIs from simple, reusable components
- Avoid custom implementations when SDK components exist

**3. Responsive Design**
- Use grid tokens for responsive layouts
- Follow mobile-first approach
- Use spacing tokens for consistent spacing across breakpoints

**4. Accessibility Standards**
- All components must meet WCAG 2.1 AA standards
- Use semantic HTML and ARIA attributes
- Ensure keyboard navigation support
- Maintain proper color contrast ratios

#### Component Styling Pattern

**Block-Level Styles:**
```css
/* blocks/commerce-cart/commerce-cart.css */
.commerce-cart {
  padding: var(--spacing-large) 0;
  position: relative;
}

.cart__wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--grid-4-gutters);
}

.cart__heading {
  font: var(--type-headline-1-font);
  letter-spacing: var(--type-headline-1-letter-spacing);
  color: var(--color-neutral-800);
  margin-bottom: var(--spacing-medium);
}
```

**Component Overrides:**
```css
/* Override SDK component styles when needed */
.cart-item-edit-link .dropin-button {
  padding: 0;
  font: var(--type-body-1-strong-font);
  letter-spacing: var(--type-body-1-strong-letter-spacing);
  font-weight: 600;
}
```

#### Typography Hierarchy

Follow EDS typography scale:

1. **Display** (`--type-display-*`) - Hero sections, large marketing content
2. **Headline** (`--type-headline-*`) - Section headings, page titles
3. **Body** (`--type-body-*`) - Main content, descriptions
4. **Button** (`--type-button-*`) - Button labels, CTAs
5. **Details** (`--type-details-*`) - Captions, metadata, fine print

**Usage:**
```css
h1 { font: var(--type-display-1-font); }
h2 { font: var(--type-display-2-font); }
h3 { font: var(--type-display-3-font); }
h4 { font: var(--type-headline-1-font); }
h5 { font: var(--type-headline-2-strong-font); }
h6 { font: var(--type-headline-2-default-font); }
```

#### Color Application

**Semantic Color Usage:**
- **Brand Colors**: Primary actions, brand elements
- **Neutral Colors**: Backgrounds, borders, text
- **Semantic Colors**: Status indicators, alerts, feedback
  - `positive-*` for success states
  - `informational-*` for info messages
  - `warning-*` for warnings
  - `alert-*` for errors

**Example:**
```css
.success-message {
  background-color: var(--color-positive-200);
  color: var(--color-positive-800);
  border-color: var(--color-positive-500);
}

.error-message {
  background-color: var(--color-alert-200);
  color: var(--color-alert-800);
  border-color: var(--color-alert-500);
}
```

#### Spacing System

Use spacing tokens consistently:

- **Component Padding**: `var(--spacing-small)` to `var(--spacing-medium)`
- **Section Spacing**: `var(--spacing-medium)` to `var(--spacing-large)`
- **Element Gaps**: `var(--spacing-xsmall)` to `var(--spacing-small)`
- **Grid Gutters**: Use `var(--grid-{n}-gutters)` for grid layouts

**Example:**
```css
.product-card {
  padding: var(--spacing-medium);
  margin-bottom: var(--spacing-small);
}

.product-grid {
  display: grid;
  gap: var(--grid-4-gutters);
  margin-top: var(--spacing-large);
}
```

#### Shape & Visual Effects

**Border Radius:**
- Small elements: `var(--shape-border-radius-1)` (3px)
- Cards, buttons: `var(--shape-border-radius-2)` (8px)
- Large containers: `var(--shape-border-radius-3)` (24px)

**Shadows:**
- Subtle elevation: `var(--shape-shadow-1)`
- Card elevation: `var(--shape-shadow-2)`
- Button press: `var(--shape-shadow-3)`

**Example:**
```css
.card {
  border-radius: var(--shape-border-radius-2);
  box-shadow: var(--shape-shadow-2);
  border: var(--shape-border-width-1) solid var(--color-neutral-300);
}
```

#### Grid System Usage

Use grid tokens for responsive layouts:

```css
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-4-columns), 1fr);
  gap: var(--grid-4-gutters);
  margin: var(--grid-4-margins);
}

@media (min-width: 900px) {
  .responsive-grid {
    grid-template-columns: repeat(var(--grid-5-columns), 1fr);
    gap: var(--grid-5-gutters);
  }
}
```

#### Component Integration Checklist

When creating or updating components:

- [ ] Use design tokens for all values (colors, spacing, typography, shapes)
- [ ] Import SDK components from `@dropins/tools/components.js` when available
- [ ] Follow EDS typography hierarchy
- [ ] Use semantic color tokens appropriately
- [ ] Apply consistent spacing using spacing tokens
- [ ] Use grid tokens for responsive layouts
- [ ] Ensure accessibility compliance (WCAG 2.1 AA)
- [ ] Test across breakpoints (mobile-first)
- [ ] Document custom tokens if added
- [ ] Match Figma designs using token mapping

## Quick Reference

- **Configuration setup**: See `boilerplate/configuration/RULE.md`
- **Creating a new block**: See `boilerplate/blocks/block-template.js`
- **Using drop-ins**: See `integration/drop-ins/RULE.md`
- **Initializing a drop-in**: See `sdk/architecture/RULE.md`
- **Using SDK components**: See `sdk/components/RULE.md`
- **Commerce integration**: See `integration/commerce/RULE.md`
- **Performance tips**: See `quality/performance/RULE.md`

## Documentation References

- SDK Documentation: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/
- SDK Design: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/design/
- SDK Components: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/components/overview/
- SDK Reference: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/reference/
- Boilerplate Getting Started: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/getting-started/
- Boilerplate Customizing Blocks: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/customizing-blocks/

## Rule File Locations

All rule files are located in `.cursor/rules/`:

- `.cursor/rules/RULE.md` (this file - always applies)
- `.cursor/rules/sdk/architecture/RULE.md`
- `.cursor/rules/sdk/components/RULE.md`
- `.cursor/rules/sdk/reference/RULE.md`
- `.cursor/rules/boilerplate/configuration/RULE.md`
- `.cursor/rules/boilerplate/blocks/RULE.md`
- `.cursor/rules/boilerplate/blocks/block-template.js`
- `.cursor/rules/integration/commerce/RULE.md`
- `.cursor/rules/integration/drop-ins/RULE.md`
- `.cursor/rules/quality/performance/RULE.md`
- `.cursor/rules/quality/code-organization/RULE.md`
- `.cursor/rules/quality/testing/RULE.md`

