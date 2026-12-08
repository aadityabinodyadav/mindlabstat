export function DhakaDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 text-[#C58B2A] ${className}`}
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E5DDD0] to-[#C58B2A]/60" />
      <svg
        width="36"
        height="14"
        viewBox="0 0 36 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M18 1L23 7L18 13L13 7L18 1Z" stroke="#B91C1C" strokeWidth="1.2" fill="#FEF2F2" />
        <path d="M18 4.2L20.4 7L18 9.8L15.6 7L18 4.2Z" fill="#C58B2A" />
        <path d="M6 4L9 7L6 10L3 7L6 4Z" fill="#1E1B5E" fillOpacity="0.65" />
        <path d="M30 4L33 7L30 10L27 7L30 4Z" fill="#1E1B5E" fillOpacity="0.65" />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E5DDD0] to-[#C58B2A]/60" />
    </div>
  );
}

export function HimalayanSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 90"
      preserveAspectRatio="none"
      className={`pointer-events-none w-full select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 90 L0 68 L95 44 L175 62 L275 26 L360 54 L465 18 L555 50 L645 12 L755 48 L845 24 L945 55 L1055 20 L1145 52 L1200 38 L1200 90 Z"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M0 90 L0 76 L130 56 L220 72 L340 42 L435 66 L545 34 L660 64 L785 30 L895 62 L1015 40 L1120 66 L1200 54 L1200 90 Z"
        fill="currentColor"
        fillOpacity="0.09"
      />
    </svg>
  );
}
