import React, { useId } from 'react';
import type { OwlMood } from '../types';

interface OwlMascotProps {
  mood?: OwlMood;
  size?: number;
  monochrome?: boolean;
  className?: string;
  alt?: string;
}

export const OwlMascot: React.FC<OwlMascotProps> = ({
  mood = 'happy',
  size = 96,
  monochrome = false,
  className = '',
  alt = 'Maskot Burung Hantu SMART CAT CPNS 2027',
}) => {
  const uid = useId().replace(/:/g, '');
  const bodyColor = monochrome ? '#26352D' : `url(#body-${uid})`;
  const wingColor = monochrome ? '#1A241E' : '#1B7D4F';
  const wingRightColor = monochrome ? '#26352D' : '#1F8A57';
  const bellyColor = monochrome ? '#EAEFEA' : `url(#belly-${uid})`;
  const capTopColor = monochrome ? '#1A241E' : `url(#cap-${uid})`;
  const capBandColor = monochrome ? '#26352D' : '#145A38';
  const goldColor = monochrome ? '#718078' : `url(#gold-${uid})`;
  const irisColor = monochrome ? '#26352D' : '#176B45';
  const checkColor = monochrome ? '#26352D' : '#269B63';
  const browColor = monochrome ? '#131C17' : '#135737';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      role="img"
      aria-label={alt}
      className={`select-none shrink-0 ${className}`}
    >
      <defs>
        <radialGradient id={`body-${uid}`} cx="0.45" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="#33B577" />
          <stop offset="65%" stopColor="#269B63" />
          <stop offset="100%" stopColor="#176B45" />
        </radialGradient>
        <radialGradient id={`belly-${uid}`} cx="0.5" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DFF4E7" />
        </radialGradient>
        <linearGradient id={`cap-${uid}`} x1="150" y1="60" x2="360" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#207F52" />
          <stop offset="100%" stopColor="#114E32" />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8D86C" />
          <stop offset="100%" stopColor="#D99B26" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="256" cy="456" rx="118" ry="18" fill={monochrome ? '#26352D' : '#176B45'} fillOpacity="0.14" />

      {/* Feet */}
      <ellipse cx="206" cy="434" rx="28" ry="13" fill={goldColor} />
      <ellipse cx="306" cy="434" rx="28" ry="13" fill={goldColor} />

      {/* Left Wing (changes slightly with mood) */}
      {mood === 'happy' || mood === 'proud' ? (
        <path
          d="M124 252C76 226 62 276 92 318C116 350 156 346 168 318L162 256Z"
          fill={wingColor}
        />
      ) : mood === 'thinking' ? (
        <path
          d="M128 264C92 276 96 344 134 364C158 376 176 344 186 294L164 262Z"
          fill={wingColor}
        />
      ) : (
        <path
          d="M128 262C96 286 90 344 120 380C140 404 166 392 174 360L166 266Z"
          fill={wingColor}
        />
      )}

      {/* Main Owl Body (fixed silhouette across all moods) */}
      <path
        d="M138 176C122 132 162 114 198 144C224 134 288 134 314 144C350 114 390 132 374 176C396 212 404 260 398 310C390 388 334 432 256 432C178 432 122 388 114 310C108 260 116 212 138 176Z"
        fill={bodyColor}
      />

      {/* Belly */}
      <path
        d="M168 296C168 250 206 232 256 232C306 232 344 250 344 296C344 366 306 414 256 414C206 414 168 366 168 296Z"
        fill={bellyColor}
      />
      <path
        d="M226 322C236 330 246 330 256 322C266 330 276 330 286 322"
        stroke={checkColor}
        strokeOpacity="0.28"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M236 352C244 358 250 358 256 352C262 358 268 358 276 352"
        stroke={checkColor}
        strokeOpacity="0.22"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Face Discs */}
      <circle cx="204" cy="232" r="56" fill="#FFFFFF" />
      <circle cx="308" cy="232" r="56" fill="#FFFFFF" />
      <circle cx="204" cy="232" r="49" fill={monochrome ? '#F4F4F4' : '#F4FAF6'} />
      <circle cx="308" cy="232" r="49" fill={monochrome ? '#F4F4F4' : '#F4FAF6'} />

      {/* Eyes by Contextual Mood */}
      {mood === 'happy' && (
        <>
          <path d="M174 236C184 214 224 214 234 236" stroke={irisColor} strokeWidth="12" strokeLinecap="round" />
          <path d="M278 236C288 214 328 214 338 236" stroke={irisColor} strokeWidth="12" strokeLinecap="round" />
          <circle cx="166" cy="252" r="9" fill={monochrome ? '#D8DDD9' : '#FAD2C8'} fillOpacity="0.7" />
          <circle cx="346" cy="252" r="9" fill={monochrome ? '#D8DDD9' : '#FAD2C8'} fillOpacity="0.7" />
        </>
      )}

      {mood === 'thinking' && (
        <>
          <circle cx="204" cy="234" r="29" fill={irisColor} />
          <circle cx="308" cy="234" r="29" fill={irisColor} />
          <circle cx="212" cy="224" r="17" fill="#13221A" />
          <circle cx="316" cy="224" r="17" fill="#13221A" />
          <circle cx="220" cy="216" r="7" fill="#FFFFFF" />
          <circle cx="324" cy="216" r="7" fill="#FFFFFF" />
          {/* Raised quizzical eyebrow */}
          <path d="M168 184C188 172 214 176 230 190" stroke={browColor} strokeWidth="7" strokeLinecap="round" />
          <path d="M282 192C300 188 328 186 348 192" stroke={browColor} strokeWidth="7" strokeLinecap="round" />
        </>
      )}

      {mood === 'encourage' && (
        <>
          <circle cx="204" cy="234" r="30" fill={irisColor} />
          <circle cx="308" cy="234" r="30" fill={irisColor} />
          <circle cx="204" cy="234" r="19" fill="#13221A" />
          <circle cx="308" cy="234" r="19" fill="#13221A" />
          <circle cx="215" cy="222" r="9" fill="#FFFFFF" />
          <circle cx="319" cy="222" r="9" fill="#FFFFFF" />
          <circle cx="195" cy="245" r="4" fill="#FFFFFF" fillOpacity="0.8" />
          <circle cx="299" cy="245" r="4" fill="#FFFFFF" fillOpacity="0.8" />
          <path d="M166 190C186 178 210 180 228 192" stroke={browColor} strokeWidth="7" strokeLinecap="round" />
          <path d="M346 190C326 178 302 180 284 192" stroke={browColor} strokeWidth="7" strokeLinecap="round" />
        </>
      )}

      {mood === 'proud' && (
        <>
          <circle cx="204" cy="234" r="30" fill={irisColor} />
          <circle cx="308" cy="234" r="30" fill={irisColor} />
          <circle cx="204" cy="234" r="19" fill="#13221A" />
          <circle cx="308" cy="234" r="19" fill="#13221A" />
          <path d="M214 214L217 222L225 225L217 228L214 236L211 228L203 225L211 222Z" fill="#FFFFFF" />
          <path d="M318 214L321 222L329 225L321 228L318 236L315 228L307 225L315 222Z" fill="#FFFFFF" />
          <path d="M164 184C186 172 212 176 230 190" stroke={browColor} strokeWidth="7" strokeLinecap="round" />
          <path d="M348 184C326 172 300 176 282 190" stroke={browColor} strokeWidth="7" strokeLinecap="round" />
        </>
      )}

      {mood === 'advise' && (
        <>
          <circle cx="204" cy="234" r="29" fill={irisColor} />
          <circle cx="308" cy="234" r="29" fill={irisColor} />
          <circle cx="204" cy="234" r="18" fill="#13221A" />
          <circle cx="308" cy="234" r="18" fill="#13221A" />
          <circle cx="214" cy="224" r="7" fill="#FFFFFF" />
          <circle cx="318" cy="224" r="7" fill="#FFFFFF" />
          {/* Wise thin glasses frame for advising */}
          <circle cx="204" cy="234" r="38" stroke={goldColor} strokeWidth="5" />
          <circle cx="308" cy="234" r="38" stroke={goldColor} strokeWidth="5" />
          <path d="M242 234H270" stroke={goldColor} strokeWidth="5" strokeLinecap="round" />
        </>
      )}

      {/* Beak */}
      <path d="M240 256L256 286L272 256C262 250 250 250 240 256Z" fill={goldColor} />

      {/* Graduation Cap */}
      <path d="M192 132V158C192 170 220 180 256 180C292 180 320 170 320 158V132H192Z" fill={capBandColor} />
      <path d="M256 64L384 110L256 156L128 110L256 64Z" fill={capTopColor} />
      <circle cx="256" cy="108" r="7" fill={goldColor} />
      <path d="M256 108L354 128V186" stroke={goldColor} strokeWidth="6" strokeLinecap="round" />
      <path d="M346 186H362L366 214H342L346 186Z" fill={goldColor} />

      {/* Right Clipboard with Checkmarks */}
      <g transform="translate(306, 266)">
        <rect x="0" y="10" width="96" height="122" rx="16" fill="#FFFFFF" stroke={checkColor} strokeWidth="6" />
        <rect x="26" y="0" width="44" height="20" rx="8" fill={goldColor} />
        <circle cx="48" cy="10" r="3" fill="#FFFFFF" />
        <circle cx="26" cy="48" r="10" fill={monochrome ? '#E5E7E5' : '#DFF4E7'} />
        <path d="M21 48L25 52L32 44" stroke={checkColor} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="44" width="34" height="8" rx="4" fill={monochrome ? '#C4CBC7' : '#CBE5D5'} />

        <circle cx="26" cy="78" r="10" fill={monochrome ? '#E5E7E5' : '#DFF4E7'} />
        <path d="M21 78L25 82L32 74" stroke={checkColor} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="74" width="34" height="8" rx="4" fill={monochrome ? '#C4CBC7' : '#CBE5D5'} />

        <circle cx="26" cy="108" r="10" fill={checkColor} />
        <path d="M21 108L25 112L32 104" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="44" y="104" width="28" height="8" rx="4" fill={checkColor} fillOpacity="0.35" />
      </g>
      {/* Right Wing holding clipboard */}
      <path
        d="M378 274C396 292 404 332 390 360C380 378 358 378 348 360C340 344 348 308 378 274Z"
        fill={wingRightColor}
      />
    </svg>
  );
};

