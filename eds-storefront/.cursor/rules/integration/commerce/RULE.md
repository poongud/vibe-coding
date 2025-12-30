---
description: "Usage guidelines for commerce integration patterns, GraphQL endpoints, authentication, and event-driven architecture"
alwaysApply: false
---

# Commerce Integration Patterns

## GraphQL Endpoint Management

### Endpoint Selection

Set appropriate endpoint before initializing drop-ins:

- **Core Commerce**: `CORE_FETCH_GRAPHQL`
  - Used for: cart, checkout, orders, account management
  - Located in: `scripts/commerce.js`

- **Catalog Service**: `CS_FETCH_GRAPHQL`
  - Used for: products, search, recommendations
  - Located in: `scripts/commerce.js`

### Endpoint Usage Pattern

```javascript
import { setEndpoint } from '@dropins/storefront-cart/api.js';
import { CORE_FETCH_GRAPHQL } from '../commerce.js';

// Always set endpoint before calling initialize()
setEndpoint(CORE_FETCH_GRAPHQL);
```

## Authentication & Authorization

### Authentication Status Checking

- Use `checkIsAuthenticated()` to check if user is authenticated
- Use `getUserTokenCookie()` to get authentication token
- Handle both authenticated and guest user flows

### Auth Headers Setup

Set auth headers on `authenticated` event:

```javascript
import { events } from '@dropins/tools/event-bus.js';
import { setAuthHeaders } from './index.js';

// Set auth headers on authenticated event
events.on('authenticated', setAuthHeaders, { eager: true });

// Set customer group header
events.on('auth/group-uid', setCustomerGroupHeader, { eager: true });
```

### User Flow Handling

- Always support both authenticated and guest user flows
- Check authentication status before making authenticated API calls
- Provide appropriate fallbacks for guest users

## Data Fetching Patterns

### Placeholders

- Use `fetchPlaceholders()` for localized labels and text
- Structure placeholders as `langDefinitions` with `default` key
- Fetch placeholders before initializing drop-ins when needed

### Data Fetching Best Practices

- Use `Promise.all()` for parallel data fetching
- Transform data using drop-in data transforms when needed
- Pass `initialData` via `models` parameter for pre-loaded data
- Handle loading states appropriately

### Example Data Fetching

```javascript
const [product, labels] = await Promise.all([
  fetchProductData(sku, { optionsUIDs }),
  fetchPlaceholders('placeholders/pdp.json'),
]);

const langDefinitions = {
  default: {
    ...labels,
  },
};

const models = {
  ProductDetails: {
    initialData: { ...product },
  },
};
```

## Event-Driven Architecture

### Event Bus Usage

Use event bus for cross-component communication:

```javascript
import { events } from '@dropins/tools/event-bus.js';

// Common Commerce events
events.on('authenticated', handler, { eager: true });
events.on('cart/data', handler, { eager: true });
events.on('auth/group-uid', handler, { eager: true });
events.on('aem/lcp', handler, { eager: true });
```

### Event Logging

Enable event logger for debugging:

```javascript
events.enableLogger(true);
```

### Critical Event Listeners

- Use `{ eager: true }` option for critical event listeners
- Critical events include: authentication, cart updates, customer group changes

## Commerce-Specific Patterns

### Cart Operations

- Listen to `cart/data` events for cart updates
- Cache cart data in session storage when appropriate
- Handle cart merge scenarios for authenticated users

### Order Management

- Support both authenticated and guest order viewing
- Handle order reference tokens for guest orders
- Implement proper redirects for order detail pages

### Product Operations

- Use Catalog Service for product data fetching
- Preload critical product images
- Handle product option selection and variation updates

## References

- SDK Documentation: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/
- Commerce Integration: https://experienceleague.adobe.com/developer/commerce/storefront/

