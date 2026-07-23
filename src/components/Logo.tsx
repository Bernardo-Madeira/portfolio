function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="210 50 240 240"
      className={className}
      role="img"
      aria-label="Logo BM - Bernardo Madeira"
    >
      <rect x="230" y="60" width="220" height="220" rx="28" fill="#14161a" />
      <path
        d="M 268 130 L 250 170 L 268 210"
        fill="none"
        stroke="#3b82f6"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 412 130 L 430 170 L 412 210"
        fill="none"
        stroke="#3b82f6"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="340"
        y="195"
        fontSize="88"
        textAnchor="middle"
        fontFamily="'SF Mono','Fira Code',monospace"
        fontWeight={600}
        fill="#f5f5f4"
      >
        BM
      </text>
    </svg>
  )
}

export default Logo
