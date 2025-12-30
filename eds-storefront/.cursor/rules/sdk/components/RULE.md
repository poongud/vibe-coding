---
description: "Usage guidelines for SDK components, design tokens, and maintaining design system consistency"
alwaysApply: false
---

# SDK Components & Design System Rules

## Component Usage

### Import Pattern

- Import components from `@dropins/tools/components.js`
- Example: `import { Image, Button, Header } from '@dropins/tools/components.js'`
- Components follow consistent naming conventions and prop patterns

### Available Components

Leverage pre-built SDK components:
- Accordion
- ActionButton, ActionButtonGroup
- AlertBanner
- Breadcrumbs
- Button
- Card
- CartItem, CartList
- Checkbox
- ColorSwatch, ImageSwatch, TextSwatch
- ContentGrid
- Divider
- Field
- Header
- Icon
- IllustratedMessage
- Image
- Incrementer
- InlineAlert
- Input, InputDate, InputFile, InputPassword
- Modal
- Pagination
- Picker
- Portal
- Price, PriceRange
- ProductItemCard
- ProgressSpinner
- RadioButton
- Skeleton
- Tag
- TextArea
- ToggleButton

## Design System

### Design Tokens

Use design tokens from the Base design system for consistency:

#### Colors
- Use semantic color tokens (primary, secondary, neutral, etc.)
- Avoid hardcoded color values
- Maintain brand consistency across customizations

#### Typography
- Use font families, sizes, and styles from design tokens
- Follow typography scale for headings, body text, and labels
- Ensure readability and accessibility

#### Spacing
- Use spacing scale tokens (small, medium, large, etc.)
- Maintain consistent spacing between elements
- Use grid system for layout alignment

#### Shapes
- Use border radius and shape tokens
- Maintain consistent corner rounding
- Follow design system shape guidelines

#### Grid
- Use layout grid system for responsive layouts
- Follow breakpoint conventions
- Ensure mobile-first responsive design

### Accessibility

- Ensure accessibility compliance when customizing components
- Maintain keyboard navigation support
- Provide proper ARIA labels and roles
- Test with screen readers
- Ensure color contrast meets WCAG standards

## References

- SDK Components: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/components/overview/
- SDK Design: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/design/

