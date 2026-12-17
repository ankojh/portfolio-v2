import { profile } from "@/data/profile";
import "@/styles/goldenGate.css";

// The photo occupies (992,176) to (1382,566). Continue the scene under its
// feathered edges so cables, roadway and shoreline stay solid through the blend.
function Bridge() {
  return (
    <g stroke="#c0362c" fill="none" strokeLinejoin="round">
      <defs>
        <linearGradient id="bay-steel" x2="0" y2="1">
          <stop stopColor="#c0362c" />
          <stop offset=".43" stopColor="#a63224" />
          <stop offset=".54" stopColor="#74251e" />
          <stop offset=".75" stopColor="#b63525" />
          <stop offset="1" stopColor="#562223" />
        </linearGradient>
        <pattern id="bay-truss" width="22" height="17" patternUnits="userSpaceOnUse" y="5">
          <path d="M0 0L11 17 22 0M0 17 11 0 22 17" stroke="#984237" strokeWidth="1.4" />
          <path d="M11 0V17" stroke="#5b2826" strokeWidth="1.8" />
        </pattern>
      </defs>
      <g strokeWidth="2.6">
        <path d="M497 222Q637 264 777 139Q879 181 992 244Q1046 280 1108 310M498 207Q662 252 826 117Q909 148 992 207Q1058 255 1120 294" />
        <path d="M1296 334Q1337 328 1382 298Q1446 266 1510 174M1302 349Q1344 346 1382 331Q1450 302 1510 216" />
      </g>
      <g strokeWidth="1.1" stroke="#b55b47" opacity=".82">
        {/* Equal horizontal steps along the quadratic cables above the sloping decks. */}
        {Array.from({ length: 19 }, (_, i) => {
          const t = (i + 1) / 20;
          const x = 777 - 280 * t;
          return <path key={i} d={`M${x} ${139 + 250 * t - 167 * t * t}V${301 - (992 - x) * .15}`} />;
        })}
        {Array.from({ length: 11 }, (_, i) => {
          const t = (i + 1) / 12;
          const x = 826 + 166 * t;
          return <path key={i} d={`M${x} ${117 + 62 * t + 28 * t * t}V${301 - (992 - x) * .15}`} />;
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const t = (i + 1) / 9;
          return <path key={i} d={`M${1382 + 128 * t} ${298 - 64 * t - 60 * t * t}V${365 + 25 * t}`} />;
        })}
        {Array.from({ length: 9 }, (_, i) => {
          const dx = 2 + i * 13;
          return <path key={i} d={`M${992 + dx} ${207 + dx * .7}V${301 + dx * .15}M${1382 - dx} ${298 + dx * .66 - dx * dx * .0029}V${365 - dx * .19}`} />;
        })}
      </g>

      {/* International Orange steel, with narrower portals toward the crown. */}
      <g fill="#c0362c" stroke="#e6724a" strokeWidth=".8">
        {[139, 166, 199, 239, 285, 339, 398].map((y, i) =>
          <g key={y} transform={`translate(777 ${y}) skewY(${-24 + i * 4})`}>
            <rect width="49" height="9" />
            <path d="M6 7H43" stroke="#651f1b" strokeWidth="3" />
            <path d="M6 3H43" stroke="#74281c" strokeDasharray="1 2" strokeWidth="3" />
          </g>)}
        <path d="M771 137L782 133 786 442H766ZM820 117L831 113 836 442H815Z" fill="url(#bay-steel)" />
        <path d="M771 137L776 135 774 442H766ZM820 117L825 115 824 442H815Z" stroke="none" fill="#521d1d" opacity=".87" />
        <path d="M779 136 780 441M828 116 830 441M775 138 772 441M824 117 822 441" opacity=".7" />
        {[0, 1, 2, 3, 4, 5, 6].map(i =>
          <path key={i} d={`M${770 - i * .6} ${146 + i * 47}h${13 + i}M${819 - i * .6} ${126 + i * 50}h${13 + i}`}
            stroke="#62201b" strokeWidth="2.6" />)}
        <path d="M756 447H846V465H756ZM765 441H838V447H765Z" stroke="#76675c" fill="#292626" />
        <path d="M757 451H845M757 456H845" stroke="#90857b" opacity=".5" />
        <path d="M757 448H845V464H757Z" fill="#101921" opacity=".46" stroke="none" />
        <path d="M761 450H843" stroke="#111820" strokeWidth="14" strokeDasharray="2 8" opacity=".7" />
        <path d="M772 137V132H780V134M822 116V112H829V114" />
        <g fill="#ff8060" stroke="none">
          <circle cx="776" cy="129" r="2.5" /><circle cx="825" cy="109" r="2.5" />
        </g>
      </g>

      <g transform="translate(992 301) skewY(8.53)">
        <path d="M-650 0H125V27H-650Z" fill="#25181a" strokeWidth="2" />
        <path d="M-650 5H125V22H-650Z" fill="url(#bay-truss)" />
        <path d="M-650 0H125M-650 22H125" stroke="#dd563c" />
        <path d="M-650 26H125" stroke="#15151a" strokeWidth="4" />
        <path d="M-650 -2H125" stroke="#87392e" strokeDasharray="1 3" strokeWidth="4" />
        {Array.from({ length: 8 }, (_, i) =>
          <g key={i} transform={`translate(${-20 - 44 * i} 0)`}>
            <path d="M0 0V-10L4 -12" strokeWidth="1.4" />
            <path d="M4 -12h2" stroke="#ffca84" strokeWidth="2" strokeLinecap="round" />
          </g>)}
      </g>
      <g transform="translate(1382 365) skewY(11) scale(.72)">
        <path d="M-150 0H180V27H-150Z" fill="#25181a" strokeWidth="2" />
        <path d="M-150 5H180V22H-150Z" fill="url(#bay-truss)" />
        <path d="M-150 0H180M-150 22H180" stroke="#dd563c" />
        <path d="M-150 26H180" stroke="#15151a" strokeWidth="4" />
      </g>
    </g>
  );
}

