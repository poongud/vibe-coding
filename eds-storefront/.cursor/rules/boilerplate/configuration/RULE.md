---
description: "Usage guidelines for boilerplate configuration, environment-specific settings, and configuration file management"
alwaysApply: false
---

# Boilerplate Configuration Rules

## Configuration Overview

The boilerplate uses configuration files to manage environment-specific settings, Commerce endpoints, analytics, and other site-specific parameters.

## Configuration Files

### Local Development Configuration

**File**: `config.json` (project root)

#### Demo Configuration Setup

For local development, use the demo configuration as a starting point:

1. **Get Demo Config**: Copy the demo configuration from:
   - URL: `https://main--aem-boilerplate-commerce--hlxsites.aem.live/config.json`
   - Save as `config.json` in your project root

2. **Alternative**: Use the [config generator tool](https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/configuration/) to generate configuration with your backend values (may contain placeholders to fill in)

3. **Update Values**: Modify the configuration to connect to your own Commerce backend:
   - Update Commerce endpoints
   - Set store codes and identifiers
   - Configure API keys
   - Update analytics settings

4. **Runtime**: The AEM CLI automatically serves `config.json` at runtime

#### Demo Configuration Structure

The demo configuration includes:
- Commerce Core endpoint (`commerce-core-endpoint`)
- Catalog Service endpoint (`commerce-endpoint`)
- Store headers (Store, Store Code, Store View Code, Website Code)
- API keys and environment IDs
- Analytics configuration (AEP settings)
- Plugin configurations (picker rootCategory)

### Production Configuration Options

#### Option 1: Configuration Service (Recommended)

- Stores configuration at: `https://admin.hlx.page/config/{ORG}/sites/{SITE}/public.json`
- Configuration stored in same format as `public` section in `default-site.json`
- Allows configuration updates without code deployments
- **Note**: A local `config.json` in your repository will override the Configuration Service

#### Option 2: Repository-based Config (Simple)

- Create `config.json` file in repository root with production Commerce backend details
- Commit the file to your repository
- Edge Delivery Services serves this file at `/config.json` in production
- Start with demo config or use config generator tool, then update all values

## Production Configuration Templates

The boilerplate includes template configuration files with placeholders for your site setup. These templates provide a complete structure for production deployment.

### default-site.json

Comprehensive site configuration template for production deployment. This is the main configuration file that defines all aspects of your site.

**Structure**:

- **code**: Repository and source configuration
- **content**: Content source URL and type
- **folders**: URL path to content directory mappings
- **cdn**: Live and preview host configuration
- **headers**: HTTP headers configuration
- **public**: Public configuration including:
  - `commerce-core-endpoint`: Core Commerce GraphQL endpoint
  - `commerce-endpoint`: Catalog Service endpoint
  - `headers`: Store and API headers
  - `analytics`: Analytics configuration (AEP, store details)
  - `plugins`: Plugin configuration (e.g., picker rootCategory)
- **robots**: robots.txt configuration
- **sidekick**: Sidekick plugins configuration
- **access**: Admin access and authentication settings

**Complete Template Structure**:

