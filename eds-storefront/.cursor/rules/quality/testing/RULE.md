---
description: "Usage guidelines for testing requirements, code quality standards, and quality checklists"
alwaysApply: false
---

# Testing & Quality Standards

## Testing Requirements

### Block Testing

Test blocks in different contexts:

- **Page Contexts**: Test on different page types (home, product, cart, checkout, account)
- **User States**: Test with authenticated and guest users
- **Data States**: Test with empty data, loading states, error states
- **Responsive Behavior**: Verify behavior across different viewport sizes

### User Flow Testing

- Test complete user interaction flows
- Verify error scenarios and edge cases
- Test form submissions and validations
- Test navigation and routing

### Accessibility Testing

- Test with keyboard navigation
- Verify screen reader compatibility
- Check color contrast ratios
- Validate ARIA labels and roles
- Test with assistive technologies

### Browser Compatibility

- Test across supported browsers
- Verify functionality in different browser versions
- Test on mobile and desktop devices
- Check for browser-specific issues

## Code Quality Standards

### Code Patterns

- Follow existing code patterns and conventions
- Maintain consistency with codebase style
- Use established patterns for similar functionality
- Refactor when patterns become inconsistent

### TypeScript Usage

- Use TypeScript types when available
- Leverage type definitions from SDK
- Add type annotations for complex data structures
- Use JSDoc comments for type information

### Documentation

- Document complex logic and business rules
- Keep README files up-to-date
- Document configuration options
- Include code examples where helpful

### Function Design

- Keep functions focused and single-purpose
- Use meaningful variable and function names
- Keep functions reasonably sized
- Avoid deep nesting (max 3-4 levels)

### Error Handling

- Always handle errors appropriately
- Provide meaningful error messages
- Log errors for debugging
- Implement fallback behavior

## Quality Checklist

### Before Committing

- [ ] Code follows project conventions
- [ ] All tests pass (if applicable)
- [ ] Error handling is implemented
- [ ] Documentation is updated
- [ ] Code is reviewed for quality
- [ ] Performance considerations addressed
- [ ] Accessibility requirements met

### Code Review Checklist

- [ ] Code follows established patterns
- [ ] Error handling is appropriate
- [ ] Performance is optimized
- [ ] Accessibility is maintained
- [ ] Documentation is complete
- [ ] Edge cases are handled
- [ ] Security considerations addressed

## Testing Tools

### Recommended Tools

- Browser DevTools for debugging
- Lighthouse for performance audits
- Accessibility testing tools
- Screen reader testing
- Cross-browser testing tools

### Testing Approach

- Manual testing for user flows
- Automated testing for critical paths
- Performance testing for optimization
- Accessibility testing for compliance
- Security testing for vulnerabilities

## References

- Testing Best Practices: https://experienceleague.adobe.com/developer/commerce/storefront/
- Quality Standards: https://experienceleague.adobe.com/developer/commerce/storefront/

