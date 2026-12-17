import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import "@/styles/goldenGate.css";

// Meet the unchanged photo at (992,176) to (1382,566) in the SVG viewBox.
function Bridge() {
  return (
    <g stroke="#c0362c" fill="none" strokeLinejoin="round">
      <defs>
        <linearGradient id="bay-cable" gradientUnits="userSpaceOnUse" x1="874" x2="1477">
          <stop stopColor="#e86747" />
          <stop offset=".2" stopColor="#1b283e" />
          <stop offset=".84" stopColor="#364560" />
          <stop offset="1" stopColor="#e86747" />
        </linearGradient>
        <linearGradient id="bay-steel">
          <stop stopColor="#171927" stopOpacity="0" />
          <stop offset=".8" stopColor="#171927" stopOpacity=".94" />
        </linearGradient>
        <radialGradient id="bay-lamp">
          <stop stopColor="#ffbf68" stopOpacity=".72" />
          <stop offset="1" stopColor="#ff9b42" stopOpacity="0" />
        </radialGradient>
        <pattern id="bay-truss" width="22" height="17" patternUnits="userSpaceOnUse" y="5">
          <path d="M0 0L11 17 22 0M0 17 11 0 22 17" stroke="#b64b36" strokeWidth="1.05" />
          <path d="M11 0V17" stroke="#5b2826" strokeWidth="1.8" />
        </pattern>
      </defs>
      <g strokeWidth="2" stroke="url(#bay-cable)">
        <path d="M497 222Q637 264 777 139Q879 181 992 244Q1046 280 1108 310M498 207Q662 252 826 117Q909 148 992 207Q1058 255 1120 294" />
        <path d="M1296 334Q1337 328 1382 298Q1446 266 1510 174M1302 349Q1344 346 1382 331Q1450 302 1510 216" />
      </g>
      <g strokeWidth="1.1" stroke="url(#bay-cable)" opacity=".6">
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
      </g>

      {/* International Orange steel, with narrower portals toward the crown. */}
      <g fill="#26181a" stroke="#ef744d" strokeWidth="1.6">
        {[139, 166, 199, 239, 285, 339, 398].map((y, i) =>
          <g key={y} transform={`translate(777 ${y}) skewY(${-24 + i * 4})`}>
            <rect width="49" height="9" />
            <path d="M6 6H43" stroke="#c0362c" strokeWidth="1" />
            <path d="M6 3H43" stroke="#74281c" strokeDasharray="1 2" strokeWidth="3" />
          </g>)}
        <path d="M771 137L782 133 786 442H766ZM820 117L831 113 836 442H815Z" />
        <path d="M775 138 772 441M824 117 822 441" stroke="#c0362c" strokeWidth="3" />
        <path d="M779 136 780 441M828 116 830 441" opacity=".66" strokeWidth="1" />
        <path d="M756 447H846V465H756ZM765 441H838V447H765Z" stroke="#76675c" fill="#292626" />
        <path d="M757 451H845M757 456H845" stroke="#90857b" opacity=".5" />
        <path d="M772 137V132H780V134M822 116V112H829V114" />
        <g fill="#ff8060" stroke="none">
          <circle cx="776" cy="129" r="10" fill="url(#bay-lamp)" />
          <circle cx="825" cy="109" r="10" fill="url(#bay-lamp)" />
          <circle cx="776" cy="129" r="2.5" /><circle cx="825" cy="109" r="2.5" />
        </g>
      </g>

      <g transform="translate(992 301) skewY(8.53)">
        <path d="M-650 0H125V27H-650Z" fill="#171518" strokeWidth="2" />
        <path d="M-650 5H125V22H-650Z" fill="url(#bay-truss)" />
        <path d="M-650 0H125M-650 22H125" stroke="#dd563c" />
        <path d="M-650 26H125" stroke="#15151a" strokeWidth="4" />
        <path d="M-650 -2H-30L0 0" stroke="#87392e" strokeDasharray="1 3" strokeWidth="4" />
        {Array.from({ length: 8 }, (_, i) =>
          <g key={i} transform={`translate(${-20 - 44 * i} 0)`}>
            <path d="M0 0V-10L4 -12" strokeWidth="1.4" />
            <circle cx="5" cy="-12" r="8" fill="url(#bay-lamp)" stroke="none" />
            <path d="M4 -12h2" stroke="#ffca84" strokeWidth="2" strokeLinecap="round" />
          </g>)}
        <path d="M-89 -4H-30L0 0H10V28H-89Z" fill="url(#bay-steel)" stroke="none" />
      </g>
      <g transform="translate(1382 365) skewY(11) scale(.72)">
        <path d="M-150 0H180V27H-150Z" fill="#171518" strokeWidth="2" />
        <path d="M-150 5H180V22H-150Z" fill="url(#bay-truss)" />
        <path d="M-150 0H180M-150 22H180" stroke="#dd563c" />
        <path d="M-150 26H180" stroke="#15151a" strokeWidth="4" />
        <path transform="scale(-1 1)" d="M-98 -2H8V29H-98Z" fill="url(#bay-steel)" stroke="none" />
      </g>
    </g>
  );
}

