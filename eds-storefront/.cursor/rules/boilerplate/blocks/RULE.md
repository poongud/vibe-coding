---
description: "Usage guidelines for boilerplate block development, decoration patterns, configuration, and documentation standards"
alwaysApply: false
---

# Boilerplate Block Development Rules

## Block Structure

### Required Files

Each block must have:

- `{block-name}.js` - Main block JavaScript file with `decorate()` function as default export
- `{block-name}.css` - Block-specific styles
- `README.md` - Documentation following the block-readme-template.md structure

### Block Location

- Blocks are auto-loaded from `/blocks/{block-name}/` directory
- Block status is tracked via `data-block-status` attribute ('loading', 'loaded')
- Blocks are loaded automatically when detected in the DOM

## Block Decoration Pattern

### Decorate Function

Export default async function `decorate(block)` that receives the block element:

```javascript
import { readBlockConfig } from '../../scripts/aem.js';
import { render } from '@dropins/tools/render.js';

export default async function decorate(block) {
  const blockConfig = readBlockConfig(block);

  // Clear or transform block content before rendering
  block.innerHTML = '';

  // Use SDK components via render.render() for consistent UI
  // Handle errors gracefully with fallback behavior
}
```

### Decoration Steps

1. Read configuration using `readBlockConfig(block)`
2. Clear or transform block content before rendering
3. Use SDK components via `render.render()` for consistent UI
4. Handle errors gracefully with fallback behavior
5. Set block status appropriately

## Integration Patterns

### Block Decoration Flow

Every commerce block follows this initialization pattern:

1. **Server-side rendering**: Edge Delivery Services transforms the document table into HTML
2. **Client-side decoration**: The block's JavaScript decorator runs via `decorateBlock()`
3. **Drop-in initialization**: Drop-in containers are initialized with configuration and providers
4. **Rendering**: Drop-in components render into the block's DOM
5. **Event handling**: Event listeners connect to the global event bus

### Common Integration Patterns

#### Simple Drop-in Rendering

Blocks like Login and Forgot Password simply render a single drop-in container:

```javascript
export default async function decorate(block) {
  const { render } = await import('@dropins/storefront-auth/containers/SignIn.js');
  await render(SignInContainer, {})(block);
}
```

**Pattern**:
- Import drop-in container dynamically
- Render container with empty or minimal configuration
- Pass block element for rendering

#### Multi-Drop-in Coordination

Complex blocks like Cart and Checkout coordinate multiple drop-ins:

```javascript
// Cart block uses cart + wishlist drop-ins
import { render as renderCart } from '@dropins/storefront-cart/containers/Cart.js';
import { render as renderWishlist } from '@dropins/storefront-wishlist/api.js';

export default async function decorate(block) {
  // Render multiple drop-ins in sequence or parallel
  await Promise.all([
    renderCart(CartContainer, config)(block),
    renderWishlist(WishlistContainer, config)(block),
  ]);
}
```

**Pattern**:
- Import multiple drop-in containers
- Coordinate rendering of multiple containers
- Use Promise.all() for parallel initialization when possible

#### Configuration from Block Tables

Blocks read configuration from document authoring tables:

```javascript
const config = readBlockConfig(block);
const hideHeading = config['hide-heading'] === 'true';
const maxItems = parseInt(config['max-items'] || '10', 10);
```

**Pattern**:
- Read configuration using `readBlockConfig(block)`
- Convert string values to appropriate types
- Provide defaults for missing configuration

#### Event Bus Integration

Blocks listen to events from drop-ins and other blocks:

```javascript
import { events } from '@dropins/tools/event-bus.js';

export default async function decorate(block) {
  // Listen to cart updates
  events.on('cart/updated', () => {
    // React to cart changes
    updateBlockUI();
  });

  // Emit custom events
  events.emit('block/initialized', { blockName: 'my-block' });
}
```

**Pattern**:
- Import event bus from `@dropins/tools/event-bus.js`
- Listen to relevant events with `events.on()`
- Emit events with `events.emit()` when appropriate
- Use `{ eager: true }` option for critical event listeners

### Implementation Details

#### Drop-in Dependencies

All drop-ins are loaded via import maps defined in `head.html`:

```html
<script type="importmap">
{
  "imports": {
    "@dropins/storefront-cart/": "/scripts/__dropins__/storefront-cart/",
    "@dropins/storefront-checkout/": "/scripts/__dropins__/storefront-checkout/",
    "@dropins/tools/": "/scripts/__dropins__/tools/"
  }
}
</script>
```

