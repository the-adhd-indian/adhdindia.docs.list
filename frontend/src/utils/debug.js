/**
 * Debug Utility Module
 * Toggleable logging for development/production
 * 
 * To enable debug mode:
 * - Set localStorage: localStorage.setItem('DEBUG_MODE', 'true')
 * - Or add ?debug=true to URL
 * 
 * To disable for production:
 * - Set DEBUG_ENABLED to false below
 * - Or remove 'DEBUG_MODE' from localStorage
 */

// Master switch - set to false for production build
// Disabled by default to avoid heavy logging during normal dev usage
const DEBUG_ENABLED = false;

// Check if debug is enabled
export const isDebugEnabled = () => {
  // If master switch enabled, allow debug without extra flags (development convenience)
  if (typeof DEBUG_ENABLED !== 'undefined' && DEBUG_ENABLED) return true;

  // Otherwise check localStorage or URL
  if (typeof window !== 'undefined') {
    const localStorageDebug = localStorage.getItem('DEBUG_MODE') === 'true';
    const urlDebug = new URLSearchParams(window.location.search).get('debug') === 'true';
    return localStorageDebug || urlDebug;
  }

  return false;
};

/**
 * Debug logger - only logs when debug mode is enabled
 */
export const debugLog = {
  log: (...args) => {
    if (isDebugEnabled()) {
      console.log('🐛 [DEBUG]', ...args);
    }
  },
  
  warn: (...args) => {
    if (isDebugEnabled()) {
      console.warn('⚠️ [DEBUG]', ...args);
    }
  },
  
  error: (...args) => {
    if (isDebugEnabled()) {
      console.error('❌ [DEBUG]', ...args);
    }
  },
  
  group: (label) => {
    if (isDebugEnabled()) {
      console.group(`🔍 [DEBUG] ${label}`);
    }
  },
  
  groupEnd: () => {
    if (isDebugEnabled()) {
      console.groupEnd();
    }
  },
  
  table: (data) => {
    if (isDebugEnabled()) {
      console.table(data);
    }
  }
};

/**
 * Log element dimensions
 */
export const logElementDimensions = (element, label = 'Element') => {
  if (!isDebugEnabled() || !element) return;
  
  const rect = element.getBoundingClientRect();
  debugLog.group(`📏 ${label} Dimensions`);
  debugLog.log('Width:', rect.width.toFixed(2) + 'px');
  debugLog.log('Height:', rect.height.toFixed(2) + 'px');
  debugLog.log('Top:', rect.top.toFixed(2) + 'px');
  debugLog.log('Left:', rect.left.toFixed(2) + 'px');
  debugLog.log('Offset Width:', element.offsetWidth + 'px');
  debugLog.log('Scroll Width:', element.scrollWidth + 'px');
  debugLog.log('Client Width:', element.clientWidth + 'px');
  debugLog.groupEnd();
};

/**
 * Log viewport and device information
 */
export const logViewportInfo = () => {
  if (!isDebugEnabled()) return;
  
  const width = window.innerWidth;
  const height = window.innerHeight;
  const devicePixelRatio = window.devicePixelRatio || 1;
  
  let deviceType = 'Desktop';
  if (width <= 480) deviceType = 'Phone (xs)';
  else if (width <= 640) deviceType = 'Phone (sm)';
  else if (width <= 768) deviceType = 'Tablet (md)';
  else if (width <= 1024) deviceType = 'Tablet/Laptop (lg)';
  else if (width <= 1280) deviceType = 'Laptop (xl)';
  else deviceType = 'Desktop (2xl)';
  
  debugLog.group('📱 Viewport & Device Info');
  debugLog.log('Window Size:', `${width}x${height}`);
  debugLog.log('Device Type:', deviceType);
  debugLog.log('Pixel Ratio:', devicePixelRatio);
  debugLog.log('Orientation:', width > height ? 'Landscape' : 'Portrait');
  debugLog.log('User Agent:', navigator.userAgent.substring(0, 100) + '...');
  debugLog.groupEnd();
};

