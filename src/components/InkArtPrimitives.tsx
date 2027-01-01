/** Reusable hand-inked woodblock SVG illustrations (razor-sharp at any DPR) */

export function InkSailboat({
  className = '',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 180 140"
      width="150"
      height="116"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* Water shadow */}
      <ellipse cx="90" cy="126" rx="68" ry="6" fill="rgba(17,17,17,0.16)" />
      {/* Hull with ink hatching */}
      <path
        d="M22 104 L158 104 L142 126 L38 126 Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M36 112 L148 112 M42 119 L142 119" stroke="#111111" strokeWidth="1.6" />
      <path d="M58 104 L52 125 M88 104 L88 125 M118 104 L124 125" stroke="#111111" strokeWidth="1.3" opacity="0.55" />
      {/* Mast */}
      <line x1="92" y1="104" x2="92" y2="18" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" />
      {/* Pennant flag (coral) */}
      <path d="M92 18 L122 25 L92 32 Z" fill="#E84C3D" stroke="#111111" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Main Sail */}
      <path
        d="M92 32 Q140 60 146 97 L92 97 Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path d="M104 48 L104 96 M116 60 L116 96 M128 73 L128 96" stroke="#111111" strokeWidth="1.2" opacity="0.35" />
      {/* Front Jib Sail */}
      <path
        d="M88 38 Q48 64 36 97 L88 97 Z"
        fill="#F7F5F0"
        stroke="#111111"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M76 52 L76 96 M64 66 L64 96 M52 79 L52 96" stroke="#111111" strokeWidth="1.2" opacity="0.3" />
    </svg>
  );
}

export function InkSunRipples({ cx = 720, yStart = 598, width = 340 }: { cx?: number; yStart?: number; width?: number }) {
  const rows = [
    { dy: 0, w: width * 0.96, h: 5, op: 0.85 },
    { dy: 14, w: width * 0.82, h: 5, op: 0.78 },
    { dy: 28, w: width * 0.68, h: 4.5, op: 0.72 },
    { dy: 42, w: width * 0.56, h: 4, op: 0.62 },
    { dy: 56, w: width * 0.44, h: 3.5, op: 0.54 },
    { dy: 70, w: width * 0.32, h: 3, op: 0.45 },
    { dy: 84, w: width * 0.22, h: 2.5, op: 0.35 },
  ];
  return (
    <g>
      {rows.map((r, i) => (
        <rect
          key={i}
          x={cx - r.w / 2}
          y={yStart + r.dy}
          width={r.w}
          height={r.h}
          rx={r.h / 2}
          fill="#E84C3D"
          opacity={r.op}
        />
      ))}
    </g>
  );
}

export function InkSeaForeground() {
  return (
    <g>
      <path
        d="M0 745 Q180 726 360 744 T720 740 T1080 745 T1440 732 L1440 860 L0 860 Z"
        fill="#141414"
      />
      <path
        d="M0 760 Q220 742 480 760 T960 755 T1440 748"
        fill="none"
        stroke="#F7F5F0"
        strokeWidth="2.4"
        opacity="0.72"
      />
      <path
        d="M0 782 Q300 768 620 784 T1240 778 L1440 774"
        fill="none"
        stroke="#F7F5F0"
        strokeWidth="1.6"
        opacity="0.45"
      />
      <path
        d="M0 806 Q260 795 540 808 T1120 804 L1440 800"
        fill="none"
        stroke="#F7F5F0"
        strokeWidth="1.2"
        opacity="0.28"
      />
    </g>
  );
}
