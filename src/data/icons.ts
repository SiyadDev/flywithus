// Icon artwork (24×24, stroked unless a path says otherwise). Rendered once as an SVG sprite
// (IconSprite.astro) and referenced by every <Icon> with <use>, so each icon's markup ships once.
export const paths: Record<string, string> = {
  plane:
    // the original plane silhouette, flipped right way up and tilted so it climbs
    '<path transform="rotate(-42 12 12) matrix(1 0 0 -1 0 24)" d="M2.5 13.5 21 6.2c.9-.3 1.6.6 1 1.4l-1.6 2.1-6.8 3.6 1.1 6.4-1.8.8-3.1-5.4-4.2 2.2-.9 2.4-1.4.5-.4-3.6L.5 15l1.3-1z" fill="currentColor" stroke="none"/>',
  visa:
    '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><circle cx="15.5" cy="16" r="2.5"/><path d="m14.4 16 .8.8 1.6-1.6"/>',
  stamp:
    '<path d="M9 3.5h6l-.8 7h-4.4z"/><path d="M5 14.5c0-2 1.6-4 3.6-4h6.8c2 0 3.6 2 3.6 4v1.5H5z"/><path d="M4 20h16"/>',
  passport:
    '<rect x="5" y="2.5" width="14" height="19" rx="2"/><circle cx="12" cy="10" r="3.5"/><path d="M8.5 10h7M12 6.5c-1.4 1.8-1.4 5.2 0 7M12 6.5c1.4 1.8 1.4 5.2 0 7M9 17.5h6"/>',
  badge:
    '<path d="M12 2.5 19.5 5v6.2c0 4.6-3.2 8.6-7.5 10.3-4.3-1.7-7.5-5.7-7.5-10.3V5z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>',
  medical:
    '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M9 6V4.5c0-.8.7-1.5 1.5-1.5h3c.8 0 1.5.7 1.5 1.5V6M12 10v6M9 13h6"/>',
  train:
    '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8.5 14h.01M15.5 14h.01M8 17l-2.5 4M16 17l2.5 4M9 7h6"/>',
  bus:
    '<rect x="4" y="3" width="16" height="15" rx="2.5"/><path d="M4 11h16M4 7h16M7.5 14.5h.01M16.5 14.5h.01M7 18v2.5M17 18v2.5"/>',
  shield:
    '<path d="M12 2.5 19.5 5v6.2c0 4.6-3.2 8.6-7.5 10.3-4.3-1.7-7.5-5.7-7.5-10.3V5z"/><path d="M12 8v6M9 11h6"/>',
  palm:
    '<path d="M12.5 21c.3-4.5-.2-8.5-1.5-11"/><path d="M11 10C9 6.5 5.5 6 3 7.5c2.6.2 4.6 1.2 5.6 3"/><path d="M11 10c1.3-3.8 5-5 7.8-4-2.6.7-4.4 2-5.2 4"/><path d="M11 10c-3.2-.5-5.6 1.2-6.5 3.7 1.7-1.4 3.6-1.9 5.4-1.7"/><path d="M11 10c3.2-.2 5.6 1.8 6 4.4-1.4-1.5-3.3-2.3-5.3-2.3"/><path d="M4 21h16"/>',
  whatsapp:
    '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>',
  phone:
    '<path d="M5 3.5h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.8 6.8l1.4-2.2 4.3 1.7V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  pin: '<path d="M12 21.5s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9.5" r="2.5"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  star: '<path fill="currentColor" stroke="none" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
};