function Sky() {
  return (
    <>
      <defs>
        <linearGradient id="bay-sunset" x2="0" y2="1">
          <stop stopColor="#0f0e0d" stopOpacity="0" />
          <stop offset=".18" stopColor="#22334e" stopOpacity=".3" />
          <stop offset=".46" stopColor="#6386ac" />
          <stop offset=".7" stopColor="#e6ac85" />
          <stop offset="1" stopColor="#aa6250" />
        </linearGradient>
        <linearGradient id="bay-night" x2="0" y2="1">
          <stop stopColor="#0f0e0d" stopOpacity="0" />
          <stop offset=".24" stopColor="#10141d" />
          <stop offset=".63" stopColor="#1c2638" />
          <stop offset=".84" stopColor="#463944" />
          <stop offset="1" stopColor="#916750" />
        </linearGradient>
        {/* Match the daylight at the top and both sides of the original square. */}
        <linearGradient id="bay-day" x2="0" y2="1">
          <stop stopColor="#121925" />
          <stop offset=".18" stopColor="#1c2c47" />
          <stop offset=".295" stopColor="#43699e" />
          <stop offset=".37" stopColor="#679ed4" />
          <stop offset=".418" stopColor="#78b6ec" />
          <stop offset=".45" stopColor="#7abef6" />
          <stop offset=".64" stopColor="#8cc9f9" />
          <stop offset=".84" stopColor="#a4d3f6" />
          <stop offset="1" stopColor="#e1cbc0" />
        </linearGradient>
        <filter id="bay-haze" x="-30%" y="-50%" width="160%" height="200%">
          <feGaussianBlur stdDeviation="65 52" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 .04 .19 .43 .78 1 1 1" />
          </feComponentTransfer>
        </filter>
        <mask id="bay-daylight" maskUnits="userSpaceOnUse" x="600" y="0" width="900" height="390">
          <path filter="url(#bay-haze)" fill="white"
            d="M900 255 Q925 196 938 106 Q1210 40 1444 103 L1420 412 978 367Z" />
        </mask>
      </defs>
      <path d="M600 0H1500V454H600Z" fill="url(#bay-night)" />
      <path className="bay-sunset" d="M600 0H1500V454H600Z" fill="url(#bay-sunset)" />
      <path d="M600 0H1500V390H600Z" fill="url(#bay-day)" mask="url(#bay-daylight)" />
    </>
  );
}

