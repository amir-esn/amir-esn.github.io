// Small line-icon set (24×24, stroke = currentColor). Generic shapes only, no third-party logos.
const PATHS = {
  code: 'M8 8 4 12l4 4M16 8l4 4-4 4M13.5 5l-3 14',
  layers: 'M12 3 3 7.5l9 4.5 9-4.5L12 3zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5',
  bolt: 'M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2z',
  window: 'M3.5 5.5h17v13h-17zM3.5 9.5h17M7 7.5h.01M9.5 7.5h.01',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3',
  scan: 'M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M7.5 12h9',
  grid: 'M4 4h16v16H4zM4 9.33h16M4 14.66h16M9.33 4v16M14.66 4v16',
  calendar: 'M4.5 6h15v14h-15zM4.5 10h15M8.5 3.5V7M15.5 3.5V7M8 14h3',
  chat: 'M4 5.5h16v10H9.5L5 19v-3.5H4z',
  mail: 'M3.5 6h17v12h-17zM4 6.5l8 6 8-6',
  send: 'M21 3 10.5 13.5M21 3l-6.5 18-4-7.5-7.5-4L21 3z',
  repo: 'M8 8 4 12l4 4M16 8l4 4-4 4',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  external: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  plus: 'M12 5v14M5 12h14',
  check: 'M5 12.5 9.5 17 19 7.5',
  lock: 'M7 10.5V8a5 5 0 0 1 10 0v2.5M5.5 10.5h13v9.5h-13z',
  play: 'M8 5.5v13l10-6.5-10-6.5z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  briefcase: 'M4 7.5h16v11H4zM9 7.5V5.5h6v2M4 12.5h16',
  up: 'M12 19V5M6 11l6-6 6 6',
};

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}
