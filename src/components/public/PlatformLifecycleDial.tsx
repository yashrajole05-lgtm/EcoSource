import { useState } from 'react';
import { Link } from 'react-router-dom';

const STAGES = [
  {
    id: 0,
    num: '01',
    titleLine1: 'Material',
    titleLine2: 'Marketplace',
    desc: 'Browse verified Indian biomass, agri-residue & biofuels with technical specs.',
    to: '/materials',
  },
  {
    id: 1,
    num: '02',
    titleLine1: 'RFQ &',
    titleLine2: 'Quotations',
    desc: 'Invite multiple suppliers and compare itemized quotes side by side.',
    to: '/how-it-works',
  },
  {
    id: 2,
    num: '03',
    titleLine1: 'Live Price',
    titleLine2: 'Negotiation',
    desc: 'Exchange structured counter-offers with full audit history.',
    to: '/how-it-works',
  },
  {
    id: 3,
    num: '04',
    titleLine1: 'Orders &',
    titleLine2: 'GST Invoices',
    desc: 'Award POs, settle INR payments and download GST receipts.',
    to: '/login',
  },
  {
    id: 4,
    num: '05',
    titleLine1: 'Logistics &',
    titleLine2: 'Biogas POD',
    desc: 'Shared 5-step delivery timeline, POD uploads and biogas tracking.',
    to: '/biogas',
  },
];

