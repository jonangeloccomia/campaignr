const gifts = [
  { x: 120, y: 400, w: 84, h: 96, box: "#f9a8d4", ribbon: "#be185d" },
  { x: 186, y: 440, w: 76, h: 60, box: "#fff1d6", ribbon: "#f472b6" },
  { x: 268, y: 452, w: 66, h: 52, box: "#e11d62", ribbon: "#ffd166" },
  { x: 438, y: 450, w: 70, h: 54, box: "#fb7185", ribbon: "#fff1d6" },
  { x: 502, y: 388, w: 80, h: 112, box: "#ffd166", ribbon: "#db2777" },
];

const baubles = [
  [400, 150], [366, 232], [452, 262], [338, 318],
  [418, 356], [488, 372], [374, 410],
];

const sparkles = [
  [60, 90], [250, 60], [560, 120], [90, 340], [545, 300], [300, 130],
];

function Window({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 70)`} fill="none" stroke="#c0457a" strokeWidth="9">
      <path d="M0 330V105a105 105 0 0 1 210 0v225z" />
      <path d="M105 0v330M0 110h210M0 220h210" />
    </g>
  );
}

export function Illustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 530"
      role="img"
      aria-label="Santa waving behind a pink Christmas tree with presents"
      className={className}
    >
      <Window x={50} />
      <Window x={355} />

      {/* Santa: raised arm (mostly behind the tree) */}
      <path d="M300 300C380 280 440 210 478 122" fill="none" stroke="#e11d62" strokeWidth="44" strokeLinecap="round" />
      <circle cx="486" cy="104" r="25" fill="#ffd2bd" />
      <path d="M458 132l38 16" stroke="#fff" strokeWidth="20" strokeLinecap="round" />

      {/* Santa: waving arm */}
      <path d="M220 308C180 330 130 300 112 252" fill="none" stroke="#e11d62" strokeWidth="46" strokeLinecap="round" />
      <circle cx="102" cy="224" r="25" fill="#ffd2bd" />
      <path d="M102 224L74 208M102 224L88 192M102 224L112 190" stroke="#ffd2bd" strokeWidth="13" strokeLinecap="round" />
      <path d="M94 262l40-14" stroke="#fff" strokeWidth="20" strokeLinecap="round" />

      {/* body and belt */}
      <path d="M188 500c0-130 20-230 82-230s96 100 96 230z" fill="#e11d62" />
      <path d="M268 280v220" stroke="#fff" strokeWidth="14" />
      <path d="M200 408h160" stroke="#4a0d2b" strokeWidth="26" />
      <rect x="250" y="392" width="36" height="32" rx="4" fill="none" stroke="#ffd166" strokeWidth="7" />

      {/* face */}
      <circle cx="266" cy="222" r="48" fill="#ffd2bd" />
      <circle cx="248" cy="214" r="5" fill="#4a0d2b" />
      <circle cx="286" cy="214" r="5" fill="#4a0d2b" />
      <circle cx="232" cy="234" r="9" fill="#fb7185" opacity=".6" />
      <circle cx="302" cy="234" r="9" fill="#fb7185" opacity=".6" />

      {/* beard, moustache, nose */}
      <path d="M216 232c-14 46 6 62 14 64 2 24 24 30 38 20 14 14 40 4 40-18 18-6 22-34 12-66-12 20-30 22-52 12-22 10-40 6-52-12z" fill="#fff" />
      <path d="M268 244c-14-14-40-8-44 10 18 8 34 4 44-4 10 8 28 12 44 4-6-18-30-24-44-10z" fill="#fff1f5" />
      <circle cx="268" cy="234" r="11" fill="#f9a08e" />

      {/* hat */}
      <path d="M216 190c0-56 40-80 78-66 24 8 40 30 44 66l-24-16-2 18z" fill="#e11d62" />
      <rect x="208" y="176" width="116" height="26" rx="13" fill="#fff" />
      <circle cx="338" cy="194" r="17" fill="#fff" />

      {/* tree */}
      <rect x="398" y="440" width="30" height="60" fill="#8a3b56" />
      <g fill="#f472b6">
        <path d="M413 96l78 128h-156z" />
        <path d="M413 160l100 150h-200z" />
        <path d="M413 236l124 160h-248z" />
        <path d="M413 320l138 144h-276z" />
      </g>
      <g fill="#ec4899" opacity=".5">
        <path d="M413 96l78 128h-78zM413 224l100 86h-100zM413 310l124 86h-124zM413 396l138 68h-138z" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 15">
        <path d="M374 196q44 26 90-4" />
        <path d="M344 276q64 44 144-4" />
        <path d="M322 358q86 54 184-8" />
        <path d="M306 432q104 40 216-8" />
      </g>
      {baubles.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="11" fill={i % 2 ? "#ffd166" : "#be185d"} />
      ))}
      <path d="M413 62l10 23 25 2-19 16 6 25-22-13-22 13 6-25-19-16 25-2z" fill="#ffd166" />

      {/* presents */}
      {gifts.map((gift) => {
        const middle = gift.x + gift.w / 2;
        return (
          <g key={gift.x}>
            <rect x={gift.x} y={gift.y} width={gift.w} height={gift.h} fill={gift.box} />
            <rect x={gift.x - 5} y={gift.y} width={gift.w + 10} height="18" rx="3" fill={gift.box} stroke="#00000018" strokeWidth="3" />
            <rect x={middle - 7} y={gift.y} width="14" height={gift.h} fill={gift.ribbon} />
            <path
              d={`M${middle} ${gift.y}c-34-4-34-34-14-28 10 4 14 18 14 28 0-10 4-24 14-28 20-6 20 24-14 28`}
              fill="none"
              stroke={gift.ribbon}
              strokeWidth="7"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* snow mound */}
      <path d="M90 515c10-24 40-22 56-12 20-20 60-14 70 2 40-24 90-14 108-2 24-26 76-22 90-4 30-18 66-8 74 6 22-12 50-6 58 10z" fill="#fff" />

      {sparkles.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 12}q2 10 12 12-10 2-12 12-2-10-12-12 10-2 12-12z`} fill="#ffe4ef" />
      ))}
    </svg>
  );
}
