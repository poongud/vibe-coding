---
description: "Usage guidelines for performance optimization, lazy loading, asset optimization, and initialization best practices"
alwaysApply: false
---

# Performance Optimization Rules

## Lazy Loading

### Critical Content Loading

- Use `loadEager()` for critical above-the-fold content
- Defer non-critical drop-ins and blocks until after initial render
- Preload assets when appropriate (e.g., PDP images)

### Code Splitting

- Use dynamic imports for code splitting
- Load features on-demand rather than upfront
- Split large blocks into smaller, loadable chunks

### Example Lazy Loading

```javascript
// Lazy load non-critical features
events.on('aem/lcp', async () => {
  await import('./analytics.js');
  await import('./non-critical-feature.js');
});
```

## Asset Optimization

### Image Optimization

- Use SDK Image component with optimization parameters
- Support AEM Assets integration for image optimization
- Preload critical images with `loading: 'eager'`
- Use appropriate image sizes for responsive design

### Image Preloading Pattern

```javascript
import { Image, provider as UI } from '@dropins/tools/components.js';

async function preloadImageMiddleware(data) {
  const image = data?.images?.[0]?.url?.replace(/^https?:/, '');

  if (image) {
    await UI.render(Image, {
      src: url,
      loading: 'eager',
      // ... optimization params
    })(document.createElement('div'));
  }

  return data;
}
```

### Asset Loading Strategy

- Load critical assets immediately
- Defer non-critical assets until after LCP
- Use appropriate loading attributes (`loading: 'lazy'` vs `'eager'`)

## Initialization Optimization

### Duplicate Initialization Prevention

- Always use `initializeDropin()` wrapper to prevent duplicate initialization
- Check initialization status before re-initializing
- Use singleton pattern for global initializers

### Initialization Timing

- Use `mountImmediately()` for synchronous initialization when needed
- Defer analytics and non-critical features until after LCP
- Initialize features based on user interaction when possible

### Example Initialization Pattern

```javascript
export function initializeDropin(cb) {
  let initialized = false;

  return async function(...args) {
    if (initialized) return;
    initialized = true;
    return cb(...args);
  };
}
```

## Performance Best Practices

### Event Handling

- Use `debounce` for frequent events (scroll, resize, input)
- Throttle expensive operations
- Clean up event listeners when components unmount

### Data Fetching

- Cache frequently accessed data
- Use session storage for temporary data (e.g., cart data)
- Implement proper cache invalidation strategies

### Rendering Optimization

- Minimize DOM manipulations
- Use virtual components when appropriate
- Batch DOM updates when possible
- Avoid unnecessary re-renders

## Performance Monitoring

### Metrics to Track

- Largest Contentful Paint (LCP)
- First Input Delay (FID)
- Cumulative Layout Shift (CLS)
- Time to Interactive (TTI)

### Performance Tools

- Use browser DevTools for performance profiling
- Monitor Core Web Vitals
- Use Lighthouse for performance audits
- Track performance metrics in production

## References

- Web Performance: https://www.aem.live/developer/keeping-it-100
- Performance Best Practices: https://experienceleague.adobe.com/developer/commerce/storefront/