**Requirements**:
- Import maps must be defined before block scripts load
- Paths must match actual drop-in locations in `scripts/__dropins__/`
- Use consistent import paths across all blocks

#### Provider Initialization

Drop-ins require providers to be initialized in `scripts/initializers/`:

- **GraphQL provider**: Configures Commerce backend endpoint and headers
- **Authentication provider**: Manages customer sessions and tokens
- **Event provider**: Sets up the global event bus

**Initialization Pattern**:

```javascript
// scripts/initializers/cart.js
import { initializers } from '@dropins/tools/initializer.js';
import { initialize, setEndpoint } from '@dropins/storefront-cart/api.js';
import { initializeDropin } from './index.js';
import { CORE_FETCH_GRAPHQL, fetchPlaceholders } from '../commerce.js';

await initializeDropin(async () => {
  setEndpoint(CORE_FETCH_GRAPHQL);
  const labels = await fetchPlaceholders('placeholders/cart.json');
  const langDefinitions = { default: { ...labels } };
  return initializers.mountImmediately(initialize, { langDefinitions });
})();
```

**Requirements**:
- Each drop-in needs its own initializer file
- Set appropriate GraphQL endpoint before initialization
- Fetch placeholders for localization
- Use `initializeDropin()` wrapper to prevent duplicate initialization

#### Styling

Each block includes:

1. **Base styles**: Block-specific CSS in `blocks/{block-name}/{block-name}.css`
2. **Drop-in tokens**: Design tokens in `scripts/initializers/{drop-in-name}.js`
3. **Global tokens**: Shared tokens in `scripts/initializers/`

**Styling Pattern**:

```css
/* blocks/commerce-cart/commerce-cart.css */
.commerce-cart {
  /* Block-specific styles */
}

/* Use design tokens */
.commerce-cart__heading {
  color: var(--color-text-primary);
  font-size: var(--font-size-heading-large);
  margin-bottom: var(--spacing-medium);
}
```

### Blocks by Page Type

#### Essential Implementations

Every storefront requires these pages:

- **Homepage**: Product Recommendations, Product List Page
- **Product Page (PDP)**: Product Details, Product Recommendations
- **Cart Page**: Cart, Product Recommendations
- **Checkout Page**: Checkout
- **Account Dashboard**: Account Header, Account Sidebar

#### Common Additions

Enhance your storefront with:

- **Wishlist Page**: Wishlist
- **Order Tracking**: Search Order, Order Status, Orders List
- **Returns Portal**: Create Return, Returns List, Order Returns
- **Account Management**: Addresses, Customer Information

### Performance Considerations

#### Lazy Loading

Commerce blocks are lazy-loaded automatically:

1. Blocks below the fold are loaded when scrolled into view
2. Drop-in containers are code-split and loaded on demand
3. Heavy dependencies (like checkout) are loaded only when needed

**Best Practices**:
- Use dynamic imports for drop-in containers
- Defer non-critical blocks until after LCP
- Load heavy dependencies on user interaction

#### Critical Rendering Path

For optimal performance:

1. Keep Mini Cart in header (loads early)
2. Defer non-critical blocks below the fold
3. Use Product Recommendations sparingly (loads ML models)

**Performance Pattern**:

```javascript
export default async function decorate(block) {
  // Check if block is above the fold
  const isAboveFold = block.getBoundingClientRect().top < window.innerHeight;

  if (isAboveFold) {
    // Load immediately
    await loadBlockContent(block);
  } else {
    // Defer loading
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadBlockContent(block);
        observer.disconnect();
      }
    });
    observer.observe(block);
  }
}
```

### Development Workflow

#### Local Testing

1. Start the AEM CLI: `aem up`
2. Modify block JavaScript in `blocks/commerce-*/`
3. Observe changes hot-reload automatically
4. Test with demo backend or configure your own in `config.json`

**Testing Pattern**:
- Use demo configuration for quick testing
- Test with both authenticated and guest users
- Verify event handling and state management
- Test responsive behavior across viewports

#### Adding New Blocks

To create a custom commerce block:

1. Create a new directory: `blocks/my-custom-block/`
2. Add decorator: `my-custom-block.js`
3. Add styles: `my-custom-block.css`
4. Import and render drop-in containers
5. Initialize required providers
6. Add README.md documentation

**Block Creation Pattern**:

