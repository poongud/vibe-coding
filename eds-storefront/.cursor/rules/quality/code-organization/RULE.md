---
description: "Usage guidelines for code organization, file structure, import patterns, and error handling standards"
alwaysApply: false
---

# Code Organization Rules

## File Structure

### Directory Organization

Maintain consistent directory structure:

- **Drop-in Initializers**: `scripts/initializers/`
  - One file per drop-in (e.g., `cart.js`, `checkout.js`, `pdp.js`)
  - Use `initializeDropin()` wrapper pattern

- **Commerce Utilities**: `scripts/commerce.js`
  - GraphQL endpoint configurations
  - Commerce helper functions
  - Authentication utilities

- **AEM Utilities**: `scripts/aem.js`
  - AEM-specific helper functions
  - Block loading utilities
  - Fragment loading utilities

- **Blocks**: `blocks/{block-name}/`
  - Each block in its own directory
  - Contains: `{block-name}.js`, `{block-name}.css`, `README.md`

- **Styles**:
  - Global styles: `styles/`
  - Block-specific styles: `blocks/{block-name}/{block-name}.css`

### File Naming Conventions

- Use kebab-case for file names: `commerce-cart.js`
- Match block directory name to block file name
- Use descriptive names that indicate purpose

## Import Patterns

### Import Order

Group imports in the following order:

1. **External packages** (npm packages)
2. **Drop-in APIs** (`@dropins/{drop-in-name}/api.js`)
3. **SDK Tools** (`@dropins/tools/`)
4. **SDK Components** (`@dropins/tools/components.js`)
5. **Local utilities** (relative imports from project)
6. **Local files** (relative imports from same directory)

### Import Examples

```javascript
// 1. External packages
// (none in this example)

// 2. Drop-in APIs
import { initialize, setEndpoint } from '@dropins/storefront-cart/api.js';

// 3. SDK Tools
import { initializers } from '@dropins/tools/initializer.js';
import { events } from '@dropins/tools/event-bus.js';

// 4. SDK Components
import { Image, Button } from '@dropins/tools/components.js';

// 5. Local utilities
import { initializeDropin } from './index.js';
import { CORE_FETCH_GRAPHQL, fetchPlaceholders } from '../commerce.js';

// 6. Local files
// (none in this example)
```

### Import Best Practices

- Import only what you need (avoid `import *`)
- Use named imports when available
- Use relative imports for local project files
- Group related imports together

## Error Handling

### Error Handling Patterns

Always wrap async operations in try-catch blocks:

```javascript
try {
  const data = await fetchData();
  // Process data
} catch (error) {
  console.error('Error fetching data:', error);
  // Provide fallback behavior
}
```

### Error Logging

- Use `console.error()` for critical errors
- Use `console.warn()` for non-critical errors
- Provide meaningful error messages
- Include context in error logs

### Fallback Behavior

- Always provide fallback behavior for failed operations
- Handle missing data gracefully
- Check for existence before accessing properties
- Provide user-friendly error messages when appropriate

### Example Error Handling

```javascript
export default async function decorate(block) {
  try {
    const blockConfig = readBlockConfig(block);
    // ... block logic
  } catch (error) {
    console.error(`Error decorating block ${block.dataset.blockName}:`, error);
    // Fallback: show error message or default content
    block.innerHTML = '<p>Error loading content</p>';
  }
}
```

## Code Quality Standards

### Function Design

- Keep functions focused and single-purpose
- Use meaningful variable and function names
- Document complex logic and business rules
- Keep functions reasonably sized (aim for < 50 lines)

### TypeScript Usage

- Use TypeScript types when available
- Leverage type definitions from SDK
- Add type annotations for complex data structures
- Use JSDoc comments for type information when TypeScript isn't available

### Code Comments

- Document complex logic and business rules
- Explain "why" not "what" in comments
- Keep comments up-to-date with code changes
- Use JSDoc for function documentation

## References

- Code Organization Best Practices: https://experienceleague.adobe.com/developer/commerce/storefront/

