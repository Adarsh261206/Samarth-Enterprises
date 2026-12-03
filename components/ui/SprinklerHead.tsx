type SprinklerHeadProps = {
  className?: string;
};

export function SprinklerHead({ className }: SprinklerHeadProps) {
  return (
    <svg
      viewBox="0 0 220 280"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="sprinkler-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f8f8f" />
          <stop offset="0.16" stopColor="#f4f4f4" />
          <stop offset="0.42" stopColor="#c9c9c9" />
          <stop offset="0.68" stopColor="#ffffff" />
          <stop offset="0.86" stopColor="#9b9b9b" />
          <stop offset="1" stopColor="#dcdcdc" />
        </linearGradient>
        <linearGradient id="sprinkler-metal-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6e6e6e" />
          <stop offset="0.2" stopColor="#d4d4d4" />
          <stop offset="0.5" stopColor="#8d8d8d" />
          <stop offset="0.8" stopColor="#f0f0f0" />
          <stop offset="1" stopColor="#777777" />
        </linearGradient>
        <linearGradient id="sprinkler-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f1016" />
          <stop offset="0.28" stopColor="#d62828" />
          <stop offset="0.5" stopColor="#ff7b68" />
          <stop offset="0.68" stopColor="#d62828" />
          <stop offset="1" stopColor="#7f0e14" />
        </linearGradient>
        <radialGradient id="sprinkler-hub" cx="0.38" cy="0.32" r="0.7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.42" stopColor="#cfcfcf" />
          <stop offset="1" stopColor="#7d7d7d" />
        </radialGradient>
        <filter
          id="sprinkler-shadow"
          x="-40%"
          y="-20%"
          width="180%"
          height="170%"
        >
          <feDropShadow
            dx="0"
            dy="16"
            stdDeviation="13"
            floodColor="#5b3a25"
            floodOpacity="0.26"
          />
        </filter>
      </defs>

      <g filter="url(#sprinkler-shadow)">
        <rect x="96" y="0" width="28" height="20" rx="4" fill="url(#sprinkler-metal)" />
        <rect x="101" y="5" width="18" height="9" rx="2" fill="#6f6f6f" opacity="0.45" />
        <path
          d="M96 20H124L130 43H90L96 20Z"
          fill="url(#sprinkler-metal-dark)"
        />
        <rect x="86" y="43" width="48" height="15" rx="5" fill="url(#sprinkler-metal)" />
        <rect x="91" y="58" width="38" height="32" rx="7" fill="url(#sprinkler-metal-dark)" />
        <rect x="95" y="88" width="30" height="11" rx="4" fill="url(#sprinkler-metal)" />
        <rect x="99" y="99" width="22" height="5" rx="2" fill="#8b8b8b" opacity="0.55" />

        <rect x="105" y="100" width="10" height="53" rx="5" fill="url(#sprinkler-glass)" />
        <rect x="108" y="104" width="2" height="42" rx="1" fill="#ffe0d8" opacity="0.72" />
        <rect x="102" y="151" width="16" height="10" rx="4" fill="url(#sprinkler-metal)" />

        <path
          d="M94 100C84 122 85 147 98 163"
          stroke="url(#sprinkler-metal)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M126 100C136 122 135 147 122 163"
          stroke="url(#sprinkler-metal)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1="98"
          y1="163"
          x2="122"
          y2="163"
          stroke="url(#sprinkler-metal-dark)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M63 184C80 164 140 164 157 184C140 204 80 204 63 184Z"
          fill="url(#sprinkler-metal-dark)"
          stroke="#888888"
          strokeWidth="1"
        />
        <path
          d="M72 181C86 170 134 170 148 181"
          stroke="#f2f2f2"
          strokeWidth="1.2"
          opacity="0.65"
        />
        <g stroke="#f5f5f5" strokeWidth="1.4" strokeLinecap="round">
          <line x1="110" y1="176" x2="73" y2="184" />
          <line x1="110" y1="176" x2="91" y2="190" />
          <line x1="110" y1="176" x2="110" y2="194" />
          <line x1="110" y1="176" x2="129" y2="190" />
          <line x1="110" y1="176" x2="147" y2="184" />
        </g>
        <circle cx="110" cy="176" r="8.5" fill="url(#sprinkler-hub)" stroke="#8c8c8c" strokeWidth="1" />
        <circle cx="110" cy="176" r="3" fill="#d62828" />

        <g stroke="#f4f4f4" strokeWidth="1.2" strokeLinecap="round">
          <path d="M74 185L78 192" />
          <path d="M86 190L89 198" />
          <path d="M98 193L100 201" />
          <path d="M110 195L110 203" />
          <path d="M122 193L120 201" />
          <path d="M134 190L131 198" />
          <path d="M146 185L142 192" />
        </g>
      </g>
    </svg>
  );
}
