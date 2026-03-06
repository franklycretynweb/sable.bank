import { type ReactNode } from "react";

/* Notion-style illustrated face avatars — each unique */
const avatarDefs: {
  skin: string;
  hair: string;
  hairPath: ReactNode;
  eyes: ReactNode;
  mouth: ReactNode;
  extra?: ReactNode;
}[] = [
  {
    /* Woman, dark hair, warm skin */
    skin: "#D4A574",
    hair: "#2C1810",
    hairPath: (
      <path d="M8 14C8 14 7 6 16 5C25 4 26 14 26 14V10C26 4 22 1 16 1C10 1 6 4 6 10V14H8Z" />
    ),
    eyes: (
      <>
        <circle cx="12" cy="14" r="1.3" fill="#2C1810" />
        <circle cx="20" cy="14" r="1.3" fill="#2C1810" />
      </>
    ),
    mouth: <path d="M13 18.5C14 19.5 18 19.5 19 18.5" stroke="#2C1810" strokeWidth="0.8" fill="none" strokeLinecap="round" />,
  },
  {
    /* Man, short brown hair, light skin */
    skin: "#F5D0B0",
    hair: "#5C3A1E",
    hairPath: (
      <path d="M7 11C7 11 7 4 16 3.5C25 3 25 11 25 11V8C25 3 21 0.5 16 0.5C11 0.5 7 3 7 8V11Z" />
    ),
    eyes: (
      <>
        <circle cx="12" cy="14" r="1.2" fill="#3D2512" />
        <circle cx="20" cy="14" r="1.2" fill="#3D2512" />
      </>
    ),
    mouth: <path d="M14 18C15 19 17 19 18 18" stroke="#3D2512" strokeWidth="0.8" fill="none" strokeLinecap="round" />,
  },
  {
    /* Woman, red hair, pale skin */
    skin: "#FFE0CC",
    hair: "#C2452D",
    hairPath: (
      <>
        <path d="M7 13C7 13 6 5 16 4C26 3 27 13 27 13V9C27 3 22 0 16 0C10 0 5 3 5 9V13H7Z" />
        <path d="M7 13C7 13 5 22 6 26" stroke="#C2452D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M25 13C25 13 27 22 26 26" stroke="#C2452D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </>
    ),
    eyes: (
      <>
        <circle cx="12" cy="14" r="1.2" fill="#5C3A1E" />
        <circle cx="20" cy="14" r="1.2" fill="#5C3A1E" />
      </>
    ),
    mouth: <ellipse cx="16" cy="19" rx="2" ry="1.2" fill="#E8957A" />,
  },
  {
    /* Man, black curly hair, dark skin */
    skin: "#8D5524",
    hair: "#1A1A1A",
    hairPath: (
      <>
        <circle cx="10" cy="5" r="3" />
        <circle cx="16" cy="3.5" r="3.5" />
        <circle cx="22" cy="5" r="3" />
        <circle cx="13" cy="3" r="2.5" />
        <circle cx="19" cy="3" r="2.5" />
      </>
    ),
    eyes: (
      <>
        <circle cx="12" cy="14" r="1.3" fill="#111" />
        <circle cx="20" cy="14" r="1.3" fill="#111" />
        <circle cx="12.4" cy="13.6" r="0.4" fill="white" />
        <circle cx="20.4" cy="13.6" r="0.4" fill="white" />
      </>
    ),
    mouth: <path d="M13 18.5C14.5 20 17.5 20 19 18.5" stroke="#111" strokeWidth="0.8" fill="none" strokeLinecap="round" />,
  },
  {
    /* Woman, blonde bob, light skin, glasses */
    skin: "#FCDEC0",
    hair: "#E8C547",
    hairPath: (
      <>
        <path d="M6 12C6 12 6 4 16 3C26 2 26 12 26 12V8C26 2 22 0 16 0C10 0 6 2 6 8V12Z" />
        <rect x="5" y="10" width="4" height="12" rx="2" />
        <rect x="23" y="10" width="4" height="12" rx="2" />
      </>
    ),
    eyes: (
      <>
        <circle cx="12" cy="14.5" r="3" fill="none" stroke="#888" strokeWidth="0.7" />
        <circle cx="20" cy="14.5" r="3" fill="none" stroke="#888" strokeWidth="0.7" />
        <line x1="15" y1="14.5" x2="17" y2="14.5" stroke="#888" strokeWidth="0.6" />
        <circle cx="12" cy="14.5" r="1.1" fill="#4A7C59" />
        <circle cx="20" cy="14.5" r="1.1" fill="#4A7C59" />
      </>
    ),
    mouth: <path d="M14 19C15 19.7 17 19.7 18 19" stroke="#A67C52" strokeWidth="0.7" fill="none" strokeLinecap="round" />,
    extra: undefined,
  },
  {
    /* Man, Asian features, black straight hair */
    skin: "#F0C8A0",
    hair: "#1A1A1A",
    hairPath: (
      <path d="M7 11C7 11 8 3 16 2.5C24 2 25 11 25 11V7C25 2 21 0 16 0C11 0 7 2 7 7V11Z" />
    ),
    eyes: (
      <>
        <path d="M10 14C11 13 13 13 14 14" stroke="#1A1A1A" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M18 14C19 13 21 13 22 14" stroke="#1A1A1A" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </>
    ),
    mouth: <path d="M14 18.5C15 19 17 19 18 18.5" stroke="#6B4226" strokeWidth="0.7" fill="none" strokeLinecap="round" />,
  },
  {
    /* Woman, natural curly hair, medium brown skin */
    skin: "#C68642",
    hair: "#2C1810",
    hairPath: (
      <>
        <circle cx="9" cy="4" r="3.5" />
        <circle cx="16" cy="2" r="4" />
        <circle cx="23" cy="4" r="3.5" />
        <circle cx="6" cy="8" r="3" />
        <circle cx="26" cy="8" r="3" />
        <circle cx="12.5" cy="2.5" r="3" />
        <circle cx="19.5" cy="2.5" r="3" />
      </>
    ),
    eyes: (
      <>
        <circle cx="12" cy="15" r="1.2" fill="#1A1A1A" />
        <circle cx="20" cy="15" r="1.2" fill="#1A1A1A" />
      </>
    ),
    mouth: <path d="M13 19C14.5 20.5 17.5 20.5 19 19" stroke="#1A1A1A" strokeWidth="0.8" fill="none" strokeLinecap="round" />,
  },
  {
    /* Man, beard, medium skin */
    skin: "#D4A574",
    hair: "#3D2512",
    hairPath: (
      <path d="M7 11C7 11 7.5 3.5 16 3C24.5 2.5 25 11 25 11V7C25 2 21 0 16 0C11 0 7 2 7 7V11Z" />
    ),
    eyes: (
      <>
        <circle cx="12" cy="14" r="1.2" fill="#2C1810" />
        <circle cx="20" cy="14" r="1.2" fill="#2C1810" />
      </>
    ),
    mouth: <path d="M14 18C15 18.6 17 18.6 18 18" stroke="#2C1810" strokeWidth="0.7" fill="none" strokeLinecap="round" />,
    extra: (
      /* Beard */
      <path d="M10 19C10 19 11 23 16 23.5C21 23 22 19 22 19" fill="#3D2512" opacity="0.6" />
    ),
  },
];

