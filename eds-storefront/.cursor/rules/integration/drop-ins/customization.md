---
description: "Usage guidelines for extending drop-ins, labeling, dictionaries, and linking patterns"
alwaysApply: false
---

# Drop-ins Customization

## Extending Drop-ins

### Extend, Substitute, or Create?

When customizing drop-ins, you have three approaches:

**1. Extend (Recommended)**
- Modify or enhance existing drop-ins using slots, styling, events, or configuration
- Fully supported by Adobe
- Maintains compatibility with updates
- Use slots, CSS overrides, event listeners, and configuration options

**2. Substitute**
- Replace an Adobe drop-in entirely with a third-party solution
- Requires full maintenance responsibility
- May have compatibility risks with future updates
- Not recommended unless necessary

**3. Create**
- Build a brand-new drop-in from scratch using the Drop-in SDK
- Currently in early access
- Requires significant development effort
- Use only when existing drop-ins cannot meet requirements

**Always prefer extending over substituting or creating.**

### Extending Drop-in Components

Extending existing drop-ins is the recommended approach for customization:

**Extension Methods:**

1. **Slots** - Inject custom HTML/components at predefined points
2. **Styling** - Override CSS, modify layouts, replace visual components
3. **Events** - Listen to data events and add custom behavior
4. **Configuration** - Modify drop-in settings and options
5. **Transformers** - Change how drop-ins process and display data

**Extension Example:**

```javascript
import { render as provider } from '@dropins/storefront-cart/render.js';
import CartSummaryList from '@dropins/storefront-cart/containers/CartSummaryList.js';
import { events } from '@dropins/tools/event-bus.js';

export default async function decorate(block) {
  // Extend via slots
  await provider.render(CartSummaryList, {
    slots: {
      Footer: (ctx) => {
        // Add custom footer content
        const customFooter = document.createElement('div');
        customFooter.className = 'custom-footer';
        customFooter.textContent = 'Custom footer content';
        ctx.appendChild(customFooter);
      },
    },
  })(block);

  // Extend via events
  events.on('cart/data', (cartData) => {
    // Add custom behavior on cart updates
    updateCustomUI(cartData);
  });

  // Extend via styling (in CSS file)
  // Use CSS custom properties and overrides
}
```

**Extension Best Practices:**
- Use slots for structural changes
- Use events for behavioral extensions
- Use CSS for visual customization
- Use configuration for functional changes
- Document all extensions for maintainability
- Test extensions after drop-in updates

