/* Icônes du nouveau design (reprises de la maquette validée). */

const base = { viewBox: "0 0 24 24", "aria-hidden": true } as const;
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const IconDown = () => (
  <svg {...base} {...stroke}><path d="m6 9 6 6 6-6" /></svg>
);

export const IconWhatsApp = () => (
  <svg {...base} fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

export const IconPhone = () => (
  <svg {...base} {...stroke}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const IconBurger = () => (
  <svg {...base} {...stroke}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);

export const IconClose = () => (
  <svg {...base} {...stroke}><path d="M6 6l12 12M18 6 6 18" /></svg>
);

export const IconArrow = () => (
  <svg {...base} {...stroke}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const IconExternal = () => (
  <svg {...base} {...stroke} style={{ width: 12, height: 12, marginLeft: 4, transform: "none" }}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