export function PlatformLifecycleDial() {
  const [active, setActive] = useState<number>(0);

  return (
    <div className="relative mx-auto w-full max-w-[600px]">
      <svg
        className="block h-auto w-full overflow-visible"
        viewBox="105 125 1230 795"
        role="img"
        aria-label="EcoSource connects Material Marketplace, RFQ and Quotations, Live Price Negotiation, Orders and GST Invoices, and Logistics and Biogas POD"
      >
        <defs>
          <filter id="esShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="15" />
          </filter>
          <radialGradient id="esCoreGrad" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#1F7A6F" />
            <stop offset="100%" stopColor="#0D2F26" />
          </radialGradient>
        </defs>

        <path
          d="M269 775A451 451 0 0 1 1171 775L1028 775A308 308 0 0 0 412 775Z"
          transform="translate(0 16)"
          fill="#061813"
          opacity=".35"
          filter="url(#esShadow)"
        />
        <path fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" d="M257 775A463 463 0 0 1 1183 775" />
        <path fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" d="M430 775A290 290 0 0 1 1010 775" />
        <path fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" d="M478 775A242 242 0 0 1 962 775" />

        {/* Segment 0 */}
        <g
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={() => setActive(0)}
          style={{ filter: active === 0 ? 'brightness(1.22)' : 'none' }}
        >
          <path
            fill={active === 0 ? '#1D7B60' : '#135541'}
            stroke="#091f1a"
            strokeWidth="3"
            d="M275.02 771.12A445 445 0 0 1 357.72 516.59L467.62 594.98A310 310 0 0 0 410.01 772.29Z"
          />
          <path fill="#fff" opacity=".12" d="M275.02 771.12A445 445 0 0 1 357.72 516.59L366.67 522.97A434 434 0 0 0 286.02 771.21Z" />
        </g>

        {/* Segment 1 */}
        <g
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={() => setActive(1)}
          style={{ filter: active === 1 ? 'brightness(1.22)' : 'none' }}
        >
          <path
            fill={active === 1 ? '#238C74' : '#176B52'}
            stroke="#091f1a"
            strokeWidth="3"
            d="M362.28 510.30A445 445 0 0 1 578.80 353.00L621.64 481.02A310 310 0 0 0 470.80 590.60Z"
          />
          <path fill="#fff" opacity=".12" d="M362.28 510.30A445 445 0 0 1 578.80 353.00L582.29 363.43A434 434 0 0 0 371.13 516.85Z" />
        </g>

        {/* Segment 2 */}
        <g
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={() => setActive(2)}
          style={{ filter: active === 2 ? 'brightness(1.22)' : 'none' }}
        >
          <path
            fill={active === 2 ? '#2A9D8F' : '#1F7A6F'}
            stroke="#091f1a"
            strokeWidth="3"
            d="M586.19 350.60A445 445 0 0 1 853.81 350.60L813.22 479.35A310 310 0 0 0 626.78 479.35Z"
          />
          <path fill="#fff" opacity=".12" d="M586.19 350.60A445 445 0 0 1 853.81 350.60L850.51 361.09A434 434 0 0 0 589.49 361.09Z" />
        </g>

        {/* Segment 3 */}
        <g
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={() => setActive(3)}
          style={{ filter: active === 3 ? 'brightness(1.22)' : 'none' }}
        >
          <path
            fill={active === 3 ? '#238C74' : '#176B52'}
            stroke="#091f1a"
            strokeWidth="3"
            d="M861.20 353.00A445 445 0 0 1 1077.72 510.30L969.20 590.60A310 310 0 0 0 818.36 481.02Z"
          />
          <path fill="#fff" opacity=".12" d="M861.20 353.00A445 445 0 0 1 1077.72 510.30L1068.87 516.85A434 434 0 0 0 857.71 363.43Z" />
        </g>

        {/* Segment 4 */}
        <g
          className="cursor-pointer transition-all duration-200"
          onMouseEnter={() => setActive(4)}
          style={{ filter: active === 4 ? 'brightness(1.22)' : 'none' }}
        >
          <path
            fill={active === 4 ? '#1D7B60' : '#135541'}
            stroke="#091f1a"
            strokeWidth="3"
            d="M1082.28 516.59A445 445 0 0 1 1164.98 771.12L1029.99 772.29A310 310 0 0 0 972.38 594.98Z"
          />
          <path fill="#fff" opacity=".12" d="M1082.28 516.59A445 445 0 0 1 1164.98 771.12L1153.98 771.21A434 434 0 0 0 1073.33 522.97Z" />
        </g>

        {/* Spokes + animated signals */}
        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.5" d="M577.34 728.65L435.63 682.60" />
        <path className="bn-signal" pathLength={100} d="M577.34 728.65L435.63 682.60" style={{ animationDelay: '0s' }} />
        <path className="bn-return" pathLength={100} d="M435.63 682.60L577.34 728.65" style={{ animationDelay: '-2s' }} />
        <circle className="bn-node" fill="#fff" stroke="#E77817" strokeOpacity=".55" strokeWidth="2" cx="435.63" cy="682.60" r="9" />
        <circle fill="#E77817" cx="435.63" cy="682.60" r="3.5" />
        <g transform="translate(361.45 658.50)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-24-18H24V18H-24ZM-12-4H12M-12 6H4" />
        </g>

        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.5" d="M631.83 653.65L544.25 533.10" />
        <path className="bn-signal" pathLength={100} d="M631.83 653.65L544.25 533.10" style={{ animationDelay: '-0.8s' }} />
        <path className="bn-return" pathLength={100} d="M544.25 533.10L631.83 653.65" style={{ animationDelay: '-2.8s' }} />
        <circle className="bn-node" fill="#fff" stroke="#E77817" strokeOpacity=".55" strokeWidth="2" cx="544.25" cy="533.10" r="9" style={{ animationDelay: '1.2s' }} />
        <circle fill="#E77817" cx="544.25" cy="533.10" r="3.5" />
        <g transform="translate(498.40 470.00)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-18-24H12L24-12V24H-18ZM12-24V-12H24M-8-2H12M-8 9H8" />
        </g>

        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.5" d="M720.00 625.00L720.00 476.00" />
        <path className="bn-signal" pathLength={100} d="M720.00 625.00L720.00 476.00" style={{ animationDelay: '-1.6s' }} />
        <path className="bn-return" pathLength={100} d="M720.00 476.00L720.00 625.00" style={{ animationDelay: '-3.6s' }} />
        <circle className="bn-node" fill="#fff" stroke="#E77817" strokeOpacity=".55" strokeWidth="2" cx="720" cy="476" r="9" style={{ animationDelay: '2.4s' }} />
        <circle fill="#E77817" cx="720" cy="476" r="3.5" />
        <g transform="translate(720 398)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-24-14H8V10H-14L-24 18ZM8-4H24V16H14L8 10" />
        </g>

        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.5" d="M808.17 653.65L895.75 533.10" />
        <path className="bn-signal" pathLength={100} d="M808.17 653.65L895.75 533.10" style={{ animationDelay: '-2.4s' }} />
        <path className="bn-return" pathLength={100} d="M895.75 533.10L808.17 653.65" style={{ animationDelay: '-4.4s' }} />
        <circle className="bn-node" fill="#fff" stroke="#E77817" strokeOpacity=".55" strokeWidth="2" cx="895.75" cy="533.10" r="9" style={{ animationDelay: '3.6s' }} />
        <circle fill="#E77817" cx="895.75" cy="533.10" r="3.5" />
        <g transform="translate(941.60 470.00)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-20-20H20V20H-20ZM-10-4L-2 4L12-10" />
        </g>

        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.5" d="M862.66 728.65L1004.37 682.60" />
        <path className="bn-signal" pathLength={100} d="M862.66 728.65L1004.37 682.60" style={{ animationDelay: '-3.2s' }} />
        <path className="bn-return" pathLength={100} d="M1004.37 682.60L862.66 728.65" style={{ animationDelay: '-5.2s' }} />
        <circle className="bn-node" fill="#fff" stroke="#E77817" strokeOpacity=".55" strokeWidth="2" cx="1004.37" cy="682.60" r="9" style={{ animationDelay: '4.8s' }} />
        <circle fill="#E77817" cx="1004.37" cy="682.60" r="3.5" />
        <g transform="translate(1078.55 658.50)" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-26 12H-6V-14H12L24 0V12H16M-16 12A5 5 0 1 0-6 12M6 12A5 5 0 1 0 16 12" />
        </g>

        {/* Outer Journey Track */}
        <path fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2" d="M265 775A455 455 0 0 1 1175 775" />
        <path className="bn-journey" pathLength={100} d="M265 775A455 455 0 0 1 1175 775" />

        {/* Stage 01 */}
        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.2" d="M272.05 629.45L239.72 618.95" />
        <circle fill="#E77817" cx="272.05" cy="629.45" r="2.5" />
        <rect x="133" y="478" width="44" height="27" rx="13.5" fill="rgba(231,120,23,0.18)" stroke="#E77817" strokeOpacity="0.7" />
        <text x="155" y="497" fill="#F2B57F" fontSize="19" fontWeight="800" letterSpacing="2" textAnchor="middle">01</text>
        <Link to={STAGES[0].to}>
          <text x="155" y="541" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[0].titleLine1}</text>
          <text x="155" y="575" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[0].titleLine2}</text>
        </Link>

        {/* Stage 02 */}
        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.2" d="M443.15 393.95L423.17 366.45" />
        <circle fill="#E77817" cx="443.15" cy="393.95" r="2.5" />
        <rect x="344" y="236" width="44" height="27" rx="13.5" fill="rgba(231,120,23,0.18)" stroke="#E77817" strokeOpacity="0.7" />
        <text x="366" y="255" fill="#F2B57F" fontSize="19" fontWeight="800" letterSpacing="2" textAnchor="middle">02</text>
        <Link to={STAGES[1].to}>
          <text x="366" y="299" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[1].titleLine1}</text>
          <text x="366" y="333" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[1].titleLine2}</text>
        </Link>

        {/* Stage 03 */}
        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.2" d="M720 304L720 270" />
        <circle fill="#E77817" cx="720" cy="304" r="2.5" />
        <rect x="698" y="144" width="44" height="27" rx="13.5" fill="rgba(231,120,23,0.18)" stroke="#E77817" strokeOpacity="0.7" />
        <text x="720" y="163" fill="#F2B57F" fontSize="19" fontWeight="800" letterSpacing="2" textAnchor="middle">03</text>
        <Link to={STAGES[2].to}>
          <text x="720" y="207" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[2].titleLine1}</text>
          <text x="720" y="241" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[2].titleLine2}</text>
        </Link>

        {/* Stage 04 */}
        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.2" d="M996.85 393.95L1016.83 366.45" />
        <circle fill="#E77817" cx="996.85" cy="393.95" r="2.5" />
        <rect x="1052" y="236" width="44" height="27" rx="13.5" fill="rgba(231,120,23,0.18)" stroke="#E77817" strokeOpacity="0.7" />
        <text x="1074" y="255" fill="#F2B57F" fontSize="19" fontWeight="800" letterSpacing="2" textAnchor="middle">04</text>
        <Link to={STAGES[3].to}>
          <text x="1074" y="299" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[3].titleLine1}</text>
          <text x="1074" y="333" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[3].titleLine2}</text>
        </Link>

        {/* Stage 05 */}
        <path stroke="rgba(201,220,234,0.45)" strokeWidth="1.2" d="M1167.95 629.45L1200.28 618.95" />
        <circle fill="#E77817" cx="1167.95" cy="629.45" r="2.5" />
        <rect x="1263" y="478" width="44" height="27" rx="13.5" fill="rgba(231,120,23,0.18)" stroke="#E77817" strokeOpacity="0.7" />
        <text x="1285" y="497" fill="#F2B57F" fontSize="19" fontWeight="800" letterSpacing="2" textAnchor="middle">05</text>
        <Link to={STAGES[4].to}>
          <text x="1285" y="541" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[4].titleLine1}</text>
          <text x="1285" y="575" fill="#fff" fontSize="30" fontWeight="700" textAnchor="middle">{STAGES[4].titleLine2}</text>
        </Link>

        {/* Base & Core Hub */}
        <path stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" d="M245 775H580M860 775H1195" />
        <ellipse cx="720" cy="900" rx="140" ry="16" fill="#061813" opacity=".35" filter="url(#esShadow)" />
        <circle cx="720" cy="775" r="140" fill="#133128" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        <circle cx="720" cy="775" r="126" fill="url(#esCoreGrad)" stroke="#2A9D8F" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="720" cy="775" r="112" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 6" strokeWidth="1.5" />

        {/* Central chip */}
        <rect x="652" y="728" width="136" height="94" rx="18" fill="#0B241E" stroke="#E77817" strokeOpacity="0.65" strokeWidth="2" />
        <text x="720" y="772" fill="#FFFFFF" fontSize="25" fontWeight="800" textAnchor="middle">EcoSource</text>
        <text x="720" y="801" fill="#F2B57F" fontSize="14" fontWeight="700" letterSpacing="3" textAnchor="middle">EXCHANGE</text>
      </svg>

      {/* Live interactive stage summary bar below dial */}
      <div className="mt-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-md">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#F2B57F]">
          Stage {STAGES[active].num} · {STAGES[active].titleLine1} {STAGES[active].titleLine2}
        </p>
        <p className="mt-1 text-sm text-white/90">{STAGES[active].desc}</p>
      </div>
    </div>
  );
}
