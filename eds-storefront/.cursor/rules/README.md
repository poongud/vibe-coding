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

## VibeCode with Figma MCP - AI-Assisted Customization

VibeCode in Cursor enables AI-assisted development by generating code directly from design descriptions or Figma references, eliminating the need to manually create Figma designs first.

### What is VibeCode?

VibeCode is Cursor's AI-powered feature that allows you to:
- Describe designs in natural language and generate code
- Reference Figma files via MCP (Model Context Protocol) integration
- Generate components, blocks, and styles based on design intent
- Automatically map design tokens and apply EDS standards

### Setting Up Figma MCP Integration

1. **Enable MCP Server**: Configure Figma MCP server in Cursor settings
2. **Connect Figma Account**: Authenticate with your Figma account
3. **Grant Access**: Allow access to specific Figma files or teams

### Using VibeCode for Customization Without Creating Figma Designs

#### Method 1: Natural Language Design Description

Describe your design requirements directly to Cursor:

```
"Create a product card component with:
- Image on top
- Product title below image
- Price displayed prominently
- Add to cart button
- Use EDS design tokens for spacing and colors
- Make it responsive using grid tokens"
```

**VibeCode will:**
- Generate component code using SDK components (`ProductItemCard`, `Button`, `Price`)
- Apply appropriate design tokens (`--spacing-medium`, `--color-brand-500`, etc.)
- Follow EDS standards from `RULE.md`
- Create proper block structure with `decorate()` function

#### Method 2: Reference Existing Figma Files

