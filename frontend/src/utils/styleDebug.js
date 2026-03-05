/*
  styleDebug.js
  Lightweight static style auditor — run once to collect common layout/style issues
  Usage: window.styleDebug.run()
*/

function pxToNum(px) {
  return parseFloat(px.replace('px','')) || 0;
}

export function auditStyles() {
  const report = [];

  try {
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    report.push({check: 'viewport', value: `${viewportW}x${viewportH}`});
    const docEl = document.documentElement;
    const rootStyles = getComputedStyle(docEl);
    const containerMax = rootStyles.getPropertyValue('--container-max')?.trim() || null;

    // 1) Container width
    const container = document.querySelector('.container');
    if (container) {
      const cs = getComputedStyle(container);
      report.push({check: 'container-max-width', value: cs.maxWidth, ok: cs.maxWidth !== 'none' && cs.maxWidth !== '100%'});
      if (cs.maxWidth === '100%' || cs.maxWidth === 'none') {
        report.push({issue: 'Container is full-width; consider using max-width to center content', element: '.container'});
      }
    } else {
      report.push({issue: 'No .container element found', element: null});
    }

    // 2) Body overflow
    const bodyOverflowX = document.body.scrollWidth > window.innerWidth;
    report.push({check: 'body-overflow-x', value: `${document.body.scrollWidth} > ${window.innerWidth}`, ok: !bodyOverflowX});
    if (bodyOverflowX) report.push({issue: 'Horizontal overflow detected. Check wide elements or disable overflow-x', element: 'body'});

    // 3) Header duplicates
    const headers = document.querySelectorAll('.sticky-header');
    if (headers.length > 1) report.push({issue: `Multiple sticky headers found (${headers.length}) — remove duplicates`, element: '.sticky-header'});

    // 4) Buttons padding
    const btns = Array.from(document.querySelectorAll('button,input[type=button],input[type=submit],a.button'));
    const zeroPaddingButtons = btns.filter(b => {
      const cs = getComputedStyle(b);
      return pxToNum(cs.paddingLeft) === 0 && pxToNum(cs.paddingRight) === 0;
    });
    if (zeroPaddingButtons.length) {
      report.push({issue: 'Buttons/inputs with zero horizontal padding', count: zeroPaddingButtons.length, sample: zeroPaddingButtons.slice(0,3).map(el=>el.outerHTML)});
    }

    // 4b) Inputs/selects with small horizontal padding
    const inputs = Array.from(document.querySelectorAll('input,select,textarea'));
    const tightInputs = inputs.filter(i => {
      const cs = getComputedStyle(i);
      return pxToNum(cs.paddingLeft) < 6 || pxToNum(cs.paddingRight) < 6;
    });
    if (tightInputs.length) report.push({issue: 'Form controls with small horizontal padding', count: tightInputs.length, sample: tightInputs.slice(0,3).map(el=>el.outerHTML)});

    // 5) Nav width and overflow
    const nav = document.querySelector('.main-nav');
    if (nav) {
      const cs = getComputedStyle(nav);
      const overflow = nav.scrollWidth > nav.clientWidth;
      report.push({check: 'nav-overflow', value: `${nav.scrollWidth}px vs ${nav.clientWidth}px`, ok: !overflow});
      if (overflow) report.push({issue: 'Nav content wider than available space; consider allowing wrap, reducing padding or hiding labels on small screens', element: '.main-nav'});

      const links = Array.from(nav.querySelectorAll('.nav-link'));
      const tightLinks = links.filter(a => pxToNum(getComputedStyle(a).paddingLeft) < 6);
      if (tightLinks.length) report.push({issue: 'Nav links with small horizontal padding', count: tightLinks.length});
    } else {
      report.push({issue: 'No .main-nav element found', element: null});
    }

    // 5b) Elements wider than viewport or container
    const wideEls = Array.from(document.querySelectorAll('body *')).filter(el => {
      try {
        const w = el.getBoundingClientRect().width;
        return w > viewportW - 2 && w > 0;
      } catch(e) { return false; }
    }).slice(0,20);
    if (wideEls.length) report.push({issue: 'Elements as wide or wider than viewport (possible overflow)', count: wideEls.length, sample: wideEls.slice(0,5).map(e=>({tag:e.tagName, cls:e.className, w: Math.round(e.getBoundingClientRect().width)}))});

    // 5c) Elements with fixed pixel width larger than their parent
    const fixedWidthEls = Array.from(document.querySelectorAll('*')).filter(el => {
      try {
        const cs = getComputedStyle(el);
        const w = el.getBoundingClientRect().width;
        if (!w) return false;
        const parent = el.parentElement;
        if (!parent) return false;
        const pw = parent.getBoundingClientRect().width;
        return w > pw + 1 && pw > 0;
      } catch(e){return false}
    }).slice(0,20);
    if (fixedWidthEls.length) report.push({issue: 'Elements wider than parent (fixed widths or no shrink)', count: fixedWidthEls.length, sample: fixedWidthEls.slice(0,5).map(e=>({tag:e.tagName, cls:e.className, w: Math.round(e.getBoundingClientRect().width)}))});

    // 5d) Absolutely/fixed positioned elements that may be off-canvas
    const positioned = Array.from(document.querySelectorAll('*')).filter(el => {
      try {
        const cs = getComputedStyle(el);
        return (cs.position === 'absolute' || cs.position === 'fixed') && el.getBoundingClientRect().right > viewportW + 2;
      } catch(e) { return false; }
    }).slice(0,20);
    if (positioned.length) report.push({issue: 'Absolutely/fixed positioned elements extend beyond viewport', count: positioned.length, sample: positioned.slice(0,5).map(e=>({tag:e.tagName, cls:e.className, rect: e.getBoundingClientRect()}))});

    // 6) Logo area
    const logo = document.querySelector('.logo');
    if (logo) {
      const cs = getComputedStyle(logo);
      if (pxToNum(cs.flexShrink) === 0) report.push({note: 'Logo has flex-shrink:0 which can cause overflow if it is too wide', element: '.logo'});
    }

    // 7) Elements with white-space:nowrap that can force overflow
    const nowrapEls = Array.from(document.querySelectorAll('*')).filter(el => {
      try { return getComputedStyle(el).whiteSpace === 'nowrap' && el.clientWidth > 0; } catch(e) { return false; }
    }).slice(0,50);
    if (nowrapEls.length > 0) {
      report.push({issue: 'Elements using white-space: nowrap (may prevent wrapping and cause overflow)', count: nowrapEls.length, sample: nowrapEls.slice(0,5).map(e=>({tag:e.tagName, cls:e.className, text: (e.textContent||'').trim().slice(0,40)}))});
    }

    // 8) html/body sizing vs viewport
    const htmlW = document.documentElement.clientWidth;
    const bodyW = document.body.clientWidth;
    if (htmlW !== viewportW || bodyW !== viewportW) {
      report.push({note: 'Root/body width differs from viewport; confirm use of 100vw vs 100% (100vw includes scrollbar)', htmlW, bodyW, viewportW});
    }

    // 8) CSS variables check
    if (containerMax && containerMax !== '') {
      const num = pxToNum(containerMax);
      if (num <= window.innerWidth * 0.5) {
        report.push({note: 'container-max is small relative to viewport; confirm desired value', value: containerMax});
      }
    }

  } catch (err) {
    report.push({error: String(err)});
  }

  // Print report
  console.group('%c🧭 Style Audit Report', 'color: #5e35b1; font-weight: bold;');
  report.forEach(item => {
    if (item.issue) console.warn(item.issue, item);
    else if (item.error) console.error(item.error);
    else console.log(item);
  });
  console.groupEnd();

  return report;
}

// Expose on window for manual runs
if (typeof window !== 'undefined') {
  window.styleDebug = window.styleDebug || {};
  window.styleDebug.run = auditStyles;
}

export default { auditStyles };