export function Avatar({ index, size = 36 }: { index: number; size?: number }) {
  const d = avatarDefs[index % avatarDefs.length];
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* bg circle */}
      <circle cx="16" cy="16" r="16" fill={d.skin} />
      {/* clip to circle */}
      <clipPath id={`av-clip-${index}`}>
        <circle cx="16" cy="16" r="16" />
      </clipPath>
      <g clipPath={`url(#av-clip-${index})`}>
        {/* face base */}
        <ellipse cx="16" cy="17" rx="10" ry="11" fill={d.skin} />
        {/* hair */}
        <g fill={d.hair}>{d.hairPath}</g>
        {/* eyes */}
        {d.eyes}
        {/* mouth */}
        {d.mouth}
        {/* extra (glasses, beard, etc.) */}
        {d.extra}
      </g>
    </svg>
  );
}

/* Row of avatars — for CTA / social proof */
export function AvatarRow({
  count = 6,
  size = 36,
  overlap = 8,
}: {
  count?: number;
  size?: number;
  overlap?: number;
}) {
  return (
    <div className="flex" style={{ marginLeft: overlap }}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-full"
          style={{
            marginLeft: -overlap,
            zIndex: count - i,
            position: "relative",
            border: "2px solid #09090d",
            borderRadius: "50%",
            lineHeight: 0,
          }}
        >
          <Avatar index={i} size={size} />
        </div>
      ))}
    </div>
  );
}
