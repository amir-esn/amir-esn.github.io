// Runs before first paint so the saved theme does not flash. External file so the CSP needs no inline script.
try {
  var t = localStorage.getItem('theme');
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
} catch (e) { /* storage blocked: CSS falls back to light */ }
