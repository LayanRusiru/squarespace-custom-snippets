# squarespace-custom-snippets
Custom CSS & JS solutions for Squarespace projects.

---

## Snippets

### `nav-hide-scroll.css`
Hides the header as you scroll down and reveals it on scroll up.

**Usage:** Design → Custom CSS

---

### Eclipso Studio-Style Header
Minimal transparent header that transitions to a frosted white background on scroll.
Logo left · Nav links right · Pill-shaped CTA button.

**Files:**
- `eclipso-header.css` — all visual styles
- `eclipso-header-scroll.js` — adds `header--scrolled` class via scroll listener

**Setup (Squarespace 7.1):**

1. **Enable overlay header**
   → Design → Header → Header Position → set to **Overlay**

2. **Add the CSS**
   → Design → Custom CSS → paste the contents of `eclipso-header.css`

3. **Add the JavaScript**
   → Settings → Advanced → Code Injection → **Footer**
   → paste the contents of `eclipso-header-scroll.js` wrapped in `<script>` tags:
   ```html
   <script>
   // paste eclipso-header-scroll.js content here
   </script>
   ```

**Notes:**
- The transparent state assumes your first section has a dark background or image.
  If your hero is light-colored, change the nav link colors from `rgba(255,255,255,0.9)` to `#1a1a1a` in the CSS.
- The CTA pill button targets the button set in Header → Actions in Squarespace.
- Scroll threshold is 60px — adjust `SCROLL_THRESHOLD` in the JS if needed.
