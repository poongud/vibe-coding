---
description: "Usage guidelines for SDK architecture, drop-ins structure, initialization patterns, and GraphQL endpoint management"
alwaysApply: false
---

# SDK Architecture Rules

## Drop-ins SDK Structure

Drop-ins follow a modular architecture with standardized directories:

- `api/` - API functions and GraphQL endpoints
- `components/` - Reusable UI components (Button, Card, Input, etc.)
- `containers/` - Higher-level container components
- `data/` - Data models and transforms
- `hooks/` - React/Preact hooks for component logic
- `lib/` - Utility functions and helpers
- `render/` - Rendering utilities
- `types/` - TypeScript type definitions
- `i18n/` - Internationalization dictionaries

## SDK Initialization Pattern

### Core Principles

- Always use `initializeDropin()` wrapper for drop-in initialization to prevent duplicate initialization
- Set GraphQL endpoint using `setEndpoint()` before initializing drop-ins
- Use `initializers.mountImmediately()` for synchronous initialization
- Fetch placeholders using `fetchPlaceholders()` and structure as `langDefinitions` with `default` key
- Pass `langDefinitions` to drop-in `initialize()` function for localization

### Endpoint Selection

- Use `CORE_FETCH_GRAPHQL` for core Commerce operations (cart, checkout, orders, account)
- Use `CS_FETCH_GRAPHQL` for Catalog Service operations (products, search, recommendations)
- Endpoints are configured in `scripts/commerce.js`
- Always call `setEndpoint()` from drop-in API before calling `initialize()`

### Initialization Example

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize, setEndpoint } from '@dropins/storefront-cart/api.js';
import { initializeDropin } from './index.js';
import { CORE_FETCH_GRAPHQL, fetchPlaceholders } from '../commerce.js';

await initializeDropin(async () => {
  // Set Fetch GraphQL (Core)
  setEndpoint(CORE_FETCH_GRAPHQL);

  // Fetch placeholders
  const labels = await fetchPlaceholders('placeholders/cart.json');
  const langDefinitions = {
    default: {
      ...labels,
    },
  };

  // Initialize cart
  return initializers.mountImmediately(initialize, { langDefinitions });
})();
```

## References

- SDK Documentation: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/
- SDK Reference: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/reference/