```json
{
  "version": 1,
  "code": {
    "owner": "{ORG}",
    "repo": "{REPO}",
    "source": {
      "type": "github",
      "url": "https://github.com/{ORG}/{REPO}"
    }
  },
  "content": {
    "source": {
      "url": "{CONTENT_SOURCE}",
      "type": "onedrive"
    }
  },
  "folders": {
    "/products/": "/products/default"
  },
  "cdn": {
    "live": {
      "host": "main--{SITE}--{ORG}.aem.live"
    },
    "preview": {
      "host": "main--{SITE}--{ORG}.aem.page"
    }
  },
  "headers": {},
  "public": {
    "default": {
      "commerce-core-endpoint": "{ENDPOINT}",
      "commerce-endpoint": "{CS_ENDPOINT}",
      "headers": {
        "all": {
          "Store": "default"
        },
        "cs": {
          "Magento-Store-Code": "{STORE_CODE}",
          "Magento-Store-View-Code": "{STORE_VIEW_CODE}",
          "Magento-Website-Code": "{WEBSITE_CODE}",
          "x-api-key": "{COMMERCE_API_KEY}",
          "Magento-Environment-Id": "{COMMERCE_ENVIRONMENT_ID}"
        }
      },
      "analytics": {
        "aep-ims-org-id": "{IMS_ORG_ID}",
        "aep-datastream-id": "{DATASTREAM_ID}",
        "base-currency-code": "USD",
        "environment": "Production",
        "store-id": "{STORE_ID}",
        "store-name": "Main Website Store",
        "store-url": "{DOMAIN}",
        "store-view-id": "{STORE_VIEW_ID}",
        "store-view-name": "Default Store View",
        "website-id": "{WEBSITE_ID}",
        "website-name": "Main Website"
      },
      "plugins": {
        "picker": {
          "rootCategory": "{YOUR_ROOT_CATEGORY_ID}"
        }
      }
    }
  },
  "robots": {
    "txt": "User-agent: *\nAllow: /\nDisallow: /drafts/\nDisallow: /enrichment/\nDisallow: /tools/\nDisallow: /plugins/experimentation/\n\nSitemap: https://{DOMAIN}/sitemap-index.xml"
  },
  "sidekick": {
    "project": "Boilerplate",
    "plugins": [
      {
        "id": "cif",
        "title": "Commerce",
        "environments": ["edit"],
        "url": "https://main--{SITE}--{ORG}.aem.live/tools/picker/dist/index.html",
        "isPalette": true,
        "paletteRect": "top: 54px; left: 5px; bottom: 5px; width: 300px; height: calc(100% - 59px); border-radius: var(--hlx-sk-button-border-radius); overflow: hidden; resize: horizontal."
      },
      {
        "id": "personalisation",
        "title": "Personalisation",
        "environments": ["edit"],
        "url": "https://main--{SITE}--{ORG}.aem.live/tools/segments/dist/index.html",
        "isPalette": true,
        "paletteRect": "top: 54px; left: 5px; bottom: 5px; width: 300px; height: calc(100% - 59px); border-radius: var(--hlx-sk-button-border-radius); overflow: hidden; resize: horizontal."
      }
    ]
  },
  "access": {
    "admin": {
      "role": {
        "config_admin": ["{ADMIN_USER_EMAIL}"]
      },
      "requireAuth": "auto"
    }
  }
}
```

**Placeholders to Replace**:
- `{ORG}` - Organization name
- `{REPO}` - Repository name
- `{SITE}` - Site name
- `{CONTENT_SOURCE}` - Content source URL
- `{ENDPOINT}` - Commerce Core GraphQL endpoint
- `{CS_ENDPOINT}` - Catalog Service GraphQL endpoint
- `{STORE_CODE}` - Magento Store Code
- `{STORE_VIEW_CODE}` - Magento Store View Code
- `{WEBSITE_CODE}` - Magento Website Code
- `{COMMERCE_API_KEY}` - Commerce API key for Catalog Service
- `{COMMERCE_ENVIRONMENT_ID}` - Commerce environment ID
- `{IMS_ORG_ID}` - Adobe Experience Platform IMS Organization ID
- `{DATASTREAM_ID}` - AEP Datastream ID
- `{STORE_ID}` - Store ID (numeric)
- `{STORE_VIEW_ID}` - Store View ID (numeric)
- `{WEBSITE_ID}` - Website ID (numeric)
- `{DOMAIN}` - Site domain (e.g., `example.com`)
- `{YOUR_ROOT_CATEGORY_ID}` - Root category ID for product picker
- `{ADMIN_USER_EMAIL}` - Admin user email for configuration access

### default-fstab.yaml

Content source and folder mapping configuration. Defines where content is authored and how URL paths map to content directories.

**Structure**:
```yaml
mountpoints:
  /:
    url: https://content.da.live/{org}/{site}/
    type: markup

folders:
  /products/: /products/default
```

**Configuration Details**:
- **mountpoints**: Define where content is authored
  - `url`: Content source URL (replace `{org}` and `{site}` with your values)
  - `type`: Content type (typically `markup`)