```javascript
// blocks/my-custom-block/my-custom-block.js
import { readBlockConfig } from '../../scripts/aem.js';
import { render } from '@dropins/tools/render.js';
import { MyDropInContainer } from '@dropins/my-dropin/containers/MyContainer.js';

export default async function decorate(block) {
  try {
    const config = readBlockConfig(block);

    // Clear block content
    block.innerHTML = '';

    // Render drop-in container
    await render(MyDropInContainer, {
      // Configuration
      ...config,
    })(block);

  } catch (error) {
    console.error('Error decorating block:', error);
    block.innerHTML = '<p>Error loading content</p>';
  }
}
```

## Block Configuration

### Configuration Reading

- Configuration is read via `readBlockConfig(block)` from block metadata attributes
- Use string values for boolean configs (e.g., `'true'`, `'false'`) and convert as needed
- Support comma-separated lists for multi-value configs

### Configuration Documentation

Document all configuration keys in README.md with:

- **Type**: string, boolean, number, etc.
- **Default**: Default value if not provided
- **Description**: What this config does
- **Required**: Whether the config is required
- **Side Effects**: How it affects block behavior

### Configuration Example

```javascript
const blockConfig = readBlockConfig(block);
const {
  'hide-heading': hideHeading,
  'max-items': maxItems,
  'enable-feature': enableFeature,
} = blockConfig;

// Convert string boolean to actual boolean
const isFeatureEnabled = enableFeature === 'true';
```

## Block Documentation Standards

### README Structure

Follow `block-readme-template.md` structure for all block README files:

1. **Overview**: Brief summary of functionality and purpose
2. **Integration**:
   - Block Configuration (table format)
   - URL Parameters (if applicable)
   - Local Storage (if applicable)
   - Events (listeners and emitters)
3. **Behavior Patterns**:
   - Page Context Detection
   - User Interaction Flows
   - Error Handling

### Documentation Requirements

- Document all event listeners and emitters
- Document any side effects or dependencies
- Include code examples where helpful
- Document edge cases and error scenarios

## Block Customization Best Practices

### Extension Over Creation

- Extend existing blocks rather than creating new ones when possible
- Use slots pattern for extensible block composition
- Maintain backward compatibility when modifying existing blocks

### Testing Requirements

- Test blocks across different page contexts
- Test with authenticated and guest users
- Handle edge cases (empty data, loading states, errors)
- Ensure blocks work with both authenticated and guest users

### Error Handling

- Always wrap async operations in try-catch blocks
- Provide fallback behavior for failed operations
- Log errors appropriately (use console.warn for non-critical errors)
- Handle missing data gracefully (check for existence before accessing properties)

## Troubleshooting

### Common Issues

#### Block Not Rendering

**Problem**: Block doesn't render or shows empty content

**Solutions**:
- Verify drop-in providers are initialized in `scripts/initializers/`
- Check that import maps are correctly defined in `head.html`
- Ensure block JavaScript file exports default `decorate()` function
- Check browser console for JavaScript errors

#### GraphQL Errors

**Problem**: GraphQL requests fail or return errors

**Solutions**:
- Check Commerce backend configuration in `config.json` file
- Verify GraphQL endpoint is set correctly using `setEndpoint()`
- Ensure API keys and headers are configured properly
- Check CORS settings for your Commerce backend

#### Styling Issues

**Problem**: Block styles don't apply or look incorrect

**Solutions**:
- Review design token configuration in drop-in initializers
- Verify CSS file is loaded (check `data-block-status` attribute)
- Check for CSS specificity conflicts
- Ensure design tokens are properly imported

#### Event Not Firing

**Problem**: Event listeners don't trigger or events aren't received

**Solutions**:
- Ensure event bus is initialized (`events.enableLogger(true)` for debugging)
- Verify event names match documentation exactly
- Check that event listeners are registered before events are emitted
- Use `{ eager: true }` option for critical event listeners

## References

### Boilerplate Documentation
- **Boilerplate Blocks Reference**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/blocks-reference/
- **Boilerplate Getting Started**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/getting-started/
- **Boilerplate Customizing Blocks**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/customizing-blocks/
- **Boilerplate Configuration**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/configuration/

### Related Resources
- **Boilerplate Overview**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/
- **Drop-in Documentation**: https://experienceleague.adobe.com/developer/commerce/storefront/drop-ins/
- **Boilerplate Blocks Source Code**: https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks

