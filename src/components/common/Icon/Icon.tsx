import type { SVGProps } from 'react';

export type IconName =
  | 'clock'
  | 'sparkle'
  | 'leaf'
  | 'heart'
  | 'compass'
  | 'shield'
  | 'home'
  | 'ruler'
  | 'graduation'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'whatsapp'
  | 'instagram'
  | 'mail'
  | 'map-pin'
  | 'plus'
  | 'star'
  | 'quote'
  | 'menu'
  | 'close'
  | 'check';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

const paths: Record<IconName, JSX.Element> = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  sparkle: (
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
  ),
  leaf: (
    <>
      <path d="M5 19c0-7 5.5-12 14-12 0 8.5-5 13-12 13a5 5 0 0 1-2-1z" />
      <path d="M5 19c2.5-4 6-6.5 10-8" />
    </>
  ),
  heart: <path d="M12 20.5l-7.2-7a4.5 4.5 0 0 1 6.4-6.3l.8.8.8-.8a4.5 4.5 0 0 1 6.4 6.3l-7.2 7z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  home: (
    <>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 10v9h12v-9" />
    </>
  ),
  ruler: (
    <>
      <path d="M4 14l10-10 6 6L10 20l-6-6z" />
      <path d="M8 10l2 2M11 7l2 2M14 10l2 2" />
    </>
  ),
  graduation: (
    <>
      <path d="M3 9l9-4 9 4-9 4-9-4z" />
      <path d="M7 11v4c0 1.5 2.2 2.5 5 2.5s5-1 5-2.5v-4" />
    </>
  ),
  'arrow-right': <path d="M5 12h14M13 6l6 6-6 6" />,
  'arrow-up-right': <path d="M7 17L17 7M8 7h9v9" />,
  whatsapp: (
    <path
      d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3zm0 16.3a7.3 7.3 0 0 1-3.7-1l-.3-.2-2.7.7.7-2.6-.2-.3A7.3 7.3 0 1 1 12 19.3zm4.1-5.5c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6 6 0 0 1-1.8-1.1 6.7 6.7 0 0 1-1.2-1.5c-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.4-.2z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M12 21c4-4.5 7-7.8 7-11a7 7 0 0 0-14 0c0 3.2 3 6.5 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  star: <path d="M12 4l2.3 5 5.5.5-4.2 3.7 1.3 5.4L12 16.8 7.1 18.6l1.3-5.4L4.2 9.5 9.7 9 12 4z" fill="currentColor" stroke="none" />,
  quote: (
    <path
      d="M9 7c-2.5 1-4 3.2-4 6.2 0 2.3 1.4 3.8 3.2 3.8 1.6 0 2.8-1.2 2.8-2.8 0-1.5-1-2.6-2.5-2.7.2-1.2 1-2.2 2.2-2.8L9 7zm8 0c-2.5 1-4 3.2-4 6.2 0 2.3 1.4 3.8 3.2 3.8 1.6 0 2.8-1.2 2.8-2.8 0-1.5-1-2.6-2.5-2.7.2-1.2 1-2.2 2.2-2.8L17 7z"
      fill="currentColor"
      stroke="none"
    />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
};

export function Icon({ name, size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
