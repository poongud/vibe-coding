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

## Extending Drop-ins with Commerce APIs

Extend drop-ins by integrating with Commerce GraphQL APIs to add custom functionality and data. This section covers how to extend drop-ins using Commerce APIs, GraphQL Extensibility API, transformers, and integration patterns.

### GraphQL Extensibility API

Use the GraphQL Extensibility API to extend existing GraphQL operations and add custom data requirements:

**Benefits:**
- Extend data payloads without increasing code complexity
- No negative performance impact
- Flexible customization through build-time modifications
- Integrates into storefront development pipeline

**Example: Adding Gift Message to Cart**

1. **Create UI for the feature:**
```javascript
// In your block
const giftMessageInput = document.createElement('textarea');
giftMessageInput.placeholder = 'Add gift message';
```

2. **Use Commerce GraphQL API to update cart:**
```javascript
import * as Cart from '@dropins/storefront-cart/api.js';

async function updateGiftMessage(message) {
  // Use GraphQL mutation to update cart with gift message
  const mutation = `
    mutation UpdateGiftMessage($cartId: String!, $giftMessage: String!) {
      setGiftOptionsOnCart(
        input: {
          cart_id: $cartId
          gift_message: {
            message: $giftMessage
          }
        }
      ) {
        cart {
          id
          gift_message {
            message
          }
        }
      }
    }
  `;

  // Execute mutation via Commerce API
}
```

3. **Extend cart drop-in to include gift message data:**
```javascript
// Extend GraphQL fragment to include gift message
const extendedCartFragment = `
  fragment ExtendedCart on Cart {
    id
    items {
      id
      product {
        name
      }
    }
    gift_message {
      message
    }
  }
`;
```

### Transformers

Transformers allow you to modify how drop-ins process and display data from Commerce APIs:

**Data Transformation Example:**
```javascript
import { events } from '@dropins/tools/event-bus.js';

// Transform cart data before display
events.on('cart/data', (cartData) => {
  // Transform product names
  if (cartData.items) {
    cartData.items = cartData.items.map(item => ({
      ...item,
      product: {
        ...item.product,
        name: transformProductName(item.product.name),
      },
    }));
  }
});
```

**Price Formatting Transformer:**
```javascript
function transformPrice(price) {
  // Custom price formatting logic
  return {
    ...price,
    formatted: `$${price.value.toFixed(2)}`,
  };
}
```

### Extending Checkout Drop-in

The checkout drop-in follows the Adobe Commerce out-of-process extensibility (OOPE) pattern:

**Adding Custom Payment Method:**
```javascript
import { render as provider } from '@dropins/storefront-checkout/render.js';
import PaymentMethods from '@dropins/storefront-checkout/containers/PaymentMethods.js';

export default async function decorate(block) {
  await provider.render(PaymentMethods, {
    slots: {
      CustomPaymentMethod: (ctx) => {
        // Add custom payment method UI
        const customPayment = document.createElement('div');
        customPayment.innerHTML = '<custom-payment-method></custom-payment-method>';
        ctx.appendChild(customPayment);
      },
    },
  })(block);
}
```

**Adding Address Validation:**
```javascript
import AddressValidation from '@dropins/storefront-checkout/containers/AddressValidation.js';

// Extend with custom validation logic
await provider.render(AddressValidation, {
  validateAddress: async (address) => {
    // Custom address validation
    const isValid = await validateWithThirdPartyService(address);
    return isValid;
  },
})(block);
```

### Commerce API Integration Patterns

**Fetching Custom Data:**
```javascript
import { CORE_FETCH_GRAPHQL } from '../../scripts/commerce.js';

async function fetchCustomData(cartId) {
  const query = `
    query GetCustomData($cartId: String!) {
      cart(cart_id: $cartId) {
        id
        custom_field {
          value
        }
      }
    }
  `;

  const response = await CORE_FETCH_GRAPHQL(query, { cartId });
  return response.data.cart.custom_field;
}
```

**Updating Commerce Data:**
```javascript
async function updateCustomData(cartId, customValue) {
  const mutation = `
    mutation UpdateCustomData($cartId: String!, $value: String!) {
      setCustomFieldOnCart(
        input: {
          cart_id: $cartId
          custom_field: $value
        }
      ) {
        cart {
          id
          custom_field {
            value
          }
        }
      }
    }
  `;

  return await CORE_FETCH_GRAPHQL(mutation, { cartId, value: customValue });
}
```

**Extending with Commerce APIs Best Practices:**
- Use GraphQL Extensibility API for data extensions
- Leverage transformers for data processing
- Follow OOPE pattern for checkout extensions
- Test API integrations thoroughly
- Handle errors gracefully
- Cache API responses when appropriate
- Document custom API integrations

## References

- SDK Documentation: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/
- Commerce Integration: https://experienceleague.adobe.com/developer/commerce/storefront/
- Extending Drop-ins: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/extending/
- GraphQL Extensibility API: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/reference/graphql/

