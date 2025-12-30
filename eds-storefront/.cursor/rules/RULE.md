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