If you have access to Figma files (even if you didn't create them):

```
"Use the design from Figma file [FILE_ID] frame [FRAME_NAME] to create a commerce checkout block.
Map the colors to EDS tokens and use SDK components where possible."
```

**VibeCode will:**
- Fetch design specifications from Figma via MCP
- Extract colors, spacing, typography values
- Map to existing EDS tokens in `styles/styles.css`
- Generate code using appropriate SDK components
- Create custom styles only when needed

#### Method 3: Iterative Design Refinement

Start with a basic description and refine:

```
"Create a cart item component"
→ Review generated code
→ "Make the remove button more prominent with alert color"
→ "Add spacing between items using grid tokens"
→ "Use headline-2 typography for product names"
```

### VibeCode Workflow for Commerce Blocks

1. **Describe the Block**:
   ```
   "Create a commerce-wishlist block that displays products in a grid,
   uses ProductItemCard components, and includes a remove button"
   ```

2. **VibeCode Generates**:
   - Block structure (`commerce-wishlist.js`, `.css`, `README.md`)
   - Integration with `@dropins/storefront-wishlist` drop-in
   - Proper use of SDK components
   - Design token usage

3. **Review & Refine**:
   - Check token mapping against `styles/styles.css`
   - Verify SDK component usage
   - Ensure EDS standards compliance
   - Test accessibility

4. **Iterate**:
   - Request specific changes: "Use spacing-large instead of spacing-medium"
   - Add features: "Include empty state with IllustratedMessage component"
   - Refine styling: "Apply shadow-2 to cards"

### Design Token Mapping with VibeCode

When using VibeCode, the AI automatically:

1. **Identifies Design Values**: Extracts colors, spacing, typography from descriptions or Figma
2. **Maps to EDS Tokens**: Matches values to existing tokens in `styles/styles.css`
3. **Uses Semantic Names**: Applies tokens like `--color-brand-500` instead of hardcoded `#454545`
4. **Suggests New Tokens**: If no match exists, suggests adding tokens following EDS convention

**Example Prompt:**
```
"Create a button with primary brand color, medium padding, and headline-2 typography"
```

**Generated Code:**
```css
.custom-button {
  background-color: var(--color-brand-500);
  padding: var(--spacing-medium);
  font: var(--type-headline-2-strong-font);
  letter-spacing: var(--type-headline-2-strong-letter-spacing);
}
```

### Component Selection with VibeCode

VibeCode intelligently selects SDK components:

**Prompt:**
```
"Create a form with email input, password input, and submit button"
```

**Generated Code:**
```javascript
import { Input, InputPassword, Button } from '@dropins/tools/components.js';

// Uses SDK components automatically
const emailField = h(Input, { type: 'email', ... });
const passwordField = h(InputPassword, { ... });
const submitButton = h(Button, { variant: 'primary', ... });
```

### Best Practices for VibeCode Customization

1. **Be Specific**: Include component types, layout requirements, and behavior
2. **Reference EDS**: Mention "use EDS tokens" or "follow design system standards"
3. **Specify Components**: Request specific SDK components when known
4. **Iterate Gradually**: Start simple, then add complexity
5. **Review Token Usage**: Verify generated code uses design tokens correctly
6. **Test Accessibility**: Ensure generated components meet WCAG standards

### Example VibeCode Prompts

**Creating a New Commerce Block:**
```
"Create a commerce-order-tracking block that:
- Uses OrderStatus drop-in container
- Displays order information in a card layout
- Uses headline-1 for order number
- Applies spacing-large for section spacing
- Includes loading state with Skeleton component"
```

**Customizing Existing Block:**
```
"Update commerce-cart block to:
- Use spacing-xbig instead of spacing-medium for cart wrapper
- Apply shadow-2 to order summary card
- Use informational color for info messages
- Make remove buttons use alert color"
```

**Design Token Updates:**
```
"Update all buttons in commerce-checkout to use border-radius-3 instead of border-radius-2"
```

### Benefits of VibeCode Approach

- **Faster Development**: Generate code directly from descriptions
- **Consistent Standards**: AI applies EDS tokens and SDK components automatically
- **No Design Tool Required**: Skip Figma creation step for rapid prototyping
- **Iterative Refinement**: Quickly adjust designs through conversation
- **Token Compliance**: Ensures proper design token usage
- **Component Reuse**: Automatically selects appropriate SDK components

### When to Use Figma vs VibeCode

**Use Figma MCP when:**
- You have existing Figma designs to reference
- Design specifications are already created
- You need pixel-perfect implementation
- Working with a design team's deliverables

**Use VibeCode descriptions when:**
- Rapid prototyping and iteration
- No existing Figma designs available
- Quick customization of existing blocks
- Exploring design variations
- Learning component and token usage

## Design System Architecture Diagram

### Core Triangle: Variables, Components, and Design

This simple diagram illustrates the fundamental triangular relationship between the three core layers of the design system:

```mermaid
graph TB
    %% Top vertex - Variables Layer
    VARS["Variables<br/>━━━━━━━━━━━━━━━━<br/>Design Tokens<br/>CSS Custom Properties<br/>styles/styles.css<br/><br/>• Color Tokens<br/>• Spacing Tokens<br/>• Typography Tokens<br/>• Shape Tokens<br/>• Grid Tokens"]

    %% Bottom left vertex - Components Layer
    COMPS["Components<br/>━━━━━━━━━━━━━━━━<br/>SDK Components<br/>Commerce Blocks<br/>Drop-in Containers<br/><br/>• @dropins/tools/components.js<br/>• /blocks/commerce-*/<br/>• @dropins/storefront-*/"]

    %% Bottom right vertex - Design Layer
    DESIGN["Design<br/>━━━━━━━━━━━━━━━━<br/>EDS Standards<br/>Token-First Approach<br/>Component Composition<br/><br/>• Token-First Styling<br/>• Component Composition<br/>• EDS Standards<br/>• Accessibility"]

    %% Triangle connections forming a triangle
    VARS <-->|"Provides Tokens"| COMPS
    COMPS <-->|"Uses Standards"| DESIGN
    DESIGN <-->|"Applies Tokens"| VARS

    style VARS fill:#fff4e6,stroke:#ff9800,stroke-width:4px
    style COMPS fill:#e8f5e9,stroke:#4caf50,stroke-width:4px
    style DESIGN fill:#f3e5f5,stroke:#9c27b0,stroke-width:4px
```

**How the Triangle Works:**

1. **Variables** → **Components**: Provides design tokens (colors, spacing, typography) that components use for styling
2. **Components** → **Design**: Components are composed and styled according to EDS standards
3. **Design** → **Variables**: Design standards determine which tokens are applied and how they're used

This triangular relationship ensures:
- **Consistency**: All components use the same design tokens
- **Standards Compliance**: Design layer enforces EDS standards across all components
- **Maintainability**: Changes to tokens automatically propagate to all components

### Complete Design System Flow

This comprehensive diagram shows how Variables, Components, and Design work together:

**Drop-ins Coverage:**
- **Drop-in Containers** (C3) are shown in the Components Layer as `@dropins/storefront-*/` (Cart, Checkout, PDP, etc.)
- **Commerce Blocks** (C2) use Drop-in Containers (shown with dotted arrow: C2 → C3)
- Drop-ins receive design tokens from Variables Layer (B3 → C3)
- Drop-ins apply EDS standards through Design Application layer (C3 → D1)
- Drop-ins are initialized via `scripts/initializers/` and rendered in Commerce Blocks using `decorate()` function

```mermaid
graph TB
    subgraph "Design Input"
        A1[Figma Design]
        A2[VibeCode Description]
        A3[Design Specs]
    end

    subgraph "Variables Layer"
        B1[Extract Values]
        B2[Map to EDS Tokens]
        B3[styles/styles.css<br/>CSS Custom Properties]
    end

    subgraph "Components Layer"
        C1[SDK Components<br/>@dropins/tools/components.js]
        C2[Commerce Blocks<br/>/blocks/commerce-*/]
        C3[Drop-in Containers<br/>@dropins/storefront-*/<br/>Cart, Checkout, PDP, etc.]
    end

    subgraph "Design Application"
        D1[Token-First Styling]
        D2[Component Composition]
        D3[EDS Standards]
        D4[Accessibility]
    end

    subgraph "Output"
        E1[UI Components<br/>Rendered from SDK]
        E2[Decorated Blocks<br/>Processed via decorate]
        E3[Accessible UI<br/>WCAG 2.1 AA Compliant]
    end

    A1 --> B1
    A2 --> B1
    A3 --> B1

    B1 --> B2
    B2 --> B3

    B3 --> C1
    B3 --> C2
    B3 --> C3

    C1 --> D1
    C2 --> D1
    C3 --> D1

    %% Show that Commerce Blocks use Drop-in Containers
    C2 -.->|"Uses"| C3

    D1 --> D2
    D2 --> D3
    D3 --> D4

    D4 --> E1
    D4 --> E2
    D4 --> E3

    style A1 fill:#e1f5ff
    style A2 fill:#e1f5ff
    style A3 fill:#e1f5ff
    style B3 fill:#fff4e6
    style C1 fill:#e8f5e9
    style C2 fill:#e8f5e9
    style C3 fill:#e8f5e9
    style D3 fill:#f3e5f5
    style E1 fill:#ffebee
    style E2 fill:#ffebee
    style E3 fill:#ffebee
```

## References

- SDK Documentation: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/
- SDK Design: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/design/
- SDK Components: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/components/overview/
- SDK Reference: https://experienceleague.adobe.com/developer/commerce/storefront/sdk/reference/
- Boilerplate Getting Started: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/getting-started/
- Boilerplate Customizing Blocks: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/customizing-blocks/

