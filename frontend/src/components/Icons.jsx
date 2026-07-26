const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ children, size = 18, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...rest}>
      {children}
    </svg>
  );
}

export const IconFeed = (p) => (
  <Svg {...p}><path d="M4 5h11M4 12h16M4 19h8" /></Svg>
);
export const IconTag = (p) => (
  <Svg {...p}><path d="M12.5 3H5a2 2 0 0 0-2 2v7.5a2 2 0 0 0 .59 1.41l8.5 8.5a2 2 0 0 0 2.82 0l6-6a2 2 0 0 0 0-2.82l-8.5-8.5A2 2 0 0 0 12.5 3Z" /><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor" stroke="none" /></Svg>
);
export const IconBell = (p) => (
  <Svg {...p}><path d="M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6Z" /><path d="M10 19a2 2 0 0 0 4 0" /></Svg>
);
export const IconUser = (p) => (
  <Svg {...p}><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20c1.4-3.6 4.3-5.5 7.5-5.5s6.1 1.9 7.5 5.5" /></Svg>
);
export const IconSearch = (p) => (
  <Svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-3.4-3.4" /></Svg>
);
export const IconPlus = (p) => (
  <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
);
export const IconHeart = (p) => (
  <Svg {...p}><path d="M12 20.5s-7.5-4.7-9.8-9.4C.6 7.4 2.4 4 6 4c2 0 3.6 1.2 4.5 2.7C11.4 5.2 13 4 15 4c3.6 0 5.4 3.4 3.8 7.1C19.5 15.8 12 20.5 12 20.5Z" /></Svg>
);
export const IconMessage = (p) => (
  <Svg {...p}><path d="M21 12a7.5 7.5 0 0 1-11.1 6.6L4 20l1.4-4.9A7.5 7.5 0 1 1 21 12Z" /></Svg>
);
export const IconTrash = (p) => (
  <Svg {...p}><path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-9 0 1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" /></Svg>
);
export const IconSend = (p) => (
  <Svg {...p}><path d="m4 12 16-8-6 8 6 8-16-8Z" /></Svg>
);
export const IconSparkles = (p) => (
  <Svg {...p}><path d="M12 3v4M12 17v4M4 12h4M16 12h4M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M17.7 6.3l-2.1 2.1M8.4 15.6l-2.1 2.1" /></Svg>
);
export const IconX = (p) => (
  <Svg {...p}><path d="M6 6l12 12M18 6 6 18" /></Svg>
);
export const IconLogOut = (p) => (
  <Svg {...p}><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9" /></Svg>
);
export const IconEye = (p) => (
  <Svg {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></Svg>
);
export const IconMask = (p) => (
  <Svg {...p}><path d="M4 9c0-3.5 3.5-6 8-6s8 2.5 8 6-3 10-8 10-8-6.5-8-10Z" /><path d="M9 10.5v.5M15 10.5v.5" /></Svg>
);
export const IconEdit = (p) => (
  <Svg {...p}><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></Svg>
);
export const IconChevronLeft = (p) => (
  <Svg {...p}><path d="m15 18-6-6 6-6" /></Svg>
);
export const IconTrendingUp = (p) => (
  <Svg {...p}><path d="M3 17l6-6 4 4 8-8M21 7v6h-6" /></Svg>
);