/**
 * Log header layout analysis
 */
export const logHeaderLayout = (refs) => {
  if (!isDebugEnabled()) return;
  
  const { headerRef, logoRef, navRef, controlsRef, loginBtnRef } = refs;
  
  if (!headerRef?.current) return;
  
  const container = headerRef.current.querySelector('.container');
  const containerWidth = container?.offsetWidth || 0;
  
  const logoWidth = logoRef?.current?.offsetWidth || 0;
  const navWidth = navRef?.current?.offsetWidth || 0;
  const controlsWidth = controlsRef?.current?.offsetWidth || 0;
  const loginWidth = loginBtnRef?.current?.offsetWidth || 0;
  
  const totalUsed = logoWidth + navWidth + controlsWidth;
  const remaining = containerWidth - totalUsed;
  const utilizationPercent = ((totalUsed / containerWidth) * 100).toFixed(1);
  
  // Calculate if we're overflowing
  const isOverflowing = totalUsed > containerWidth;
  const overflowAmount = isOverflowing ? totalUsed - containerWidth : 0;
  
  debugLog.group('📊 Header Layout Analysis');
  logViewportInfo();
  debugLog.log('---');
  debugLog.log('Container Width:', containerWidth + 'px');
  debugLog.log('Logo Width:', logoWidth + 'px (' + ((logoWidth/containerWidth)*100).toFixed(1) + '%)');
  debugLog.log('Nav Width:', navWidth + 'px (' + ((navWidth/containerWidth)*100).toFixed(1) + '%)');
  debugLog.log('Controls Width:', controlsWidth + 'px (' + ((controlsWidth/containerWidth)*100).toFixed(1) + '%)');
  debugLog.log('Login Button:', loginWidth + 'px');
  debugLog.log('---');
  debugLog.log('Total Used:', totalUsed + 'px');
  debugLog.log('Remaining Space:', remaining + 'px');
  debugLog.log('Space Utilization:', utilizationPercent + '%');
  
  if (isOverflowing) {
    debugLog.error('⚠️ OVERFLOW DETECTED!');
    debugLog.error('Overflow Amount:', overflowAmount + 'px');
    debugLog.error('Recommendation: Reduce nav spacing or font size');
  } else if (utilizationPercent > 90) {
    debugLog.warn('⚠️ WARNING: Near capacity (' + utilizationPercent + '%)');
    debugLog.warn('Consider reducing spacing on smaller screens');
  } else {
    debugLog.log('✅ Layout OK - ' + remaining + 'px available');
  }
  
  debugLog.groupEnd();
  
  // Return analysis data
  return {
    containerWidth,
    logoWidth,
    navWidth,
    controlsWidth,
    loginWidth,
    totalUsed,
    remaining,
    utilizationPercent: parseFloat(utilizationPercent),
    isOverflowing,
    overflowAmount
  };
};

// Helper: log widths for arbitrary selectors (useful from console)
export const logSelectors = (selectors = []) => {
  if (!isDebugEnabled()) return;
  if (!Array.isArray(selectors) || selectors.length === 0) {
    console.log('📐 logSelectors: please provide an array of CSS selectors. Example: [".sticky-header", "main", "footer"]');
    return;
  }

  const results = selectors.map(sel => {
    const el = document.querySelector(sel);
    if (!el) return { selector: sel, found: false };
    const r = el.getBoundingClientRect();
    return {
      selector: sel,
      found: true,
      width: r.width.toFixed(2) + 'px',
      height: r.height.toFixed(2) + 'px',
      offsetWidth: el.offsetWidth + 'px',
      scrollWidth: el.scrollWidth + 'px'
    };
  });

  console.group('📐 Selector Widths');
  console.table(results);
  console.groupEnd();
  return results;
};

// Auto-logging: attach resize + ResizeObserver to re-run header analysis
let __debugAuto = {
  running: false,
  intervalId: null,
  intervalMs: 30000,
  refs: null
};

