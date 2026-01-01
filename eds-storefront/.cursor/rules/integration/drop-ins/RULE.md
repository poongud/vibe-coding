---
description: "Usage guidelines for drop-ins quick start, rendering containers, slots, API functions, and error handling patterns"
alwaysApply: false
---

> **Note:** This file covers basic usage patterns. For styling and layouts, see [styling.md](./styling.md). For customization (extending, labeling, dictionaries, linking), see [customization.md](./customization.md).

# Drop-ins Quick Start Guide

## Overview

Drop-ins are self-contained Commerce components (Cart, Checkout, Product Details) that include containers, API functions, and events. The boilerplate provides everything needed to use drop-ins with minimal configuration.

## What the Boilerplate Provides

The boilerplate includes everything you need:

- **Drop-in packages**: Installed in `package.json`
- **Optimized code**: Located in `scripts/__dropins__/`
- **Import maps**: Configured in `head.html`
- **Initializers**: Automatic setup in `scripts/initializers/`
- **Example blocks**: Demonstrating usage patterns

## How Drop-ins Work

Drop-ins integrate into your boilerplate project through:

1. **Import maps** (in `head.html`): Maps clean import paths (e.g., `@dropins/storefront-cart`) to optimized code
2. **Event bus** (`@dropins/tools/event-bus.js`): Pub/sub system for drop-in communication
3. **API functions**: Programmatic interfaces to control drop-in behavior
4. **Containers**: Pre-built UI components that render drop-in functionality
5. **Slots**: Extension points for customization

## Basic Usage Pattern

### Simple Container Rendering

Render a single drop-in container in a block:

```javascript
import '../../scripts/initializers/cart.js';
import { render as provider } from '@dropins/storefront-cart/render.js';
import CartSummaryList from '@dropins/storefront-cart/containers/CartSummaryList.js';
import { getProductLink } from '../../scripts/commerce.js';

export default async function decorate(block) {
  const createProductLink = (product) => getProductLink(product.url.urlKey, product.topLevelSku);

  await provider.render(CartSummaryList, {
    routeProduct: createProductLink,
    enableRemoveItem: true,
  })(block);
}
```

**Pattern Steps**:
1. Import the initializer for automatic setup
2. Import the render provider from the drop-in
3. Import the container component
4. Render the container with configuration options

### Rendering Multiple Containers

Render multiple containers in parallel for better performance:

```javascript
import '../../scripts/initializers/cart.js';
import { render as provider } from '@dropins/storefront-cart/render.js';
import CartSummaryList from '@dropins/storefront-cart/containers/CartSummaryList.js';
import OrderSummary from '@dropins/storefront-cart/containers/OrderSummary.js';
import { getProductLink, rootLink } from '../../scripts/commerce.js';

export default async function decorate(block) {
  // Create DOM structure
  const fragment = document.createRange().createContextualFragment(`
    <div class="cart__list"></div>
    <div class="cart__order-summary"></div>
  `);
  const $list = fragment.querySelector('.cart__list');
  const $summary = fragment.querySelector('.cart__order-summary');
  block.appendChild(fragment);

  const createProductLink = (product) => getProductLink(product.url.urlKey, product.topLevelSku);

  // Render multiple containers in parallel
  await Promise.all([
    provider.render(CartSummaryList, {
      routeProduct: createProductLink,
      enableRemoveItem: true,
    })($list),

    provider.render(OrderSummary, {
      routeCheckout: () => rootLink('/checkout'),
    })($summary),
  ]);
}
```

**Best Practices**:
- Use `Promise.all()` for parallel rendering when containers are independent
- Create DOM structure before rendering containers
- Use semantic class names for styling hooks

## Advanced Patterns

### Nesting Containers with Slots

Render containers inside other container slots for advanced composition:

```javascript
import '../../scripts/initializers/cart.js';
import { render as provider } from '@dropins/storefront-cart/render.js';
import OrderSummary from '@dropins/storefront-cart/containers/OrderSummary.js';
import EstimateShipping from '@dropins/storefront-cart/containers/EstimateShipping.js';
import Coupons from '@dropins/storefront-cart/containers/Coupons.js';
import { readBlockConfig } from '../../scripts/aem.js';
import { rootLink, getProductLink } from '../../scripts/commerce.js';

export default async function decorate(block) {
  const { 'enable-estimate-shipping': enableEstimateShipping = 'false' } = readBlockConfig(block);
  const createProductLink = (product) => getProductLink(product.url.urlKey, product.topLevelSku);

  await provider.render(OrderSummary, {
    routeProduct: createProductLink,
    routeCheckout: () => rootLink('/checkout'),
    slots: {
      EstimateShipping: async (ctx) => {
        if (enableEstimateShipping === 'true') {
          const wrapper = document.createElement('div');
          await provider.render(EstimateShipping, {})(wrapper);
          ctx.replaceWith(wrapper);
        }
      },
      Coupons: (ctx) => {
        const coupons = document.createElement('div');
        provider.render(Coupons)(coupons);
        ctx.appendChild(coupons);
      },
    },
  })(block);
}
```

**Slot Pattern**:
- Use conditional logic to control which slots render
- Create wrapper elements for nested containers
- Use `ctx.replaceWith()` or `ctx.appendChild()` to inject content
- Slots can be async for dynamic content loading

### Combining Multiple Drop-ins

Use multiple drop-ins in a single block when functionality overlaps:

```javascript
// Import event bus
import { events } from '@dropins/tools/event-bus.js';

// Import initializers for both drop-ins
import '../../scripts/initializers/cart.js';
import '../../scripts/initializers/wishlist.js';

// Import from both drop-ins
import { render as provider } from '@dropins/storefront-cart/render.js';
import CartSummaryList from '@dropins/storefront-cart/containers/CartSummaryList.js';
import * as Cart from '@dropins/storefront-cart/api.js';

import { render as wishlistRender } from '@dropins/storefront-wishlist/render.js';
import { WishlistToggle } from '@dropins/storefront-wishlist/containers/WishlistToggle.js';
import { WishlistAlert } from '@dropins/storefront-wishlist/containers/WishlistAlert.js';

import { getProductLink } from '../../scripts/commerce.js';

export default async function decorate(block) {
  // Create notification area
  const fragment = document.createRange().createContextualFragment(`
    <div class="cart__notification"></div>
  `);
  const $notification = fragment.querySelector('.cart__notification');
  block.appendChild(fragment);

  const routeToWishlist = '/wishlist';
  const createProductLink = (product) => getProductLink(product.url.urlKey, product.topLevelSku);

  // Render cart with wishlist functionality in slots
  await provider.render(CartSummaryList, {
    routeProduct: createProductLink,
    slots: {
      Footer: (ctx) => {
        // Add wishlist toggle to each cart item
        const $wishlistToggle = document.createElement('div');
        $wishlistToggle.classList.add('cart__action--wishlist-toggle');

        wishlistRender.render(WishlistToggle, {
          product: ctx.item,
          removeProdFromCart: Cart.updateProductsFromCart,
        })($wishlistToggle);

        ctx.appendChild($wishlistToggle);
      },
    },
  })(block);

  // Listen for wishlist events
  events.on('wishlist/alert', ({ action, item }) => {
    wishlistRender.render(WishlistAlert, {
      action,
      item,
      routeToWishlist,
    })($notification);

    setTimeout(() => {
      $notification.innerHTML = '';
    }, 5000);
  });
}
```

**Multi-Drop-in Pattern**:
- Import initializers for all drop-ins used
- Use different render providers for each drop-in
- Combine functionality through slots
- Listen to events from multiple drop-ins
- Coordinate state between drop-ins via event bus

### Using API Functions Without Containers

Call API functions directly for programmatic control without rendering UI:

```javascript
import '../../scripts/initializers/cart.js';
import * as Cart from '@dropins/storefront-cart/api.js';
import { events } from '@dropins/tools/event-bus.js';

export default async function decorate(block) {
  // Get cached cart data synchronously
  const cachedCart = Cart.getCartDataFromCache();
  console.log('Cached cart:', cachedCart);

  // Fetch fresh cart data
  const freshCart = await Cart.getCartData();
  console.log('Fresh cart:', freshCart);

  // Add products programmatically
  const button = block.querySelector('.add-to-cart-button');
  if (button) {
    button.addEventListener('click', async () => {
      try {
        await Cart.addProductsToCart([
          { sku: 'ABC123', quantity: 1 }
        ]);
        console.log('Product added successfully');
      } catch (error) {
        console.error('Failed to add product:', error);
      }
    });
  }

  // Update cart totals in custom UI
  events.on('cart/data', (cartData) => {
    const totalElement = block.querySelector('.cart-total');
    if (totalElement && cartData?.prices?.grandTotal) {
      totalElement.textContent = cartData.prices.grandTotal.value;
    }
  }, { eager: true });
}
```

**API Function Pattern**:
- Import API functions from drop-in's `api.js`
- Use cached data for synchronous access
- Fetch fresh data for async operations
- Listen to events to update custom UI
- Handle errors appropriately

## Error Handling

Handle errors gracefully with try/catch blocks and user notifications:

```javascript
import createMiniPDP from '../../scripts/components/commerce-mini-pdp/commerce-mini-pdp.js';
import createModal from '../modal/modal.js';
import { fetchPlaceholders } from '../../scripts/commerce.js';
import { InlineAlert } from '@dropins/tools/components.js';

export default async function decorate(block) {
  const placeholders = await fetchPlaceholders();
  let currentModal = null;

  // Custom message display function
  const showMessage = (message, type = 'error') => {
    const messageEl = block.querySelector('.mini-cart__message');
    if (messageEl) {
      // Use InlineAlert component for consistent error messaging
      const alert = InlineAlert({
        variant: type === 'error' ? 'negative' : 'informative',
        children: message,
      });
      messageEl.innerHTML = '';
      messageEl.appendChild(alert);
      messageEl.classList.add('visible');
      setTimeout(() => messageEl.classList.remove('visible'), 3000);
    }
  };

  async function handleEditButtonClick(cartItem) {
    try {
      // Attempt to load and show mini PDP
      const miniPDPContent = await createMiniPDP(cartItem);
      currentModal = await createModal([miniPDPContent]);

      if (currentModal.block) {
        currentModal.block.setAttribute('id', 'mini-pdp-modal');
      }

      currentModal.showModal();
    } catch (error) {
      console.error('Error opening mini PDP modal:', error);

      // Show error message using consistent error messaging
      showMessage(
        placeholders?.Global?.ProductLoadError || 'Failed to load product',
        'error'
      );
    }
  }

  // ... rest of block implementation
}
```

**Error Handling Best Practices**:
- Always wrap async operations in try/catch blocks
- Provide user-friendly error messages
- Use `InlineAlert` component from `@dropins/tools/components.js` for consistent error messaging
- Log errors for debugging
- Provide fallback behavior when operations fail

## Key Concepts

### Drop-in

A self-contained Commerce component (Cart, Checkout, Product Details) that includes:
- **Containers**: Pre-built UI components
- **API functions**: Programmatic interfaces
- **Events**: State change notifications

### Import Maps

Configuration in `head.html` that maps clean import paths to optimized code:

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

### Event Bus

Pub/sub system (`@dropins/tools/event-bus.js`) for drop-in communication:

- Drop-ins emit events when state changes (e.g., `cart/data`, `checkout/updated`)
- Listen to events to update custom UI or trigger logic
- Use `{ eager: true }` option for critical event listeners