function Sky() {
  return (
    <>
      <defs>
        <linearGradient id="bay-sky" x2="0" y2="1">
          <stop stopColor="#243548" stopOpacity="0" />
          <stop offset=".36" stopColor="#213040" stopOpacity=".48" />
          <stop offset=".68" stopColor="#394b5c" />
          <stop offset=".9" stopColor="#ac8071" />
          <stop offset="1" stopColor="#d6a47b" />
        </linearGradient>
        <linearGradient id="bay-blue" x2="0" y2="1">
          <stop stopColor="#304660" stopOpacity="0" />
          <stop offset=".24" stopColor="#426489" stopOpacity=".65" />
          <stop offset=".465" stopColor="#7ab8ed" />
          <stop offset=".73" stopColor="#97c6eb" />
          <stop offset="1" stopColor="#d7ac91" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id="bay-horizon">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".3" stopColor="white" />
          <stop offset=".785" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity=".13" />
        </linearGradient>
        <mask id="bay-daylight">
          <rect x="816" y="72" width="686" height="296" fill="url(#bay-horizon)" />
        </mask>
        <radialGradient id="bay-afterglow">
          <stop stopColor="#ffe0a3" stopOpacity=".96" />
          <stop offset=".32" stopColor="#ffb369" stopOpacity=".56" />
          <stop offset="1" stopColor="#e59674" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bay-mist" x2="0" y2="1">
          <stop stopColor="#9badc0" stopOpacity=".42" />
          <stop offset="1" stopColor="#bac4d0" stopOpacity="0" />
        </linearGradient>
        <filter id="bay-haze" x="-5%" y="-40%" width="110%" height="180%">
          <feGaussianBlur stdDeviation="7 3" />
        </filter>
      </defs>
      <path d="M540 62H1500V463H540Z" fill="url(#bay-sky)" />
      <rect x="816" y="72" width="686" height="296" fill="url(#bay-blue)" mask="url(#bay-daylight)" />
      <ellipse cx="898" cy="382" rx="196" ry="128" fill="url(#bay-afterglow)" />
      <circle cx="898" cy="374" r="21" fill="#fff1c8" />

      {/* Thin banks of coastal fog catch the last light. */}
      <g fill="url(#bay-mist)" filter="url(#bay-haze)">
        <path d="M742 200Q921 190 977 175Q1011 167 1052 170Q1091 157 1133 164Q1174 154 1205 163Q1247 161 1262 169L1418 186 1480 193Q1250 191 1140 224H742Z" opacity=".45" />
        <path d="M576 217Q650 180 713 196Q747 186 791 201Q824 197 857 211Q914 218 964 215L1093 227V253H576Z" opacity=".6" />
        <path d="M604 324Q691 309 727 317Q757 305 791 313Q822 305 851 317L954 330 962 348H604Z" />
      </g>
      <path d="M624 336L773 328 874 332 778 335ZM796 356L922 350 994 354 909 354ZM836 370L951 367 911 371ZM686 218L875 222 783 224Z"
        fill="#ffe0bf" opacity=".22" />
      <g stroke="#9facba" strokeLinecap="round" fill="none" opacity=".7" strokeWidth="1.5">
        <path d="M965 127q8 -2 12 3q4 -7 11 -7M1003 114q4 0 7 3q4 -4 8 -3M1016 134q4 -2 7 1q3 -5 7 -5" />
      </g>
    </>
  );
}

function SanFrancisco() {
  return (
    <g>
      <defs>
        <pattern id="bay-windows" patternUnits="userSpaceOnUse" width="24" height="20">
          <path d="M0 2H24M0 7H24M0 12H24M0 17H24" stroke="#7891a4" strokeDasharray="2 2" opacity=".45" strokeWidth="2" />
          <path d="M4 2H10M20 7h2M12 12h6M0 17h2M16 2h2" stroke="#ffc688" strokeWidth="1.5" strokeDasharray="2 2" />
        </pattern>
        <linearGradient id="bay-glass">
          <stop stopColor="#efbf89" />
          <stop offset=".2" stopColor="#728292" />
          <stop offset=".64" stopColor="#384a5a" />
          <stop offset="1" stopColor="#25313e" />
        </linearGradient>
        <path id="bay-blocks" d="M646 454V426H681V411H698V404H708V399H725V406H733V411H754V401H767V409H793V420H821V405H843V425H864V411H875V404H884V399H898V420H904V409H923V419H942V399H953V390H965V407H980V415H1006V454Z" />
        <path id="bay-offices" d="M798 454V389H833V401H854V385H879V395H886V389H903V383H908V379H918V389H935V382H953V376H963V364H976V390H1004V454Z" />
      </defs>

      {/* The distant ridge, Telegraph Hill and the fluted crown of Coit Tower. */}
      <path d="M620 390L681 356 697 357 704 360 719 361 742 353 799 362 842 381 865 377 877 374 886 375 897 380 915 390 968 367 1018 369V454H620Z" fill="#574c54" opacity=".65" />
      <path d="M722 387L723 350 720 345V339H736V345L733 350 734 387Z" fill="url(#bay-glass)" />
      <path d="M722 342H735" stroke="#293039" strokeWidth="4" strokeDasharray="2 1.5" />
      <path d="M724 350V380M727 350V380M730 350V380M720 339H736" stroke="#e2c6a8" opacity=".7" />
      <path d="M620 419L683 392 702 389 709 382 726 379 739 381 745 389 770 396 843 431V454H620Z" fill="#29353c" />
      <path d="M669 400L718 388 733 390 759 406 739 401 721 397Z" fill="#525351" />
      <use href="#bay-offices" fill="#38424e" />
      <use href="#bay-offices" fill="url(#bay-windows)" opacity=".48" />

      {/* Transamerica Pyramid and Salesforce Tower. */}
      <path d="M846 439L860 346 874 439ZM851 407V381H869V407" fill="#303d49" />
      <path d="M846 439L860 346V433ZM851 402V381H855Z" fill="#a7a9a5" />
      <path d="M860 346L874 439M869 396V381H866" fill="none" stroke="#ffdbab" strokeWidth="1.5" />
      <path d="M927 435Q927 339 934 339Q940 337 946 339Q953 339 953 435Z" fill="url(#bay-glass)" />
      <path d="M933 342H947M932 345H948M932 348H948" stroke="#f2d0a0" />
      {Array.from({ length: 17 }, (_, i) =>
        <path key={i} d={`M${932 - i * .24} ${352 + i * 4}h${16 + i * .48}`} stroke="#141f29" opacity=".65" />)}
      <path d="M932 366V415M935 357V412M943 354V415" stroke="#d6d7c5" strokeDasharray="2 2" opacity=".64" />

      <use href="#bay-blocks" fill="#1b2632" />
      <use href="#bay-blocks" fill="url(#bay-windows)" />
      <path d="M622 444H663V435H703V431H713V437H755V433H776V444H844V434H876V440H926V436H965V433H999V454H622Z" fill="#111a22" />
      <path d="M666 445H997M680 450H998" stroke="#ffcd8d" strokeWidth="1.7" strokeDasharray="2 3 4 3 2 9 1 4 2 1 3 4" opacity=".85" />

      {/* The near bluffs rise behind the deck, then descend into the city. */}
      <path d="M959 454L980 425 996 381 1006 348 1021 319 1029 305 1065 291 1100 283H1160V454Z" fill="#353d47" />
      <path d="M980 425L996 381 1006 348 1021 319 1029 305 1065 291 1039 311 1021 364 1016 355 1013 374Z" fill="#76594c" />
      <path d="M974 454L995 433 1006 405 1022 392 1032 362 1060 336 1041 369 1042 386 1013 422 1001 444 1011 449 1037 415 1063 405V454Z" fill="#25323e" />
      <path d="M980 435L1002 399 1020 373 1009 398 992 418ZM1013 427L1020 412 1047 391 1039 405Z" fill="#635c59" />
      <path d="M1250 310L1297 334 1361 331 1382 333L1402 334 1413 331 1421 332 1444 320 1468 326 1484 339 1510 351V462H1250Z" fill="#3d4044" />
      <path d="M1382 415Q1398 380 1402 359L1424 337 1444 320 1421 364 1414 371 1416 377 1401 406 1405 396Z
        M1392 438L1408 407 1412 405 1428 369 1413 419 1415 414 1398 445ZM1414 452Q1446 390 1490 362L1448 411 1451 411 1435 439Z"
        fill="#735c54" />
      <path d="M1319 462L1358 446 1382 426 1396 413 1392 431 1406 425 1400 443 1422 432 1432 419 1439 423 1459 405 1505 398V462Z" fill="#222e37" />
      <path d="M1362 462L1395 450 1410 454 1427 451 1433 444 1451 442 1455 438 1471 440 1500 417V462Z" fill="#131e29" />
    </g>
  );
}

