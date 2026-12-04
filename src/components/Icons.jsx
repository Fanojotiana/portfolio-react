const Svg = ({ size = 24, children, ...rest }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" {...rest}>
    {children}
  </svg>
);

export const EmailIcon = (p) => (
  <Svg {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" d="M21 12a9 9 0 1 0-6.67 8.693" />
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M16 9v4.5a2.5 2.5 0 0 0 2.5 2.5v0a2.5 2.5 0 0 0 2.5-2.5V12" />
    </g>
  </Svg>
);

export const GithubIcon = (p) => (
  <Svg {...p}>
    <path
      fill="currentColor"
      d="M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.387c.6.113.82-.258.82-.577v-2.234c-3.338.724-4.033-1.415-4.033-1.415c-.546-1.387-1.333-1.756-1.333-1.756c-1.089-.744.084-.729.084-.729c1.205.084 1.839 1.237 1.839 1.237c1.07 1.834 2.807 1.304 3.492.997c.108-.775.418-1.304.762-1.604c-2.665-.304-5.467-1.332-5.467-5.93c0-1.31.468-2.381 1.236-3.221c-.124-.303-.536-1.523.116-3.176c0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404c2.289-1.552 3.294-1.23 3.294-1.23c.653 1.653.242 2.873.118 3.176c.77.84 1.234 1.911 1.234 3.221c0 4.61-2.807 5.624-5.479 5.921c.43.372.823 1.102.823 2.222v3.293c0 .319.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
  </Svg>
);

export const LinkedinIcon = (p) => (
  <Svg {...p}>
    <path
      fill="currentColor"
      d="M6.94 5a2 2 0 1 1-4-.002a2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z"
    />
  </Svg>
);

export const FacebookIcon = (p) => (
  <Svg {...p}>
    <path
      fill="currentColor"
      d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"
    />
  </Svg>
);

export const ArrowDownIcon = (p) => (
  <Svg {...p}>
    <path fill="currentColor" d="M12 19.75a.74.74 0 0 1-.53-.22l-6-6a.75.75 0 0 1 1.06-1.06L12 17.94l5.47-5.47a.75.75 0 0 1 1.06 1.06l-6 6a.74.74 0 0 1-.53.22" />
    <path fill="currentColor" d="M12 19.75a.76.76 0 0 1-.75-.75V5a.75.75 0 0 1 1.5 0v14a.76.76 0 0 1-.75.75" />
  </Svg>
);

export const InfoIcon = (p) => (
  <Svg {...p}>
    <path
      fill="currentColor"
      d="M11 17h2v-6h-2zm1-8q.425 0 .713-.288T13 8t-.288-.712T12 7t-.712.288T11 8t.288.713T12 9m0 13q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22m0-2q3.35 0 5.675-2.325T20 12t-2.325-5.675T12 4T6.325 6.325T4 12t2.325 5.675T12 20m0-8"
    />
  </Svg>
);

export const EyeIcon = (p) => (
  <Svg {...p}>
    <path
      fill="currentColor"
      d="M11.5 18c4 0 7.46-2.22 9.24-5.5C18.96 9.22 15.5 7 11.5 7s-7.46 2.22-9.24 5.5C4.04 15.78 7.5 18 11.5 18m0-12c4.56 0 8.5 2.65 10.36 6.5C20 16.35 16.06 19 11.5 19S3 16.35 1.14 12.5C3 8.65 6.94 6 11.5 6m0 2C14 8 16 10 16 12.5S14 17 11.5 17S7 15 7 12.5S9 8 11.5 8m0 1A3.5 3.5 0 0 0 8 12.5a3.5 3.5 0 0 0 3.5 3.5a3.5 3.5 0 0 0 3.5-3.5A3.5 3.5 0 0 0 11.5 9"
    />
  </Svg>
);

export const ThumbIcon = (p) => (
  <Svg {...p}>
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      d="M7 10.5v10M3.5 10.5H7v10H3.5zM7 10.5l3.6-6.7c.3-.6 1-.9 1.6-.7c.9.3 1.4 1.2 1.2 2.1L13 9.5h5.4c1.3 0 2.3 1.2 2.1 2.5l-1.1 6.3c-.2 1.3-1.3 2.2-2.6 2.2H7"
    />
  </Svg>
);

export const ChevronIcon = (p) => (
  <Svg {...p}>
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9l6 6l6-6" />
  </Svg>
);

export const CloseIcon = (p) => (
  <Svg {...p}>
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

export const PhoneIcon = (p) => (
  <Svg {...p}>
    <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </Svg>
);

export const MailIcon = (p) => (
  <Svg {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="m3 7l9 6l9-6" />
    </g>
  </Svg>
);

export const PinIcon = (p) => (
  <Svg {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21" />
      <circle cx="12" cy="9.5" r="2.5" />
    </g>
  </Svg>
);

export const LangIcon = (p) => (
  <Svg size={28} {...p}>
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 5h7M7.5 3v2m2 0c-.8 4-3 7-6 8.5M5.5 9c.8 1.8 2.5 3.3 4.5 4M12 20l4-9l4 9m-6.8-2h5.6" />
  </Svg>
);

export const DiplomaIcon = (p) => (
  <Svg size={28} {...p}>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M2 9l10-5l10 5l-10 5z" />
      <path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6" />
    </g>
  </Svg>
);

export const JobIcon = (p) => (
  <Svg size={28} {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect width="18" height="13" x="3" y="7" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </g>
  </Svg>
);

export const NavHomeIcon = (p) => (
  <Svg {...p}>
    <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
  </Svg>
);

export const NavTechIcon = (p) => (
  <Svg {...p}>
    <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="m8 8l-4 4l4 4m8-8l4 4l-4 4M14 4l-4 16" />
  </Svg>
);

export const NavParcoursIcon = (p) => (
  <Svg {...p}>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
      <path d="M2 9l10-5l10 5l-10 5z" />
      <path d="M6 11v5c3 2 9 2 12 0v-5" />
    </g>
  </Svg>
);

export const NavServicesIcon = (p) => (
  <Svg {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect width="7" height="7" x="3" y="3" rx="1.5" />
      <rect width="7" height="7" x="14" y="3" rx="1.5" />
      <rect width="7" height="7" x="3" y="14" rx="1.5" />
      <rect width="7" height="7" x="14" y="14" rx="1.5" />
    </g>
  </Svg>
);

export const SunIcon = (p) => (
  <Svg size={22} {...p}>
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </g>
  </Svg>
);

export const MoonIcon = (p) => (
  <Svg size={22} {...p}>
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11" />
  </Svg>
);

export const HeartIcon = (p) => (
  <Svg size={28} {...p}>
    <path fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" d="M12 20s-7.5-4.6-9.2-9.4C1.6 7.2 3.8 4 7.1 4c2 0 3.6 1.1 4.9 2.9C13.3 5.1 14.9 4 16.9 4c3.3 0 5.5 3.2 4.3 6.6C19.5 15.4 12 20 12 20" />
  </Svg>
);
