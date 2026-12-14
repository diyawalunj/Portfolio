const SVG_PROPS = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
};

export const TECH_LOGO_MAP = {
  Python: {
    hoverColor: '#c084fc',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v2.3h2.9v.7H7.3S4 6 4 10.6c0 4.6 2.8 4.4 2.8 4.4h1.7v-2.1s-.1-2.8 2.7-2.8h4.5s2.5 0 2.5-2.4V4.5S18.6 2 11.9 2Zm-1.4 1.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
          fill="currentColor"
        />
        <path
          d="M12.1 22c3 0 2.8-1.3 2.8-1.3v-2.3H12v-.7h4.7S20 18 20 13.4c0-4.6-2.8-4.4-2.8-4.4h-1.7v2.1s.1 2.8-2.7 2.8H8.3s-2.5 0-2.5 2.4v3.2S5.4 22 12.1 22Zm1.4-1.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
          fill="currentColor"
          opacity="0.78"
        />
      </svg>
    ),
  },
  TypeScript: {
    hoverColor: '#8b5cf6',
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M6.8 11.2h4.8M9.2 11.2v6.6M17.3 12.2c-.5-.6-1.2-.9-2.1-.9-1.2 0-2 .6-2 1.6 0 1 .7 1.4 2 1.8 1.4.4 2.3.9 2.3 2.1 0 1.2-1 2-2.5 2-1.1 0-2-.4-2.6-1.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'Next.js': {
    hoverColor: '#ffffff',
    icon: (
      <svg {...SVG_PROPS}>
        <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M8.8 15.8V8.4l8.3 10.6M15.2 8.4v4.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'Power BI': {
    hoverColor: '#ff3d9a',
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="4" y="13" width="3.8" height="7.5" rx="1.2" fill="currentColor" opacity="0.65" />
        <rect x="10.1" y="8.5" width="3.8" height="12" rx="1.2" fill="currentColor" opacity="0.85" />
        <rect x="16.2" y="3.5" width="3.8" height="17" rx="1.2" fill="currentColor" />
      </svg>
    ),
  },
  Tableau: {
    hoverColor: '#c084fc',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M12 3v5M9.5 5.5h5M12 16v5M9.5 18.5h5M5.5 9.5v5M3 12h5M18.5 9.5v5M16 12h5M12 9.5v5M9.5 12h5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  SQL: {
    hoverColor: '#a855f7',
    icon: (
      <svg {...SVG_PROPS}>
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M4.5 6v12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  MongoDB: {
    hoverColor: '#f472b6',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M12 2.4c-1.8 2.6-5.2 6.2-5.2 10.6 0 3.7 2.4 6.4 4.7 7.6V22h1v-1.4c2.3-1.2 4.7-3.9 4.7-7.6 0-4.4-3.4-8-5.2-10.6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M12 8.5v11.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  Excel: {
    hoverColor: '#8b5cf6',
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="4" y="3.5" width="16" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M9 8.5l6 7M15 8.5l-6 7"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  'AI / ML': {
    hoverColor: '#ff3d9a',
    icon: (
      <svg {...SVG_PROPS}>
        <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        <circle cx="5" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="5" cy="17" r="1.8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="19" cy="17" r="1.8" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M6.6 8.1 9.9 10.5M17.4 8.1 14.1 10.5M6.6 15.9 9.9 13.5M17.4 15.9 14.1 13.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  Canva: {
    hoverColor: '#c084fc',
    icon: (
      <svg {...SVG_PROPS}>
        <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M15.4 9.3a4.2 4.2 0 1 0 0 5.4"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  Figma: {
    hoverColor: '#ff3d9a',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M9 2.5h3v6.2H9a3.1 3.1 0 1 1 0-6.2ZM12 2.5h3a3.1 3.1 0 1 1 0 6.2h-3V2.5ZM9 8.7h3v6.2H9a3.1 3.1 0 1 1 0-6.2ZM9 14.9h3v3.3a3.1 3.1 0 1 1-3-3.3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <circle cx="15.1" cy="11.8" r="3.1" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  Cybersecurity: {
    hoverColor: '#f472b6',
    icon: (
      <svg {...SVG_PROPS}>
        <path
          d="M12 2.8 4.5 6v5.7c0 4.9 3.2 8.6 7.5 9.8 4.3-1.2 7.5-4.9 7.5-9.8V6L12 2.8Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="11" r="1.6" fill="currentColor" />
        <path d="M12 12.6v2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  Illustrator: {
    hoverColor: '#a855f7',
    icon: (
      <svg {...SVG_PROPS}>
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M7.8 15.8 10.2 8.2l2.4 7.6M8.5 13.5h3.4M15.8 11v4.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="15.8" cy="8.6" r="0.9" fill="currentColor" />
      </svg>
    ),
  },
  n8n: {
    hoverColor: '#ff3d9a',
    icon: (
      <svg {...SVG_PROPS}>
        <circle cx="5" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="19" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M7 11l3-3M7 13l3 3M14 8l3 3M14 16l3-3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
};
