---
description: "Usage guidelines for SDK reference patterns, event-driven architecture, rendering, navigation, and utilities"
alwaysApply: false
---

# SDK Reference Patterns & Utilities

## Event-Driven Architecture

### Event Bus Usage

Use `events` from `@dropins/tools/event-bus.js` for cross-component communication:

```javascript
import { events } from '@dropins/tools/event-bus.js';

// Listen to events
events.on('event-name', callback, { eager: true });

// Emit events
events.emit('event-name', data);
```

### Common Events

- `authenticated` - User authentication status changes
- `cart/data` - Cart data updates
- `auth/group-uid` - Customer group changes
- `aem/lcp` - Largest Contentful Paint event

### Event Listener Options

- Use `{ eager: true }` option for critical event listeners that must fire immediately
- Enable event logger for debugging: `events.enableLogger(true)`

## Rendering Patterns

### Component Rendering

- Use `render.render()` from SDK for component rendering with slots
- Use `VComponent` for virtual component patterns
- Use `Slots` pattern for extensible component composition

### Example Rendering Pattern

```javascript
import { render } from '@dropins/tools/render.js';
import { TargetedBlock } from '@dropins/storefront-personalization/containers.js';

render.render(TargetedBlock, {
  type,
  personalizationData: {
    segments,
    groups,
    cartRules,
  },
  slots: {
    Content: (ctx) => {
      const container = document.createElement('div');
      container.append(content);
      ctx.replaceWith(container);
    },
  },
})(block);
```

## Navigation & Routing

- Use `Links` utilities for navigation and routing
- Maintain consistent link behavior across the application
- Handle internal and external links appropriately

## GraphQL Utilities

- Use `GraphQL` utilities for query construction and execution
- Follow GraphQL best practices for query optimization
- Handle GraphQL errors gracefully

## Authentication Integration

- Use `reCAPTCHA` integration when required for authentication
- Configure reCAPTCHA settings appropriately
- Handle reCAPTCHA validation errors

## SDK Utilities

### Available Utilities

Import utilities from `@dropins/tools/lib.js`:

- `classList` - Dynamic class management
- `debounce` - Performance optimization for frequent events
- `deepmerge` - Deep object merging
- `getCookie` - Cookie management
- `getFormErrors` - Form error extraction
- `getFormValues` - Form value extraction
- `getPathValue` - Nested object property access

### Usage Examples

```javascript
import { debounce, getCookie, getFormValues } from '@dropins/tools/lib.js';

// Debounce frequent events
const debouncedHandler = debounce(handler, 300);

// Get cookie value
const token = getCookie('user-token');

// Extract form values
const formData = getFormValues(formElement);
```

## References

- SDK Reference: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/reference/