- **folders**: Map URL paths to content directories
  - Example: `/products/` URL path maps to `/products/default` content directory

### default-query.yaml

Content indexing configuration for generating sitemap and enrichment data. Defines what content to index and which properties to extract.

**Structure**:
```yaml
version: 1
indices:
  sitemap:
    target: /sitemap.json
    exclude:
      - 'drafts/**'
      - 'enrichment/**'
      - 'fragments/**'
      - 'products/**'
    properties:
      title:
        select: head > meta[property="og:title"]
        value: |
          attribute(el, 'content')
      image:
        select: head > meta[property="og:image"]
        value: |
          attribute(el, 'content')
      description:
        select: head > meta[name="description"]
        value: |
          attribute(el, 'content')
      template:
        select: head > meta[name="template"]
        value: |
          attribute(el, 'content')
      robots:
        select: head > meta[name="robots"]
        value: |
          attribute(el, 'content')
      lastModified:
        select: none
        value: parseTimestamp(headers["last-modified"], "ddd, DD MMM YYYY hh:mm:ss GMT")
  enrichment:
    target: /enrichment/enrichment.json
    include:
      - '**/enrichment/**'
    properties:
      title:
        select: head > meta[property="og:title"]
        value: |
          attribute(el, 'content')
      products:
        select: head > meta[name="enrichment-products"]
        values: |
          match(attribute(el, 'content'), '([^,]+)')
      categories:
        select: head > meta[name="enrichment-categories"]
        values: |
          match(attribute(el, 'content'), '([^,]+)')
      positions:
        select: head > meta[name="enrichment-positions"]
        values: |
          match(attribute(el, 'content'), '([^,]+)')
```

**Configuration Details**:
- **sitemap**: Index configuration for sitemap generation
  - `target`: Output file (`/sitemap.json`)
  - `exclude`: Patterns to exclude (drafts, enrichment, fragments, products)
  - `properties`: Metadata to extract (title, image, description, template, robots, lastModified)
- **enrichment**: Index configuration for enrichment data
  - `target`: Output file (`/enrichment/enrichment.json`)
  - `include`: Patterns to include (enrichment content)
  - `properties`: Enrichment data to extract (title, products, categories, positions)

### default-sitemap.yaml

Sitemap generation configuration. Converts the indexed sitemap data into XML format.

**Structure**:
```yaml
sitemaps:
  default:
    source: /sitemap.json
    destination: /sitemap-content.xml
    lastmod: YYYY-MM-DD
```

**Configuration Details**:
- **sitemaps**: Sitemap definitions
  - `source`: Input file from `default-query.yaml` (`/sitemap.json`)
  - `destination`: Output XML sitemap file (`/sitemap-content.xml`)
  - `lastmod`: Date format for last modification date (`YYYY-MM-DD`)

The sitemap reads from the generated `sitemap.json` (created by `default-query.yaml`) and outputs an XML sitemap at the specified destination.

## Environment-Specific Configuration

### Configuration by Environment

Use different configuration values for different environments:

