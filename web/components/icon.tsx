import type { SVGProps } from "react";

export type IconName = "skills" | "updates" | "connect" | "github" | "arrow-right" | "arrow-left" | "external" | "copy" | "check" | "terminal" | "globe" | "open" | "close" | "document" | "layers" | "book" | "activity" | "code" | "cursor";

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    skills: <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
    updates: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h5v5H7zM15 8h3m-3 4h3M7 16h11"/></>,
    connect: <><path d="m8 12 4-4m-6 8-1 1a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0" transform="translate(3 0)"/><path d="m15 8 1-1a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0M8 16l8-8"/></>,
    github: <><path d="M9 20c-4.5 1.4-4.5-2.2-6-2.7m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.2-3.9s-1.2-.4-4.1 1.5a14.4 14.4 0 0 0-7.4 0C4.7.2 3.5.6 3.5.6a5.2 5.2 0 0 0-.2 3.9A5.6 5.6 0 0 0 1.8 8.4c0 5.6 3.5 6.8 6.8 7.2A3.5 3.5 0 0 0 7.5 18v4" transform="translate(2 2) scale(.86)"/></>,
    "arrow-right": <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
    "arrow-left": <><path d="M20 12H5m6-6-6 6 6 6"/></>,
    external: <><path d="M13 5h6v6m0-6-9 9"/><path d="M19 14v5H5V5h5"/></>,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/></>,
    check: <path d="m4 12 5 5L20 6"/>,
    terminal: <><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 0h5"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18Z"/></>,
    open: <><path d="M9 5 3 12l6 7m6-14 6 7-6 7"/></>,
    close: <><path d="m3 5 6 7-6 7m18-14-6 7 6 7"/></>,
    document: <><path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h7"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/></>,
    book: <><path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/></>,
    activity: <path d="M2 12h5l3-8 4 16 3-8h5"/>,
    code: <><path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 5l-4 14"/></>,
    cursor: <><path d="m4 3 8 18 2.4-6.8L21 12 4 3Z"/><path d="m14.4 14.2 3.3 3.3"/></>,
  };
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>;
}
