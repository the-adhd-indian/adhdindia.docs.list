# Debug System Documentation

## Overview
The ADHD Indian website includes a comprehensive debug system that can be toggled on/off for development and disabled for production.

## Quick Start

### Enable Debug Mode

**Method 1: Browser Console**
```javascript
window.debugMode.enable()
// Then reload the page
```

**Method 2: URL Parameter**
```
https://yourdomain.com?debug=true
```

**Method 3: LocalStorage**
```javascript
localStorage.setItem('DEBUG_MODE', 'true')
// Then reload the page
```

### Disable Debug Mode

```javascript
window.debugMode.disable()
// Then reload the page
```

### Toggle Debug Mode

```javascript
window.debugMode.toggle()
```

## Features

### 📱 Viewport & Device Detection
Automatically logs:
- Window dimensions
- Device type classification (Phone xs/sm, Tablet md/lg, Desktop xl/2xl)
- Pixel ratio
- Orientation (Portrait/Landscape)
- User agent

### 📊 Header Layout Analysis
Comprehensive header layout debugging:
- Container width
- Logo width (px and %)
- Navigation width (px and %)
- Controls width (px and %)
- Login button width
- Total space used
- Remaining space
- Space utilization percentage
- **Overflow detection** with warnings

### 🎯 Smart Spacing Adjustment
The header automatically adjusts navigation spacing based on available space:
- **Normal spacing** (< 85% utilization): `gap: var(--space-3)`
- **Compact spacing** (85-95% utilization): `gap: var(--space-2)`
- **Tight spacing** (> 95% or overflow): `gap: var(--space-1)` + smaller font

### ⚠️ Automatic Warnings
- **Near Capacity Warning**: When space utilization > 90%
- **Overflow Error**: When content exceeds container width
- **Recommendations**: Suggests fixes like reducing spacing or font size

## Debug Log Examples

### Normal Layout
```
🔍 [DEBUG] Header Layout Analysis
  📱 Viewport & Device Info
    Window Size: 1920x1080
    Device Type: Desktop (2xl)
    Pixel Ratio: 1
    Orientation: Landscape
  ---
  Container Width: 1600px
  Logo Width: 180px (11.2%)
  Nav Width: 680px (42.5%)
  Controls Width: 220px (13.8%)
  Login Button: 80px
  ---
  Total Used: 1080px
  Remaining Space: 520px
  Space Utilization: 67.5%
  ✅ Layout OK - 520px available
```

### Overflow Detected
```
🔍 [DEBUG] Header Layout Analysis
  Container Width: 768px
  Logo Width: 180px (23.4%)
  Nav Width: 520px (67.7%)
  Controls Width: 180px (23.4%)
  ---
  Total Used: 880px
  Remaining Space: -112px
  Space Utilization: 114.6%
  ⚠️ OVERFLOW DETECTED!
  Overflow Amount: 112px
  Recommendation: Reduce nav spacing or font size
```

### Near Capacity
```
🔍 [DEBUG] Header Layout Analysis
  Container Width: 1024px
  Total Used: 940px
  Space Utilization: 91.8%
  ⚠️ WARNING: Near capacity (91.8%)
  Consider reducing spacing on smaller screens
```

## Production Deployment

### Option 1: Disable in Code (Recommended)
In `src/utils/debug.js`, set:
```javascript
const DEBUG_ENABLED = false;
```

This completely disables all debug functionality regardless of localStorage or URL params.

### Option 2: Environment Variable
Update `debug.js` to use environment variable:
```javascript
const DEBUG_ENABLED = import.meta.env.MODE === 'development';
```

Then build for production:
```bash
npm run build
```

### Option 3: Keep Enabled but Hidden
Leave `DEBUG_ENABLED = true` in production. Users can manually enable debugging via console commands, but it won't run by default.

## API Reference

### `debugLog`
Logs only when debug mode is enabled.

```javascript
import { debugLog } from '../utils/debug';

debugLog.log('Message');
debugLog.warn('Warning');
debugLog.error('Error');
debugLog.group('Group Name');
debugLog.groupEnd();
debugLog.table([{a: 1}, {a: 2}]);
```

### `logElementDimensions`
Log detailed dimensions of any element.

```javascript
import { logElementDimensions } from '../utils/debug';

logElementDimensions(elementRef.current, 'My Element');
// Logs: width, height, top, left, offsetWidth, scrollWidth, clientWidth
```

### `logViewportInfo`
Log viewport and device information.

```javascript
import { logViewportInfo } from '../utils/debug';

logViewportInfo();
```

### `logHeaderLayout`
Analyze header layout with refs.

```javascript
import { logHeaderLayout } from '../utils/debug';

const analysis = logHeaderLayout({
  headerRef,
  logoRef,
  navRef,
  controlsRef,
  loginBtnRef
});

// Returns analysis object with dimensions and overflow detection
```

## Responsive Breakpoints Analysis

The debug system classifies device types:
- **Phone (xs)**: ≤ 480px
- **Phone (sm)**: ≤ 640px
- **Tablet (md)**: ≤ 768px
- **Tablet/Laptop (lg)**: ≤ 1024px
- **Laptop (xl)**: ≤ 1280px
- **Desktop (2xl)**: > 1280px

## Best Practices

1. **Enable during development** to see real-time layout analysis
2. **Check overflow warnings** when adding new nav items
3. **Test on actual devices** - iPad, iPhone, Android tablets
4. **Monitor space utilization** - keep under 85% for flex room
5. **Disable for production builds** to reduce console noise

## Troubleshooting

### Debug logs not showing
- Check if debug mode is enabled: `window.debugMode.isEnabled()`
- Verify `DEBUG_ENABLED = true` in debug.js
- Check browser console is open
- Try adding `?debug=true` to URL

### Layout still overflows
- Check the recommendations in console logs
- Reduce nav item count for smaller screens
- Use hamburger menu on mobile (< 768px)
- Consider hiding less important nav items on tablets

### Performance concerns
- Debug logging is very lightweight
- Only enabled when explicitly turned on
- Uses requestAnimationFrame and debouncing
- Negligible impact on production when disabled

## Examples in Code

### Using in Components
```javascript
import { debugLog, logHeaderLayout } from '../utils/debug';

function MyComponent() {
  const myRef = useRef(null);

  useEffect(() => {
    debugLog.log('Component mounted');
    logHeaderLayout({ headerRef: myRef });
  }, []);

  return <div ref={myRef}>Content</div>;
}
```

### Custom Debug Messages
```javascript
import { debugLog } from '../utils/debug';

function handleSearch(query) {
  debugLog.group('Search Operation');
  debugLog.log('Query:', query);
  debugLog.log('Results:', results.length);
  debugLog.table(results);
  debugLog.groupEnd();
}
```

## Console Commands Reference

All debug commands available in browser console:

```javascript
// Check if enabled
window.debugMode.isEnabled()

// Enable debug mode
window.debugMode.enable()

// Disable debug mode
window.debugMode.disable()

// Toggle debug mode
window.debugMode.toggle()
```

---

**Built with 💜 for debugging by people with ADHD, for people with ADHD**