function BayWater() {
  return (
    <>
      <defs>
        <linearGradient id="bay-water" x2="0" y2="1">
          <stop stopColor="#354954" />
          <stop offset=".52" stopColor="#1d2b33" stopOpacity=".8" />
          <stop offset="1" stopColor="#182129" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bay-fade" x2="0" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="bay-shadow">
          <stop offset=".44" stopColor="var(--wall)" />
          <stop offset=".72" stopColor="var(--wall)" stopOpacity=".79" />
          <stop offset="1" stopColor="var(--wall)" stopOpacity="0" />
        </radialGradient>
        <mask id="bay-shallows"><rect x="600" y="454" width="900" height="186" fill="url(#bay-fade)" /></mask>
        <filter id="bay-ripples" x="0" y="-10%" width="100%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".014 .45" numOctaves="2" result="waves" />
          <feDisplacementMap in="SourceGraphic" in2="waves" scale="48" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <path d="M600 454H1120L1280 462H1500V663H600Z" fill="url(#bay-water)" />
      <g mask="url(#bay-shallows)">
        <g filter="url(#bay-ripples)" opacity=".56">
          <use href="#bay-city" transform="translate(0 908) scale(1 -1)" />
          <path d="M762 454H839V474H829V635H816V477H788V635H769V471H762Z" fill="#381e1b" />
          <path d="M781 470V605M826 470V610" stroke="#ad4b35" strokeWidth="6" />
          <path d="M889 458H906L921 628H875Z" fill="#ffbd78" opacity=".65" />
        </g>
        {Array.from({ length: 42 }, (_, i) => (
          <path key={i} d={`M${580 + i * 37 % 80} ${456 + i * 2 + i * i * .06}h940`}
            stroke={i % 3 === 0 ? "#10171b" : "#96b7c7"} opacity={i % 3 === 0 ? .56 : .28}
            strokeDasharray={`${6 + i % 13} 28 5 17 ${17 + i % 29} 46`} />
        ))}
        {Array.from({ length: 33 }, (_, i) =>
          <path key={i} d={`M${890 + Math.sin(i * 4) * (5 + i * .7)} ${457 + i * 4.4}h${4 + i * 19 % 22}`}
            strokeWidth={i % 2 ? 1 : 2} stroke="#ffcd8d" opacity=".67" />)}
      </g>
      <ellipse cx="1187" cy="551" rx="240" ry="112" fill="url(#bay-shadow)" />
      <g transform="translate(1423 501)" opacity=".88">
        <path d="M0 -38V0" stroke="#aaa498" />
        <path d="M-2 -34L-3 -7H-16Q-7 -19 -2 -34Z" fill="#e1caae" />
        <path d="M2 -30L14 -7H2Z" fill="#959fa1" />
        <path d="M-19 -4H17L11 1H-13Z" fill="#141f29" />
        <path d="M-18 -4H16" stroke="#efd1ae" />
        <path d="M-10 4h15M-3 7h10M-5 11H3" stroke="#ddd1bb" opacity=".35" />
      </g>
    </>
  );
}

export function GoldenGate() {
  return (
    <div className="bay">
      <div className="bay-panorama">
        <svg className="bay-paint" viewBox="0 0 1500 735" aria-hidden="true">
          <Sky />
          <g id="bay-city"><SanFrancisco /></g>
          <BayWater />
          <Bridge />
        </svg>
        <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
          alt="Ankit Ojha in front of the Golden Gate Bridge" />
      </div>
    </div>
  );
}
