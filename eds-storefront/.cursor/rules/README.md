# Cursor Rules Directory

This directory contains development rules organized by category for the Adobe Commerce Storefront SDK & Boilerplate project.

## Directory Structure

```
.cursor/rules/
├── RULE.md                    # Main rule file (always applies, includes all rules)
├── README.md                  # This file - overview documentation
├── sdk/                       # SDK-related rules
│   ├── architecture/          # Core SDK structure and initialization patterns
│   │   └── RULE.md
│   ├── components/            # Component usage and design system
│   │   └── RULE.md
│   └── reference/             # SDK reference patterns and utilities
│       └── RULE.md
├── boilerplate/               # Boilerplate development rules
│   ├── configuration/         # Configuration and environment setup
│   │   └── RULE.md
│   └── blocks/                # Block development patterns
│       ├── RULE.md
│       └── block-template.js  # Template for creating new blocks
├── integration/               # Integration patterns
│   ├── commerce/              # Commerce-specific integration patterns
│   │   └── RULE.md
│   └── drop-ins/              # Drop-ins quick start and usage patterns
│       └── RULE.md
└── quality/                   # Quality and performance rules
    ├── performance/           # Performance best practices
    │   └── RULE.md
    ├── code-organization/     # File structure and import patterns
    │   └── RULE.md
    └── testing/               # Testing and quality standards
        └── RULE.md
```

## Main Rule File

The main `RULE.md` file at the root of `.cursor/rules/` is set to `alwaysApply: true` and serves as the entry point that references all specialized rule categories. This ensures all rules are consistently applied across the project.

## Rule Categories

### SDK (`sdk/`)
SDK-related rules grouped together:
- **Architecture** (`sdk/architecture/`) - Drop-ins SDK structure, initialization patterns, and endpoint management
- **Components** (`sdk/components/`) - Component usage, design tokens, and maintaining design consistency
- **Reference** (`sdk/reference/`) - Event-driven architecture, rendering, navigation, GraphQL, and SDK utilities

### Boilerplate (`boilerplate/`)
Boilerplate development rules:
- **Configuration** (`boilerplate/configuration/`) - Environment-specific configuration, configuration files, and setup
- **Blocks** (`boilerplate/blocks/`) - Block structure, decoration patterns, configuration, and documentation standards

### Integration (`integration/`)
Integration patterns:
- **Commerce** (`integration/commerce/`) - GraphQL endpoints, authentication, data fetching, and event-driven architecture
- **Drop-ins** (`integration/drop-ins/`) - Drop-ins quick start, rendering containers, slots, API functions, and error handling

### Quality (`quality/`)
Quality and performance rules:
- **Performance** (`quality/performance/`) - Lazy loading, asset optimization, and initialization optimization
- **Code Organization** (`quality/code-organization/`) - File structure conventions, import patterns, and error handling standards
- **Testing** (`quality/testing/`) - Testing requirements, code quality standards, and quality checklists

## Usage

These rules are automatically applied by Cursor when working on this project. They guide:

- Code structure and organization
- Component usage patterns
- Best practices and conventions
- Testing and quality standards

## References

- SDK Documentation: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/
- SDK Design: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/design/
- SDK Components: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/components/overview/
- SDK Reference: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/reference/
- Boilerplate Getting Started: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/getting-started/
- Boilerplate Customizing Blocks: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/customizing-blocks/