**Common Events**:
- `cart/data` - Cart data updates
- `checkout/updated` - Checkout state changes
- `authenticated` - User authentication status
- `wishlist/alert` - Wishlist action notifications

### API Functions

Programmatic interfaces to control drop-in behavior without rendering UI:

- **Fetch data**: `Cart.getCartData()`, `Checkout.getCheckoutData()`
- **Trigger actions**: `Cart.addProductsToCart()`, `Checkout.placeOrder()`
- **Read cached state**: `Cart.getCartDataFromCache()`

### Slots

Extension points in containers where you can inject custom content or replace default behavior. Slots provide a powerful way to customize drop-in containers without modifying their core code.

**Slot Basics:**
- Used for deep customization beyond configuration options
- Can render nested containers
- Support conditional rendering
- Can be async for dynamic content
- Each container exposes specific slot names (e.g., `Header`, `Footer`, `Actions`)

**Slot Implementation Pattern:**

```javascript
await provider.render(ContainerName, {
  // ... other config
  slots: {
    SlotName: (ctx) => {
      // ctx is the slot context element
      // Inject custom content
      const customElement = document.createElement('div');
      customElement.textContent = 'Custom content';
      ctx.appendChild(customElement);
    },
    AnotherSlot: async (ctx) => {
      // Async slot for dynamic content
      const data = await fetchData();
      ctx.replaceWith(createCustomElement(data));
    },
  },
})(block);
```

**Slot Methods:**
- `ctx.appendChild(element)` - Add content to the slot
- `ctx.replaceWith(element)` - Replace the entire slot content
- `ctx.innerHTML = ''` - Clear slot content before adding new content

**Slot Best Practices:**
- Check slot availability before using (some slots may not exist in all containers)
- Use async slots for data fetching or dynamic content
- Maintain accessibility when replacing slot content
- Test slot behavior across different container states

## Drop-in Specific Guides

Each drop-in has its own documentation with:
- **Quick Start**: Basic setup and usage
- **Initialization**: Configuration and setup
- **Containers**: Available container components
- **Functions**: API functions reference
- **Events**: Event reference
- **Dictionary**: Localization keys
- **Slots**: Available slots for customization
- **Styles**: Styling options

**Available Drop-ins**:
- Cart (`@dropins/storefront-cart`)
- Checkout (`@dropins/storefront-checkout`)
- Product Details (PDP) (`@dropins/storefront-pdp`)
- Product Discovery (`@dropins/storefront-product-discovery`)
- Recommendations (`@dropins/storefront-recommendations`)
- User Account (`@dropins/storefront-account`)
- User Authentication (`@dropins/storefront-auth`)
- Order Management (`@dropins/storefront-order`)
- Wishlist (`@dropins/storefront-wishlist`)
- Personalization (`@dropins/storefront-personalization`)
- Payment Services (`@dropins/storefront-payment-services`)

## Summary

The boilerplate makes using drop-ins straightforward:

1. **Import initializer**: Automatic setup in `scripts/initializers/`
2. **Import containers**: From drop-in's containers directory
3. **Render with configuration**: Pass options and route functions
4. **Listen to events**: Update custom UI or trigger logic
5. **Use API functions**: For programmatic control

No manual package installation or complex configuration required. The boilerplate handles optimization, import maps, and initialization automatically.

## Related Documentation

- **[Styling & Layouts](./styling.md)** - Design tokens, CSS variables, layout customization
- **[Customization](./customization.md)** - Extending drop-ins, labeling, dictionaries, linking

## References

- **Drop-ins Quick Start**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/quick-start/
- **Slots**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/slots/
- **Drop-in Specific Guides**: https://experienceleague.adobe.com/developer/commerce/storefront/dropins/all/quick-start/#drop-in-specific-guides
- **Drop-ins Overview**: https://experienceleague.adobe.com/developer/commerce/storefront/drop-ins/
- **Using Drop-ins**: https://experienceleague.adobe.com/developer/commerce/storefront/drop-ins/using-drop-ins/

