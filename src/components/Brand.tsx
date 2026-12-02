export interface BrandMarkProps {
  size?: number;
  class?: string;
}

export function BrandMark(props: BrandMarkProps) {
  const size = () => props.size ?? 40;
  return (
    <svg
      width={size()}
      height={size()}
      viewBox="0 0 48 48"
      class={props.class}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="13" fill="#002B7A" />
      <path
        d="M13 35 24 12l11 23h-5.4l-2-4.7H20.2l-2 4.7H13Z"
        fill="#FFFFFF"
      />
      <path d="M21.7 25.8h4.5L24 20.4l-2.3 5.4Z" fill="#002B7A" />
      <path
        d="m35.5 9.5.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4Z"
        fill="#C59B27"
      />
      <path
        d="M8.5 40h31"
        stroke="#C59B27"
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  );
}

export interface BrandProps {
  tone?: 'dark' | 'light';
  compact?: boolean;
  class?: string;
}

export function Brand(props: BrandProps) {
  return (
    <span class={['inline-flex items-center gap-2.5', props.class]}>
      <BrandMark size={props.compact ? 34 : 40} />
      <span class="flex flex-col leading-none">
        <span
          class={[
            'font-display font-extrabold tracking-tight',
            props.compact ? 'text-lg' : 'text-xl',
            props.tone === 'light' ? 'text-white' : 'text-navy',
          ]}
        >
          Acierto
          <span class="text-gold"> UNAM</span>
        </span>
        <span
          class={[
            'mt-1 text-[9px] font-semibold uppercase tracking-[0.18em]',
            props.tone === 'light' ? 'text-white/55' : 'text-slate-500',
          ]}
        >
          Concurso de Selección
        </span>
      </span>
    </span>
  );
}