- **Local**: `config.json` in project root
  - Copy from [demo config](https://main--aem-boilerplate-commerce--hlxsites.aem.live/config.json) or generate with config generator tool
  - Automatically served by AEM CLI at runtime
  
- **Preview**: Configure in AEM.page branch settings
  - Set via AEM.page admin interface
  - Environment-specific preview configuration
  
- **Production**: Configure in AEM.live production settings
  - Use Configuration Service (recommended) or repository-based config
  - Production-specific settings

### Configuration Priority

1. Local `config.json` (if exists) - Highest priority
2. Configuration Service (`public.json`)
3. Default values from `default-site.json`

## Drop-in Initializers Configuration

Configure individual drop-ins in `scripts/initializers/`:

### Configuration Pattern

Each initializer file (e.g., `cart.js`, `checkout.js`, `pdp.js`) should:

1. Set appropriate GraphQL endpoint using `setEndpoint()`
2. Fetch placeholders for localization
3. Initialize drop-in with proper configuration

### Example: cart.js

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

## Commerce Configuration

### Storefront Configuration Overview

Commerce configuration connects your storefront to Adobe Commerce backend services. Key configuration areas include:

- **Endpoints**: GraphQL endpoints for Core Commerce and Catalog Service
- **Headers**: Store identifiers and API authentication
- **Store Settings**: Store codes, IDs, and view configurations
- **Analytics**: Adobe Experience Platform integration

### Commerce Endpoints

Configure two main endpoints:

1. **Commerce Core Endpoint** (`commerce-core-endpoint`)
   - Used for: Cart, Checkout, Orders, Account Management
   - GraphQL endpoint for core Commerce operations
   - Example: `https://your-commerce-instance.com/graphql`

2. **Catalog Service Endpoint** (`commerce-endpoint`)
   - Used for: Products, Search, Recommendations
   - GraphQL endpoint for Catalog Service
   - Example: `https://your-catalog-service.com/graphql`

### Commerce Headers Configuration

Configure headers in the `public.default.headers` section:

```json
"headers": {
  "all": {
    "Store": "default"
  },
  "cs": {
    "Magento-Store-Code": "{STORE_CODE}",
    "Magento-Store-View-Code": "{STORE_VIEW_CODE}",
    "Magento-Website-Code": "{WEBSITE_CODE}",
    "x-api-key": "{COMMERCE_API_KEY}",
    "Magento-Environment-Id": "{COMMERCE_ENVIRONMENT_ID}"
  }
}
```

**Header Types**:
- **all**: Headers applied to all requests
- **cs**: Headers specific to Catalog Service requests

**Required Headers**:
- `Magento-Store-Code`: Store code identifier
- `Magento-Store-View-Code`: Store view code identifier
- `Magento-Website-Code`: Website code identifier
- `x-api-key`: API key for Catalog Service authentication
- `Magento-Environment-Id`: Commerce environment ID

### Store Configuration

Configure store details in the `analytics` section:

```json
"analytics": {
  "base-currency-code": "USD",
  "environment": "Production",
  "store-id": "{STORE_ID}",
  "store-name": "Main Website Store",
  "store-url": "{DOMAIN}",
  "store-view-id": "{STORE_VIEW_ID}",
  "store-view-name": "Default Store View",
  "website-id": "{WEBSITE_ID}",
  "website-name": "Main Website"
}
```

**Store Identifiers**:
- Use numeric IDs from your Commerce instance
- Match store codes with your Commerce configuration
- Ensure consistency across environments

## Configuration Best Practices

### Security

- Never commit sensitive credentials to repository
- Use Configuration Service for production secrets
- Store API keys securely
- Use environment variables when possible

### Organization

- Keep configuration files organized and documented
- Use consistent naming conventions
- Document all placeholder values
- Maintain separate configs for different environments

### Maintenance

- Regularly review and update configuration
- Keep configuration templates up-to-date
- Document configuration changes
- Test configuration changes in preview before production

### Validation

- Validate configuration structure before deployment
- Test endpoint connectivity
- Verify header configurations
- Check analytics configuration

## Configuration References

### Boilerplate Configuration
- **Boilerplate Configuration Overview**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/configuration/
- **Production Configuration Templates**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/configuration/#production-configuration-templates
- **Demo Configuration (Local Development)**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/configuration/#demo-configuration-local-development
- **Environment-Specific Configuration**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/configuration/#environment-specific-configuration

### Storefront Setup
- **Storefront Configuration Guide**: https://experienceleague.adobe.com/developer/commerce/storefront/setup/configuration/
- **Commerce Configuration**: https://experienceleague.adobe.com/developer/commerce/storefront/setup/configuration/commerce-configuration/
- **CORS Setup**: https://experienceleague.adobe.com/developer/commerce/storefront/setup/cors-setup/
- **CORS Troubleshooting**: https://experienceleague.adobe.com/developer/commerce/storefront/setup/cors-troubleshooting/

### Additional Resources
- **Multistore Setup**: https://experienceleague.adobe.com/developer/commerce/storefront/how-tos/multistore/
- **Boilerplate Overview**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/
- **Getting Started**: https://experienceleague.adobe.com/developer/commerce/storefront/boilerplate/getting-started/

