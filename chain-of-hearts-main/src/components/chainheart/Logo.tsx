export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ch-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path
          d="M20 35s-12-7.5-12-16a7 7 0 0 1 12-4.9A7 7 0 0 1 32 19c0 8.5-12 16-12 16Z"
          fill="url(#ch-grad)"
        />
        <g stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.5 19.5l-1.8 1.8a2.5 2.5 0 1 0 3.5 3.5l1.8-1.8" />
          <path d="M23.5 22.5l1.8-1.8a2.5 2.5 0 1 0-3.5-3.5l-1.8 1.8" />
          <path d="M17.8 22.2l4.4-4.4" />
        </g>
      </svg>
      <span className="text-xl font-bold tracking-tight">
        <span className="text-navy">Chain</span>
        <span className="text-gradient">Heart</span>
      </span>
    </div>
  );
}