function SanFrancisco() {
  return (
    <g strokeLinejoin="round" strokeWidth="1.25" stroke="#96a7bb" fill="#111722">
      <defs>
        <pattern id="bay-windows" patternUnits="userSpaceOnUse" width="35" height="25">
          <path d="M0 3H35M0 10H35M0 17H35" stroke="#a7c7de" strokeDasharray="2 5" opacity=".25" strokeWidth="2" />
          <path d="M0 3h2M21 3h9M7 10h2M28 10h2M0 17h2M14 17h9" stroke="#ffd598" strokeDasharray="2 5" strokeWidth="2.5" />
        </pattern>
        <path id="bay-blocks" d="M665 454V426H683V412H700V402H722V410H735V420H756V403H768V454Z
          M827 454V415H841V429H861V415H874V403H889V417H903V405H921V429H945V401H966V421H980V454Z" />
      </defs>

      <path d="M630 400Q702 344 756 377T873 368Q938 348 982 372L1031 338V454H630Z"
        fill="#313443" stroke="#6c6e7e" />

      {/* Telegraph Hill and Coit Tower. */}
      <path d="M722 386L723 351 720 345V339H736V345L733 351 734 386Z" stroke="#e1cbab" />
      <path d="M724 342v4m4-4v4m4-4v4M727 351V380M731 351V380" stroke="#d7b483" />
      <path d="M625 429Q667 412 702 392T758 390L810 418V454H625Z" stroke="#586d83" />

      {/* The downtown skyline sits behind the two landmark towers. */}
      <path d="M788 454V405H812V384H831V401H851V388H879V395H892V380H898V375H913V397H932V380H965V367H976V383H1007V454Z"
        stroke="#65788d" />
      <path d="M846 433L860 347 874 433ZM851 400V382H855M865 382H869V400" stroke="#dcccb4" />
      <path d="M860 356V427L849 414M860 427L871 414" fill="none" stroke="#788597" />
      <path d="M927 435Q927 340 934 340Q940 337 946 340Q953 340 953 435Z" />
      <path d="M933 344H947M933 348H947M936 353V424M944 353V424" stroke="#fae0b3" strokeDasharray="3 3" />
      {Array.from({ length: 11 }, (_, i) =>
        <path key={i} d={`M932 ${355 + i * 6}h16`} opacity=".45" />)}
      <use href="#bay-blocks" />
      <use className="bay-lights" href="#bay-blocks" fill="url(#bay-windows)" stroke="none" />
      <path d="M668 447H980M680 451H985M884 389H913M835 409H845M807 394H827"
        stroke="#ffc780" strokeDasharray="3 5 2 4 6 8" strokeWidth="1.7" />
      <defs>
        <linearGradient id="bay-headlands" gradientUnits="userSpaceOnUse" x1="948" x2="1470">
          <stop stopColor="#151d29" />
          <stop offset=".09" stopColor="#344557" />
          <stop offset=".82" stopColor="#756f70" />
          <stop offset="1" stopColor="#151d29" />
        </linearGradient>
      </defs>
      <g stroke="#75879b" fill="url(#bay-headlands)">
        <path d="M953 454L959 442 962 417 971 400 974 366 966 339 984 313H1010V454Z
          M1360 462V332L1390 331 1405 326 1416 327 1448 309 1467 305 1507 330V462Z" />
        <path d="M959 451L968 434 970 420 988 390 992 369M970 454L974 443 990 426 994 416
          M1382 412L1402 383 1413 341 1448 309M1394 461L1404 431 1422 413 1440 357 1467 305M1420 462L1444 425 1468 372 1502 346"
          fill="none" opacity=".64" />
        <path d="M977 416L995 392M980 393L992 365M983 451L994 437M1382 432L1407 402 1416 371M1389 451L1394 429 1407 416M1416 452L1440 413 1458 354M1436 456L1471 405"
          fill="none" opacity=".46" />
      </g>
    </g>
  );
}

function BayWater() {
  return (
    <g strokeLinecap="round" fill="none">
      <defs>
        <linearGradient id="bay-channel" gradientUnits="userSpaceOnUse" x1="650" x2="1500">
          <stop stopColor="#101621" />
          <stop offset=".31" stopColor="#162335" />
          <stop offset=".4" stopColor="#507388" />
          <stop offset=".86" stopColor="#4c7588" />
          <stop offset="1" stopColor="#121927" />
        </linearGradient>
      </defs>
      <path d="M634 454H1200V462H1500V566H634Z" fill="url(#bay-channel)" />
      <path d="M634 454H1031M1346 462H1510" stroke="#8ba5be" strokeWidth="1.3" />
      <g stroke="#81a4bd" strokeWidth="1.3">
        {Array.from({ length: 11 }, (_, i) => {
          const y = 465 + i * 8;
          const inset = i * 4 + (i * 17) % 23;
          return (
            <path key={i} opacity={.7 - i * .063}
              d={`M${1040 - inset} ${y}q-26 -4 -52 0${"t-52 0".repeat(7)}M${1338 + inset} ${y}q26 -4 52 0t52 0t52 0t52 0`}
              strokeDashoffset={i * 17}
              strokeDasharray={`${20 + i * 19 % 39} 18 10 9 28 20`} />
          );
        })}
      </g>
      {[728, 779, 825, 859, 898, 940].map((x, i) => (
        <g className="bay-lights" key={x} stroke={i === 1 || i === 2 ? "#e66647" : "#ffd18b"} strokeWidth="1.8">
          {Array.from({ length: 12 }, (_, j) =>
            <path key={j} d={`M${x - 6 + Math.sin(j * 4 + i) * 8} ${(i === 1 || i === 2 ? 470 : 459) + j * 5}h${4 + (i * 5 + j * 9) % 15}`}
              opacity={.78 - j * .06} />)}
        </g>
      ))}
    </g>
  );
}

export function GoldenGate() {
  return (
    <div className="bay">
      <div className="bay-panorama">
        <svg className="bay-paint" viewBox="0 0 1500 735" aria-hidden="true">
          <Sky />
          <SanFrancisco />
          <BayWater />
          <Bridge />
        </svg>
        <div className="bay-print" style={{ "--bay-texture": `url(${profile.photoUrl})` } as CSSProperties}>
          <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
            alt="Ankit Ojha in front of the Golden Gate Bridge" />
        </div>
      </div>
    </div>
  );
}