**Note:** For extending drop-ins with Commerce APIs (GraphQL Extensibility API, transformers, Commerce API integration), see the [Commerce Integration Rules](../commerce/RULE.md#extending-drop-ins-with-commerce-apis).

## Labeling

Labeling refers to customizing text labels and messages in drop-ins. Drop-ins use dictionaries (i18n) for all user-facing text.

### Dictionary-Based Labeling

All drop-in text comes from dictionaries that can be customized:

**Dictionary Structure:**

```javascript
const customDictionary = {
  en: {
    'cart.add-to-cart': 'Add to Cart',
    'cart.remove-item': 'Remove Item',
    'checkout.place-order': 'Place Order',
    // ... more labels
  },
  es: {
    'cart.add-to-cart': 'Añadir al Carrito',
    // ... Spanish translations
  },
};
```

### Customizing Labels

**Method 1: Override Dictionary Keys**

```javascript
import { initialize, setEndpoint } from '@dropins/storefront-cart/api.js';
import { fetchPlaceholders } from '../../scripts/commerce.js';

await initializeDropin(async () => {
  const placeholders = await fetchPlaceholders();

  // Merge custom labels with placeholders
  const customLabels = {
    default: {
      ...placeholders,
      'cart.add-to-cart': 'Add to Shopping Cart', // Override label
      'cart.empty-cart': 'Your cart is empty', // Custom message
    },
  };

  await initialize({
    langDefinitions: customLabels,
  });
});
```

**Method 2: Use Placeholders**

```javascript
// In your initializer
import { fetchPlaceholders } from '../../scripts/commerce.js';

const placeholders = await fetchPlaceholders();
// placeholders contains all dictionary keys from AEM
// Customize in AEM content or override programmatically
```

**Method 3: Dynamic Label Updates**

```javascript
import { events } from '@dropins/tools/event-bus.js';

// Listen for events and update labels dynamically
events.on('cart/updated', () => {
  // Update labels based on cart state
  updateLabelsBasedOnState();
});
```

**Labeling Best Practices:**
- Use dictionary keys consistently across all drop-ins
- Provide translations for all supported languages
- Keep labels concise and user-friendly
- Test labels with different content lengths
- Use semantic keys (e.g., `cart.add-to-cart` not `button1`)

## Dictionaries

Dictionaries (i18n) provide internationalization support for drop-ins. All user-facing text is stored in dictionaries.

### Dictionary Structure

Dictionaries are organized by language code:

```javascript
{
  default: {
    'cart.add-to-cart': 'Add to Cart',
    'cart.remove-item': 'Remove Item',
    'checkout.place-order': 'Place Order',
    'checkout.shipping-address': 'Shipping Address',
    // ... more keys
  },
  es: {
    'cart.add-to-cart': 'Añadir al Carrito',
    // ... Spanish translations
  },
  fr: {
    'cart.add-to-cart': 'Ajouter au Panier',
    // ... French translations
  },
}
```

### Dictionary Keys

Dictionary keys follow a pattern: `{drop-in}.{component}.{action}` or `{drop-in}.{label}`

**Common Key Patterns:**
- `cart.*` - Cart-related labels
- `checkout.*` - Checkout-related labels
- `pdp.*` - Product detail page labels
- `account.*` - Account-related labels
- `order.*` - Order-related labels

### Using Dictionaries

**Fetching Placeholders:**

```javascript
import { fetchPlaceholders } from '../../scripts/commerce.js';

// Fetch placeholders from AEM
const placeholders = await fetchPlaceholders();
// Returns: { default: { ... }, es: { ... }, fr: { ... } }
```

**Initializing with Custom Dictionary:**

```javascript
import { initialize, setEndpoint } from '@dropins/storefront-cart/api.js';
import { CORE_FETCH_GRAPHQL, fetchPlaceholders } from '../../scripts/commerce.js';

await initializeDropin(async () => {
  setEndpoint(CORE_FETCH_GRAPHQL);

  const placeholders = await fetchPlaceholders();

  // Customize dictionary
  const customDictionary = {
    default: {
      ...placeholders.default,
      'cart.add-to-cart': 'Add to Shopping Cart',
    },
  };

  await initialize({
    langDefinitions: customDictionary,
  });
});
```

**Dictionary Best Practices:**
- Always provide a `default` language
- Use consistent key naming conventions
- Keep keys semantic and descriptive
- Test with multiple languages
- Document custom dictionary keys

## Linking

Linking refers to how drop-ins handle navigation and URL generation for products, categories, checkout, and other pages.

### Route Functions

Drop-ins use route functions to generate URLs for navigation:

**Common Route Functions:**

```javascript
// Product link
const routeProduct = (product) => {
  return getProductLink(product.url.urlKey, product.topLevelSku);
};

// Checkout link
const routeCheckout = () => {
  return rootLink('/checkout');
};

// Category link
const routeCategory = (category) => {
  return rootLink(`/category/${category.urlKey}`);
};
```

### Implementing Route Functions

**Product Links:**

```javascript
import { getProductLink } from '../../scripts/commerce.js';

const routeProduct = (product) => {
  // Handle different product types
  if (product.url?.urlKey && product.topLevelSku) {
    return getProductLink(product.url.urlKey, product.topLevelSku);
  }
  return '#';
};
```

**Checkout Links:**

```javascript
import { rootLink } from '../../scripts/commerce.js';

const routeCheckout = () => {
  return rootLink('/checkout');
};
```

**Account Links:**

```javascript
const routeAccount = (path) => {
  return rootLink(`/account/${path}`);
};
```

### Using Route Functions in Containers

```javascript
import { render as provider } from '@dropins/storefront-cart/render.js';
import CartSummaryList from '@dropins/storefront-cart/containers/CartSummaryList.js';
import { getProductLink, rootLink } from '../../scripts/commerce.js';

export default async function decorate(block) {
  const routeProduct = (product) => {
    return getProductLink(product.url.urlKey, product.topLevelSku);
  };

  const routeCheckout = () => {
    return rootLink('/checkout');
  };

  await provider.render(CartSummaryList, {
    routeProduct,
    routeCheckout,
  })(block);
}
```

### Linking Best Practices

- Always provide route functions for navigation
- Handle edge cases (missing URLs, invalid data)
- Use consistent URL patterns across the site
- Support both relative and absolute URLs
- Test links in different contexts (authenticated, guest, etc.)

## References

- **Extend or Create**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/extend-or-create/
- **Labeling**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/labeling/
- **Dictionaries**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/dictionaries/
- **Linking**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/linking/
- **Extending**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/extending/

