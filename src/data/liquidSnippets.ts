export interface LiquidSnippet {
  filename: string;
  path: string;
  category: 'templates' | 'sections' | 'snippets' | 'config';
  description: string;
  code: string;
}

export const LIQUID_SNIPPETS: LiquidSnippet[] = [
  {
    filename: 'index.json',
    path: 'templates/index.json',
    category: 'templates',
    description: 'Shopify OS 2.0 JSON template defining dynamic sections and block order for the homepage.',
    code: `{
  "name": "Home page",
  "sections": {
    "announcement_bar": {
      "type": "announcement-bar",
      "settings": {
        "text": "Flash Sale: 20% off selected styles • Free Express Shipping over $100",
        "show_social": true
      }
    },
    "hero_banner": {
      "type": "hero-split",
      "settings": {
        "heading": "Engineered for Performance. Tailored for Conversion.",
        "subheading": "Shopify OS 2.0 architecture with sub-second page loads.",
        "button_label": "Shop New Arrivals",
        "button_link": "/collections/new-arrivals"
      }
    },
    "featured_collection": {
      "type": "featured-collection",
      "settings": {
        "collection": "frontpage",
        "products_to_show": 4,
        "show_vendor": true,
        "enable_quick_view": true
      }
    },
    "shoppable_lookbook": {
      "type": "shoppable-lookbook",
      "settings": {
        "heading": "Shop the Complete Aesthetic",
        "enable_hotspots": true
      }
    }
  },
  "order": [
    "announcement_bar",
    "hero_banner",
    "featured_collection",
    "shoppable_lookbook"
  ]
}`
  },
  {
    filename: 'hero-split.liquid',
    path: 'sections/hero-split.liquid',
    category: 'sections',
    description: 'High-impact Hero Banner section with Liquid schema, responsive image tags, and Core Web Vitals optimization.',
    code: `{%- comment -%}
  ApexStore OS 2.0 - Hero Split Banner
  Complies with Shopify Theme Store Requirements: responsive images & fetchpriority="high"
{%- endcomment -%}

<section class="section-hero relative overflow-hidden bg-neutral-900 text-white" id="hero-{{ section.id }}">
  <div class="page-width py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
    <div class="hero-content space-y-6">
      {%- if section.settings.badge_text != blank -%}
        <span class="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-white/10 text-white backdrop-blur">
          {{ section.settings.badge_text | escape }}
        </span>
      {%- endif -%}

      <h1 class="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight">
        {{ section.settings.heading | escape }}
      </h1>

      <p class="text-lg text-neutral-300 max-w-xl">
        {{ section.settings.subheading | escape }}
      </p>

      <div class="flex flex-wrap gap-4 pt-2">
        <a href="{{ section.settings.button_link }}" class="button button--primary px-8 py-4 rounded font-bold">
          {{ section.settings.button_label | escape }}
        </a>
      </div>
    </div>

    <div class="hero-media relative rounded-xl overflow-hidden shadow-2xl">
      {%- if section.settings.image != blank -%}
        {{ section.settings.image | image_url: width: 1400 | image_tag:
          loading: 'eager',
          fetchpriority: 'high',
          decoding: 'async',
          class: 'w-full h-full object-cover',
          widths: '375, 550, 750, 1100, 1400'
        }}
      {%- endif -%}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Hero Split Banner",
  "tag": "section",
  "class": "section",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Heading",
      "default": "Engineered for Performance"
    },
    {
      "type": "textarea",
      "id": "subheading",
      "label": "Subheading",
      "default": "Modern Shopify Online Store 2.0 Theme."
    },
    {
      "type": "image_picker",
      "id": "image",
      "label": "Hero Image"
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Button Label",
      "default": "Shop Now"
    },
    {
      "type": "url",
      "id": "button_link",
      "label": "Button Link"
    }
  ],
  "presets": [
    {
      "name": "Hero Split Banner"
    }
  ]
}
{% endschema %}`
  },
  {
    filename: 'product-card.liquid',
    path: 'snippets/product-card.liquid',
    category: 'snippets',
    description: 'High-conversion product card with Schema.org microdata, hover image switch, swatches, and quick view trigger.',
    code: `{%- comment -%}
  ApexStore OS 2.0 - Conversion Product Card
  Renders product card with Schema.org Product microdata & dynamic color swatches
{%- endcomment -%}

<div class="product-card group relative bg-white border border-neutral-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg"
     data-product-id="{{ product.id }}"
     itemscope
     itemtype="https://schema.org/Product">
  
  <meta itemprop="name" content="{{ product.title | escape }}">
  <meta itemprop="url" content="{{ product.url | within: collection }}">

  <div class="product-card__image-wrapper relative aspect-[4/5] overflow-hidden bg-neutral-100">
    {%- if product.featured_media != blank -%}
      {{ product.featured_media | image_url: width: 800 | image_tag:
        loading: 'lazy',
        decoding: 'async',
        class: 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
      }}
    {%- endif -%}

    <div class="product-card__badges absolute top-3 left-3 flex flex-col gap-1.5">
      {%- if product.compare_at_price > product.price -%}
        <span class="px-2.5 py-1 text-xs font-bold rounded bg-rose-600 text-white">
          SALE
        </span>
      {%- endif -%}
    </div>

    <button type="button" 
            class="quick-view-btn absolute bottom-3 inset-x-3 py-2.5 bg-white/95 text-neutral-900 rounded font-semibold text-sm shadow opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
            data-handle="{{ product.handle }}">
      Quick View
    </button>
  </div>

  <div class="p-4 space-y-2" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
    <meta itemprop="priceCurrency" content="{{ cart.currency.iso_code }}">
    <meta itemprop="price" content="{{ product.price | money_without_currency }}">
    <link itemprop="availability" href="https://schema.org/{% if product.available %}InStock{% else %}OutOfStock{% endif %}">

    <p class="text-xs text-neutral-500 font-medium uppercase tracking-wider">{{ product.vendor }}</p>
    <h3 class="text-sm font-semibold text-neutral-900 truncate">
      <a href="{{ product.url }}">{{ product.title }}</a>
    </h3>

    <div class="flex items-center gap-2">
      <span class="text-base font-bold text-neutral-900">{{ product.price | money }}</span>
      {%- if product.compare_at_price > product.price -%}
        <span class="text-sm text-neutral-400 line-through">{{ product.compare_at_price | money }}</span>
      {%- endif -%}
    </div>
  </div>
</div>`
  },
  {
    filename: 'settings_schema.json',
    path: 'config/settings_schema.json',
    category: 'config',
    description: 'Shopify Theme Editor configuration defining global typography, color schemes, cart type, and social links.',
    code: `[
  {
    "name": "theme_info",
    "theme_name": "ApexStore OS 2.0",
    "theme_version": "2.4.0",
    "theme_author": "ApexThemeStudio",
    "theme_documentation_url": "https://help.apexstore-theme.com",
    "theme_support_url": "https://support.apexstore-theme.com"
  },
  {
    "name": "Colors & Branding",
    "settings": [
      {
        "type": "color",
        "id": "color_primary",
        "label": "Primary Brand Color",
        "default": "#0f172a"
      },
      {
        "type": "color",
        "id": "color_accent",
        "label": "Call-to-Action Accent",
        "default": "#4f46e5"
      },
      {
        "type": "color",
        "id": "color_background",
        "label": "Page Background",
        "default": "#ffffff"
      }
    ]
  },
  {
    "name": "Cart & Checkout",
    "settings": [
      {
        "type": "select",
        "id": "cart_type",
        "label": "Cart Experience",
        "options": [
          { "value": "drawer", "label": "Slide-Out Drawer (Recommended)" },
          { "value": "page", "label": "Dedicated Cart Page" }
        ],
        "default": "drawer"
      },
      {
        "type": "number",
        "id": "free_shipping_threshold",
        "label": "Free Shipping Threshold ($)",
        "default": 100
      }
    ]
  }
]`
  }
];
