import type { JSX } from '@solidjs/web';

export interface IconProps {
  class?: string;
  size?: number;
  strokeWidth?: number;
}

function base(
  size: number | undefined,
  strokeWidth: number | undefined,
  className: string | undefined,
): JSX.SvgSVGAttributes<SVGSVGElement> {
  return {
    width: size ?? 24,
    height: size ?? 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': strokeWidth ?? 1.8,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    class: className,
  };
}

export function IconTarget(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconRoute(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h3a3 3 0 0 0 3-3V8a3 3 0 0 1 3-3" />
    </svg>
  );
}

export function IconBrain(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M9.5 4.5A2.5 2.5 0 0 0 7 7a3 3 0 0 0-1.8 5.4A3 3 0 0 0 7 17.5 2.5 2.5 0 0 0 9.5 20H10a1 1 0 0 0 1-1V5.5a1 1 0 0 0-1-1Z" />
      <path d="M14.5 4.5A2.5 2.5 0 0 1 17 7a3 3 0 0 1 1.8 5.4A3 3 0 0 1 17 17.5a2.5 2.5 0 0 1-2.5 2.5H14a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1Z" />
      <path d="M9 9h1M14 9h1M9 14h1M14 14h1" />
    </svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export function IconCheckCircle(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  );
}

export function IconX(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function IconLock(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V8a4 4 0 0 1 8 0v2" />
      <path d="M12 14v2" />
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconSparkles(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3Z" />
      <path d="M18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z" />
      <path d="M5 14l.6 1.4L7 16l-1.4.6L5 18l-.6-1.4L3 16l1.4-.6L5 14Z" />
    </svg>
  );
}

export function IconTrophy(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5v1a4 4 0 0 0 4 4M16 6h3v1a4 4 0 0 1-4 4" />
      <path d="M12 13v4M9 21h6M10 17h4" />
    </svg>
  );
}

export function IconFlame(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M12 3c1.5 3.5-2 4.5-2 7a2 2 0 0 0 4 0c0-1 .5-1.8 1-2.5 1.5 1.5 2 3.5 2 5a5 5 0 0 1-10 0c0-4 2.5-6 5-9.5Z" />
    </svg>
  );
}

export function IconBook(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h5" />
    </svg>
  );
}

export function IconCreditCard(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </svg>
  );
}

export function IconBank(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M3 9 12 4l9 5M5 10v7M9.5 10v7M14.5 10v7M19 10v7M3 20h18" />
    </svg>
  );
}

export function IconStore(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M4 10v10h16V10" />
      <path d="M3 10l2-6h14l2 6a3 3 0 0 1-5 1 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-1Z" />
      <path d="M9 20v-5h6v5" />
    </svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M12 3 5 6v5c0 4.5 2.8 7.7 7 10 4.2-2.3 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconUser(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}

export function IconLogout(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
      <path d="M10 8l-4 4 4 4M6 12h10" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M8 5.5v13l10-6.5-10-6.5Z" />
    </svg>
  );
}

export function IconRotate(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M4 10a8 8 0 1 1 2.3 6.7" />
      <path d="M4 4v6h6" />
    </svg>
  );
}

export function IconLightbulb(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M9 18h6M10 21h4" />
      <path d="M8.5 14.5A6 6 0 1 1 15.5 14.5c-.9.8-1.5 1.9-1.5 3.5h-4c0-1.6-.6-2.7-1.5-3.5Z" />
    </svg>
  );
}

export function IconAlert(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M12 4 3 20h18L12 4Z" />
      <path d="M12 10v4M12 17h.01" />
    </svg>
  );
}

export function IconGraduation(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M3 9l9-5 9 5-9 5-9-5Z" />
      <path d="M7 11v5c2.8 1.8 7.2 1.8 10 0v-5M21 9v6" />
    </svg>
  );
}

export function IconChart(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  );
}

export function IconStar(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9L12 3Z" />
    </svg>
  );
}

export function IconInfo(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

export function IconTimerOff(props: IconProps) {
  return (
    <svg {...base(props.size, props.strokeWidth, props.class)}>
      <circle cx="12" cy="13" r="7" />
      <path d="M12 9v4l2.5 1.5M9 3h6M4 4l16 16" />
    </svg>
  );
}
