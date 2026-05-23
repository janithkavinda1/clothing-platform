# LOOM — Architectural & Features Report

---

## 📌 Section 1: Features Implemented

### Mandatory Core Features
* **Fetch clothing products from DummyJSON** — Successfully retrieves live products, query matching, and category lists from the DummyJSON API.
* **Responsive Grid Layout** — Implementation of mobile-first grid structures with 2 columns on mobile, 3 on tablet, and 4 on desktop.
* **Live Debounced Search** — Reactive search input with 400ms debounce buffer to limit API queries and maximize viewport performance.
* **Category Filtering** — Custom filter buttons isolating ONLY clothing slugs (`mens-shirts`, `womens-dresses`, `womens-tops`, `tops`, `mens-shoes`, `womens-shoes`, `womens-bags`, `sunglasses`).
* **Detail Views** — Adaptive detailed viewports leveraging dynamic routing (`/product/:id`) and quick-add modals.
* **Strict TypeScript Type Safety** — Strict compilation type safety (`strict: true`) with zero `any` parameters throughout the application.
* **Multi-Component Architecture** — Solid modular separation of layouts, stores, views, assets, and utilities.
* **No Console Errors** — Production-ready compilation with zero warnings or errors.

### Bonus Advanced Features
* **Authentication Simulation** — Simulates login using JWT tokens and rehydrates session profile on bootstrap.
* **Shopping Cart Store** — Global state cart managing size selection, quantity steppers, subtotal aggregators, and localStorage persistence.
* **Dynamic Routing** — Highly editorial dynamic product routes featuring related product sliders.
* **Dark Mode Toggler** — Local preference caching dark theme toggler integrating class-level Tailwinds.

### Extra Premium Polish
* **GSAP Scroll Animations** — Professional entry staggers and scroll triggers applied on the Hero Banner and Details pane.
* **Skeleton Shimmer Cards** — Shimmer layout grids replacing loaders during pending API fetches.
* **Toast Notification Stack** — Non-blocking, stacked notifications for cart additions, wishlist updates, and authentication alerts.
* **Marquee Announcement Strip** — Thin, infinitely scrolling marquee banner for marketing alerts.
* **Parallax Scrolling** — Dynamic viewport calculation moving hero text elements on scrolling.
* **Navbar Transitioning** — Glassmorphism headers shifting transparent to opaque on scrolling.
* **Wishlist Toggling** — Heart icon wishlist tracking with custom toast notifications.
* **Inventory Stock Indicators** — Inventory alerts highlighting quantity thresholds (green, orange, red).

---

## 🗂️ Section 2: Component Hierarchy

```
App.vue (Layout portal shell)
├── AnnouncementBar.vue
├── NavBar.vue
├── RouterView [Mode: mode="out-in", Page Transition: opacity 0.25s]
│   ├── HomeView.vue
│   │   ├── HeroBanner.vue
│   │   ├── FilterBar.vue
│   │   ├── SkeletonCard.vue  (×8, loading fallback)
│   │   ├── ProductCard.vue   (×n, grid list)
│   │   ├── ProductModal.vue  (Interactive overlay details)
│   │   └── FooterBar.vue
│   ├── ProductDetailView.vue
│   │   └── ProductCard.vue   (×4, related products row)
│   └── LoginView.vue
├── CartSidebar.vue           (Right-sliding drawer)
└── ToastNotification.vue     (Portal toast stacks)
```

---

## 🏗️ Section 3: Architectural Decisions

* **Pinia State Store** — Adopted Pinia over Vuex to facilitate standard Composition API stores, type support, and eliminate mutation boilerplates.
* **Composition API Composables** — Separation of concerns achieved by packaging reusable logics inside custom composables (`useProducts`, `useToast`, `useAnimations`).
* **GSAP over CSS Keyframes** — GSAP registers robust ScrollTrigger features, easing curves, and staggers that would be extremely verbose in standard CSS.
* **@vueuse/core Utilities** — Direct integration of `useScroll` and `useIntersectionObserver` avoiding custom DOM handlers.
* **Strict Union Typing** — Standardized strict union structures for `SortOption` and `SizeOption` preventing compilation leaks.
* **Axios API Client** — Unified HTTP clients with cleaner request parameters, JSON parser fallbacks, and superior error handling compared to the native `fetch` API.
