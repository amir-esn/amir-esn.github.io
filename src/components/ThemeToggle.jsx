import { toggleTheme } from '../lib/theme.js';

export default function ThemeToggle({ label }) {
  return (
    <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9A7 7 0 0 1 12 3z" fill="currentColor" /></svg>
    </button>
  );
}
