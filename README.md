# Nuxt 4 Professional Boilerplate

A production-ready, professional Nuxt 4 boilerplate following modern best practices and industry standards.

## 🚀 Features

- ⚡️ **Nuxt 4** - Latest version with all modern features
- 📘 **TypeScript** - Full type safety with strict mode enabled
- 🎨 **Tailwind CSS** - Utility-first CSS framework with custom configuration
- 🍍 **Pinia** - Intuitive state management
- 🌍 **i18n** - Internationalization support (English & Portuguese included)
- 🖼️ **Nuxt Image** - Automatic image optimization
- ✨ **ESLint & Prettier** - Code quality and formatting
- 🧪 **Vitest** - Unit testing framework
- 🎯 **Professional Structure** - Well-organized folder structure
- 🔒 **Type Safety** - Comprehensive TypeScript types
- 🌙 **Dark Mode** - Built-in dark mode support
- 📱 **Responsive** - Mobile-first responsive design

## 📁 Project Structure

```
.
├── assets/                 # Static assets (CSS, images, fonts)
│   └── css/
│       └── main.css       # Global styles and Tailwind directives
├── components/            # Vue components
│   ├── AppHeader.vue
│   ├── AppFooter.vue
│   ├── FeatureCard.vue
│   ├── Counter.vue
│   ├── ThemeToggle.vue
│   └── LanguageSwitcher.vue
├── composables/          # Composable functions
│   ├── useApi.ts
│   └── useFormatDate.ts
├── layouts/              # Layout components
│   └── default.vue
├── locales/              # i18n translations
│   ├── en.json
│   └── pt.json
├── middleware/           # Route middleware
│   └── auth.ts
├── pages/                # Application pages (auto-routing)
│   ├── index.vue
│   ├── about.vue
│   └── dashboard.vue
├── public/               # Public static files
│   └── favicon.ico
├── server/               # Server-side code
│   └── api/              # API routes
│       ├── hello.ts
│       └── users/
│           ├── index.ts
│           └── [id].ts
├── stores/               # Pinia stores
│   └── user.ts
├── types/                # TypeScript type definitions
│   └── index.ts
├── utils/                # Utility functions
│   ├── format.ts
│   └── validation.ts
├── app.vue               # Main app component
├── error.vue             # Error page
├── nuxt.config.ts        # Nuxt configuration
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── vitest.config.ts      # Vitest configuration
├── eslint.config.mjs     # ESLint configuration
└── .prettierrc           # Prettier configuration
```

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0 (or yarn/pnpm)

### Installation

1. Clone or download this repository

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example`:

```bash
# Copy and edit the example file
cp .env.example .env
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Generate static site:

```bash
npm run generate
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run generate` | Generate static site |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Run TypeScript type checking |
| `npm run test` | Run tests with Vitest |
| `npm run test:ui` | Run tests with UI |
| `npm run test:coverage` | Generate test coverage report |

## 🎯 Core Concepts

### State Management with Pinia

Store files are located in the `stores/` directory. Example:

```typescript
import { useUserStore } from '~/stores/user'

const userStore = useUserStore()
userStore.updateName('New Name')
```

### Composables

Reusable composition functions in `composables/`:

```typescript
const { formatDate } = useFormatDate()
const formattedDate = formatDate(new Date())
```

### API Routes

Server API routes are in `server/api/`:

```typescript
// Access at /api/hello
export default defineEventHandler(() => {
  return { message: 'Hello!' }
})
```

### Internationalization

Switch languages using the `LanguageSwitcher` component or programmatically:

```typescript
const { locale, setLocale, t } = useI18n()
setLocale('pt')
```

### Styling

This boilerplate uses Tailwind CSS with custom utilities defined in `assets/css/main.css`:

- `.btn` - Base button styles
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.container-custom` - Custom container with max-width

## 🔧 Configuration

### Environment Variables

Configure your application using environment variables in `.env`:

```bash
APP_NAME="Your App Name"
API_BASE_URL=http://localhost:3000/api
API_SECRET=your-secret-key
```

### Nuxt Configuration

Modify `nuxt.config.ts` to customize:

- Modules and plugins
- Runtime config
- Build options
- App metadata
- And more...

### Tailwind Configuration

Customize Tailwind in `tailwind.config.ts`:

- Colors
- Fonts
- Spacing
- Breakpoints
- Custom utilities

## 📦 Key Dependencies

- **nuxt**: ^4.0.0 - The Nuxt framework
- **vue**: latest - Vue.js
- **@nuxtjs/tailwindcss**: ^6.12.2 - Tailwind CSS module
- **@pinia/nuxt**: ^0.5.5 - Pinia state management
- **@nuxtjs/i18n**: ^8.5.5 - Internationalization
- **@nuxt/image**: ^1.8.1 - Image optimization
- **@nuxt/eslint**: ^0.5.7 - ESLint integration
- **vitest**: ^2.1.8 - Testing framework

## 🧪 Testing

This boilerplate includes Vitest for unit testing. Test files should be placed next to the components/functions they test with a `.test.ts` or `.spec.ts` extension.

Example test:

```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyComponent from './MyComponent.vue'

describe('MyComponent', () => {
  it('renders properly', () => {
    const wrapper = mount(MyComponent)
    expect(wrapper.text()).toContain('Hello')
  })
})
```

Run tests:

```bash
npm run test
```

## 🎨 Customization

### Adding a New Page

Simply create a new `.vue` file in the `pages/` directory:

```vue
<!-- pages/my-page.vue -->
<template>
  <div>
    <h1>My New Page</h1>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'My Page',
})
</script>
```

The page will automatically be available at `/my-page`.

### Creating a Component

Create reusable components in `components/`:

```vue
<!-- components/MyComponent.vue -->
<template>
  <div class="my-component">
    {{ message }}
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message: string
}>()
</script>
```

Components are auto-imported, no need to manually import them!

### Adding API Endpoints

Create server routes in `server/api/`:

```typescript
// server/api/my-endpoint.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return { success: true, data: body }
})
```

## 🚀 Deployment

### Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy!

### Netlify

1. Build command: `npm run build`
2. Publish directory: `.output/public`

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
CMD ["node", ".output/server/index.mjs"]
```

## 📖 Best Practices

1. **Use Composables** - Extract reusable logic into composables
2. **Type Everything** - Leverage TypeScript for better DX
3. **Component Composition** - Keep components small and focused
4. **Server-Side Logic** - Use server API routes for sensitive operations
5. **Optimize Images** - Use `<NuxtImg>` for automatic optimization
6. **Internationalization** - Use i18n for all user-facing text
7. **Error Handling** - Implement proper error boundaries
8. **Testing** - Write tests for critical functionality

## 📚 Resources

- [Nuxt 4 Documentation](https://nuxt.com/docs/4.x)
- [Vue.js Documentation](https://vuejs.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vitest Documentation](https://vitest.dev/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this boilerplate for your projects!

## 💡 Tips

- Use `definePageMeta()` for route-specific metadata and middleware
- Leverage auto-imports for Vue APIs and your composables
- Use server routes for any sensitive operations
- Configure SEO meta tags in `app.vue` or page components
- Use the Nuxt DevTools for debugging (enabled by default in dev mode)

---

Built with ❤️ using Nuxt 4

