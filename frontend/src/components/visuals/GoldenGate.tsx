import { profile } from "@/data/profile";
import { useSceneMotion } from "./sceneControl";
import "@/styles/goldenGate.css";

// The 560px square photo starts at (940, 175) in a 1500 × 735 scene.
// At its left edge the cables meet rows 45 and 98, the road spans 179–218,
// and the water begins on row 399. Keep these points fixed as the sky moves.
const stars = Array.from({ length: 150 }, (_, i) => ({
  x: 460 + (i * 839) % 1040,
  y: (i * i * 53 + 13 * i) % 436 - 222,
}));

function PaintedBay() {
  return (
    <svg className="bay-paint" viewBox="0 0 1500 735" aria-hidden="true">
      <defs>
        <linearGradient id="bay-dusk" x2="0" y1="-220" y2="575" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0f0e0d" />
          <stop offset=".4" stopColor="#252648" />
          <stop offset=".6" stopColor="#765785" />
          <stop offset=".77" stopColor="#fa886e" />
          <stop offset=".92" stopColor="#ffce89" />
        </linearGradient>
        <linearGradient id="bay-blue" x2="0" y1="-220" y2="360" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0f0e0d" /><stop offset=".43" stopColor="#151b33" />
          <stop offset=".56" stopColor="#304876" /><stop offset=".70" stopColor="#739fd7" />
          <stop offset=".8" stopColor="#91c9f4" />
          <stop offset="1" stopColor="#88b0cf" />
        </linearGradient>
        <linearGradient id="bay-east">
          <stop offset=".41" stopColor="white" stopOpacity="0" />
          <stop offset=".53" stopColor="white" stopOpacity=".13" />
          <stop offset=".643" stopColor="white" />
        </linearGradient>
        <mask id="bay-east-mask"><rect y="-220" width="1500" height="795" fill="url(#bay-east)" /></mask>
        <linearGradient id="bay-trail">
          <stop stopColor="#ffeac2" /><stop offset="1" stopColor="#ffdbeb" stopOpacity="0" />
        </linearGradient>
        <path id="bay-star" d="M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9" />
        <radialGradient id="bay-glow">
          <stop stopColor="#fff1a6" /><stop offset=".34" stopColor="#ffac60" stopOpacity=".88" />
          <stop offset="1" stopColor="#f67972" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bay-sea">
          <stop offset=".34" stopColor="#172039" /><stop offset=".56" stopColor="#675579" />
          <stop offset=".63" stopColor="#507385" />
        </linearGradient>
        <linearGradient id="bay-ridge">
          <stop offset=".51" stopColor="#25263e" /><stop offset=".61" stopColor="#384553" />
          <stop offset=".68" stopColor="#485465" />
        </linearGradient>
        <linearGradient id="bay-iron">
          <stop stopColor="#311e32" /><stop offset=".65" stopColor="#863137" />
          <stop offset=".7" stopColor="#ba4839" /><stop offset="1" stopColor="#ff9760" />
        </linearGradient>
        <pattern id="bay-truss" width="30" height="27" patternUnits="userSpaceOnUse">
          <path d="M0 0 15 27 30 0 M0 27 15 0 30 27" fill="none" stroke="#ce8269" strokeWidth="1.7" />
        </pattern>
        <g id="bay-column">
          <path d="M-8 0H8L13 453H-13Z" fill="url(#bay-iron)" />
          <path d="M-3 5V449" stroke="#170f25" strokeWidth="2" />
          {[0, 48, 104, 160, 216, 282, 353, 421].map(y =>
            <rect key={y} x="-10" y={y} width="20" height="5" fill="#672634" />)}
          <path d="M-4 0V-9H4V0" fill="#6a3541" />
          <circle cy="-10" r="2.3" fill="#ffcb85" />
        </g>
        <path id="bay-bird" d="M-14 -4Q-5 -5 0 2Q4 -6 15 -5Q5 -3 0 6Q-6 -2 -14 -4" />
      </defs>

      <rect y="-220" width="1500" height="795" fill="url(#bay-dusk)" />
      <rect y="-220" width="1500" height="795" fill="url(#bay-blue)" mask="url(#bay-east-mask)" />
      <g fill="#ffe6c2" opacity=".57">
        {stars.map(({ x, y }, i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 1.2 : .65} />)}
      </g>
      <g fill="#fff1c5">
        <path fill="url(#bay-trail)" d="M1131 123Q1268 37 1450 9Q1265 42 1131 126Z" />
        <use href="#bay-star" x="1131" y="125" />
        <use href="#bay-star" transform="translate(1054 64) scale(.5)" />
        <use href="#bay-star" transform="translate(1406 146) scale(.68)" />
        <use href="#bay-star" transform="translate(673 154) scale(.6)" />
        <use href="#bay-star" transform="translate(953 -51) scale(.75)" />
      </g>
      <circle cx="866" cy="439" r="166" fill="url(#bay-glow)" />
      <circle cx="866" cy="439" r="38" fill="#fff1ae" />
      <g className="bay-clouds" fill="#ffddbe">
        <path opacity=".42" d="M405 284Q539 272 568 271Q589 251 628 257Q677 218 724 251Q754 251 777 271L884 279Z" />
        <path opacity=".32" d="M540 298Q631 285 677 290L768 291 747 295 620 299Z" />
        <path opacity=".45" d="M627 441Q697 430 730 430Q739 421 774 425L893 438Z" />
        <path opacity=".32" d="M813 105L932 98Q961 81 986 88Q1015 61 1038 85Q1057 81 1082 99L1171 109Z" />
        <path opacity=".18" d="M812 110L976 114 1073 113 1008 118Z" />
        <path opacity=".36" d="M1193 171L1286 167Q1316 145 1357 157Q1393 128 1430 163L1525 169Z" />
      </g>
      <g className="bay-birds" fill="#24203a">
        <use href="#bay-bird" transform="translate(884 143) scale(.84)" />
        <use href="#bay-bird" transform="translate(919 132) scale(.55)" />
        <use href="#bay-bird" transform="translate(924 160) scale(.44)" />
      </g>

      <path fill="#865776" d="M0 501 537 424 642 468 703 458 796 489 844 514 918 456 996 464V575H0Z" />
      <path fill="#55405b" d="M0 575V490L541 469 587 478 612 474 688 498 751 511 784 500 850 511 892 493 971 412V575Z" />
      <path fill="url(#bay-ridge)" d="M0 575V536L532 499 653 547 732 541 793 552 844 536 885 502 917 451 944 390 1011 384V575Z" />
      <g>
        <path fill="#82738a" d="M811 550 884 502 917 450 944 390 930 451 901 506 909 480 875 527 883 511Z" />
        <path fill="#5f6677" d="M935 421 962 396 987 402 945 443 940 471 892 541 914 493 911 496Z" />
        <path fill="#293750" d="M831 574 903 537 928 503 956 486 971 449 999 434 975 511 953 533 938 574Z" />
        <path fill="#485769" d="M902 550 946 510 968 502 982 467 997 461 968 535 940 558 941 574H875Z" />
        <path fill="#273348" d="M925 574 956 549 982 504 999 497 977 550 971 574Z" />
        <path fill="#ecac87" opacity=".68" d="M880 506 914 453 942 394 924 441 920 448 921 453 900 486 902 479Z" />
        <path fill="#d9b5a2" opacity=".4" d="M919 489 934 466 940 460 964 421 950 454 968 448 938 469Z" />
        <path fill="#23263d" d="M460 576V540L551 528 576 536 590 533 642 561 690 553 715 559 741 558 789 576Z" />
      </g>
      <rect y="574" width="1500" height="161" fill="url(#bay-sea)" />
      <path fill="#30263e" opacity=".52" d="M733 590H828L811 595 822 600 800 604 813 613 794 611 798 633H764L768 618 747 616 760 609 742 606 754 601Z" />
      <g className="bay-glints">
        {Array.from({ length: 52 }, (_, i) => (
          <rect key={i} x={866 + Math.sin(i * 5) * (8 + i * .68)} y={575 + i * 2.9}
            width={4 + (i * 7) % 27} height={1 + i % 3} rx="1" fill="#ffb479" opacity={.8 - i * .011} />
        ))}
      </g>
      <g stroke="#b3deef" strokeWidth="1.1" opacity=".24">
        {stars.map(({ x, y }, i) => <path key={i} d={`M${x} ${574 + (y + 222) % 152}h${6 + i % 22}`} />)}
      </g>

      {/* Suspension cables, deck and tower share the photograph's perspective. */}
      <g stroke="#232035" fill="none">
        <path strokeWidth="2.6" d="M0 314Q484 372 758 134Q838 211 940 273L1000 312M0 300Q475 343 804 111Q871 168 940 220L1000 262" />
        {Array.from({ length: 18 }, (_, i) => {
          const x = 494 + i * 15;
          const y = 134 + (758 - x) * .87 - (758 - x) ** 2 * .00125;
          return <path key={i} d={`M${x} ${y}V${337 + (x - 804) * .12}`} opacity=".68" />;
        })}
        {Array.from({ length: 9 }, (_, i) => {
          const x = 816 + i * 18;
          return <path key={i} d={`M${x} ${111 + (x - 804) * .805}V${354 + (x - 940) * .14}`} opacity=".62" />;
        })}
      </g>
      <g transform="translate(758 134)">
        <path d="M0 0 46 -23 47 437H0Z" fill="#201c31" opacity=".23" />
        {[0, 47, 94, 141, 187, 254, 344, 429].map((y, i) =>
          <path key={y} d={`M0 ${y}l46 ${-21 + i * 2.5}v14l-46 ${21 - i * 2.5}Z`} fill="url(#bay-iron)" />)}
        <path d="M0 267 46 340M46 260 0 342M0 353 46 425M46 349 0 428" stroke="#813438" strokeWidth="7" />
        <use href="#bay-column" />
        <use href="#bay-column" transform="translate(46 -23) scale(1 1.05)" />
        <path d="M-25 437H70V461H-25Z" fill="#241f30" />
        <path d="M-18 437V424H62V437Z" fill="#45343b" />
      </g>
      <g transform="translate(940 354) skewY(8)">
        <rect x="-940" width="1020" height="39" fill="#18192b" />
        <rect x="-940" y="5" width="1000" height="27" fill="url(#bay-truss)" opacity=".42" />
        <path d="M-940 1H10M-940 35H10" stroke="#161326" strokeWidth="4" />
        <path d="M-940 0H0" stroke="#e58859" strokeWidth="1.5" />
        <path className="bay-traffic" d="M-470 -2H-3" stroke="#ffdf97" strokeDasharray="3 34 5 72" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function GoldenGate() {
  const { element, alive } = useSceneMotion();
  return (
    <div ref={element} className="bay" data-playing={alive}>
      <div className="bay-panorama">
        <PaintedBay />
        <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
          alt="Ankit Ojha in front of the Golden Gate Bridge" />
      </div>
    </div>
  );
}