export const startAutoLogging = (refs = null, intervalMs = 30000) => {
  if (!isDebugEnabled()) return;
  if (__debugAuto.running) {
    console.log('🔁 Debug auto-logging already running');
    return;
  }

  __debugAuto.refs = refs;
  __debugAuto.intervalMs = typeof intervalMs === 'number' && intervalMs > 0 ? intervalMs : 30000;

  const run = () => {
    try {
      if (__debugAuto.refs) logHeaderLayout(__debugAuto.refs);
      else logHeaderLayout({
        headerRef: { current: document.querySelector('.sticky-header') },
        logoRef: { current: document.querySelector('.logo') },
        navRef: { current: document.querySelector('.main-nav') },
        controlsRef: { current: document.querySelector('.controls') },
        loginBtnRef: { current: document.querySelector('#login-btn') }
      });
    } catch (e) {
      console.error('startAutoLogging run error', e);
    }
  };

  __debugAuto.intervalId = setInterval(run, __debugAuto.intervalMs);
  __debugAuto.running = true;
  console.log(`▶️ Debug auto-logging started. Logging every ${__debugAuto.intervalMs / 1000}s.`);
  // initial run
  setTimeout(run, 50);
};

export const stopAutoLogging = () => {
  if (!__debugAuto.running) return;
  clearInterval(__debugAuto.intervalId);
  __debugAuto = { running: false, intervalId: null, intervalMs: 30000, refs: null };
  console.log('⏸️ Debug auto-logging stopped.');
};

/**
 * Enable debug mode
 */
export const enableDebugMode = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('DEBUG_MODE', 'true');
    console.log('✅ Debug mode enabled. Reload page to see debug logs.');
  }
};

/**
 * Disable debug mode
 */
export const disableDebugMode = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('DEBUG_MODE');
    console.log('✅ Debug mode disabled. Reload page.');
  }
};

/**
 * Toggle debug mode
 */
export const toggleDebugMode = () => {
  if (isDebugEnabled()) {
    disableDebugMode();
  } else {
    enableDebugMode();
  }
};

// Expose debug controls to window for easy access in console
if (typeof window !== 'undefined') {
  window.debugMode = {
    enable: enableDebugMode,
    disable: disableDebugMode,
    toggle: toggleDebugMode,
    isEnabled: isDebugEnabled,
    start: startAutoLogging,
    stop: stopAutoLogging,
    logSelectors: logSelectors
  };
  
  // Log instructions on first load
  if (DEBUG_ENABLED && !sessionStorage.getItem('debug_instructions_shown')) {
    console.log('%c🐛 Debug Mode Available', 'font-size: 16px; font-weight: bold; color: #5e35b1;');
    console.log('%cTo enable debug logs, run in console:', 'color: #666;');
    console.log('%cwindow.debugMode.enable()', 'color: #22c55e; font-family: monospace;');
    console.log('%cThen start auto-logging (resize-aware):', 'color: #666;');
    console.log('%cwindow.debugMode.start()', 'color: #22c55e; font-family: monospace;');
    console.log('%cOr add ?debug=true to URL', 'color: #666;');
    console.log('%cTo disable: window.debugMode.disable()', 'color: #666; font-family: monospace;');
    console.log('%cTo stop auto-logging: window.debugMode.stop()', 'color: #666; font-family: monospace;');
    console.log('%cTo log arbitrary selectors: window.debugMode.logSelectors([".sticky-header","main","footer"])', 'color: #666; font-family: monospace;');
    sessionStorage.setItem('debug_instructions_shown', 'true');
  }
}

export default {
  isDebugEnabled,
  debugLog,
  logElementDimensions,
  logViewportInfo,
  logHeaderLayout,
  enableDebugMode,
  disableDebugMode,
  toggleDebugMode,
  startAutoLogging,
  stopAutoLogging,
  logSelectors
};