interface BrandLogoProps {
  variant?: 'main' | 'horizontal' | 'icon' | 'monochrome';
  mood?: OwlMood;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  mood = 'happy',
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 40 : size === 'lg' ? 84 : 52;

  if (variant === 'icon') {
    return <OwlMascot mood={mood} size={iconSize} />;
  }

  if (variant === 'monochrome') {
    return (
      <div className="inline-flex items-center gap-3">
        <OwlMascot mood={mood} size={iconSize} monochrome />
        <div className="leading-tight">
          <div className="font-extrabold tracking-tight text-base text-[var(--neu-text)]">
            SMART CAT
          </div>
          <div className="font-bold text-xs tracking-wider text-[var(--neu-text-muted)]">
            CPNS 2027
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'main') {
    return (
      <div className="flex flex-col items-center text-center gap-2">
        <div className="neu-card-sm p-3 rounded-3xl">
          <OwlMascot mood={mood} size={size === 'lg' ? 108 : 78} />
        </div>
        <div>
          <h2 className="text-xl font-extrabold tracking-tight text-[#176B45] dark:text-[#2EB875]">
            SMART CAT CPNS 2027
          </h2>
          <p className="text-xs font-medium text-[var(--neu-text-muted)]">
            Belajar SKD · Bank Soal 1.700 Butir · Simulasi Offline
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 min-w-0">
      <OwlMascot mood={mood} size={iconSize} />
      <div className="leading-tight min-w-0">
        <div className="font-extrabold tracking-tight text-sm sm:text-base text-[#176B45] dark:text-[#2EB875] whitespace-nowrap">
          SMART CAT
        </div>
        <div className="font-bold text-xs tracking-wider text-[#269B63] dark:text-[#7CE0AD] whitespace-nowrap">
          CPNS 2027
        </div>
      </div>
    </div>
  );
};
