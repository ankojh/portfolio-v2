import { profile } from "@/data/profile";
import { useSceneMotion } from "./sceneControl";
import "@/styles/goldenGate.css";

// The original photo occupies (992,176) to (1382,566). Where the two cables,
// road and shoreline leave either side of the print, they turn into ink lines.
function Bridge() {
  return (
    <g stroke="#c0362c" fill="none" strokeLinejoin="round">
      <g strokeWidth="2.8">
        <path d="M497 222Q637 264 777 139Q879 181 992 244M498 207Q662 252 826 117Q909 148 992 207" />
        <path d="M1382 298Q1446 266 1510 174M1382 331Q1450 302 1510 216" />
      </g>
      <g strokeWidth="1.1" stroke="#d25c43" opacity=".8">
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
      <g fill="#c0362c" stroke="#ef704b" strokeWidth="1">
        {[139, 166, 199, 239, 285, 339, 398].map((y, i) =>
          <g key={y} transform={`translate(777 ${y}) skewY(${-24 + i * 4})`}>
            <rect width="49" height="9" />
            <path d="M6 7H43" stroke="#7b211c" strokeWidth="3" />
          </g>)}
        <path d="M771 137L782 133 786 442H766ZM820 117L831 113 836 442H815Z" />
        <path d="M775 138 772 441M824 117 822 441" stroke="#812620" strokeWidth="4" />
        <path d="M779 136 780 441M828 116 830 441" />
        <path d="M756 447H846V465H756ZM765 441H838V447H765Z" stroke="#90857b" fill="#292626" />
        <path d="M757 452H845M757 456H845" stroke="#90857b" opacity=".5" />
        <g fill="#ff8060" stroke="none">
          <circle cx="776" cy="129" r="2.5" /><circle cx="825" cy="109" r="2.5" />
        </g>
      </g>

      <g transform="translate(992 301) skewY(8.53)">
        <path d="M-650 0H0V27H-650Z" fill="#241515" strokeWidth="3" />
        <path d="M-650 5H0M-650 22H0" stroke="#de593a" />
        {Array.from({ length: 18 }, (_, i) =>
          <path key={i} d={`M${-24 * i} 5l-12 17-12-17`} strokeWidth="1.8" />)}
        {Array.from({ length: 8 }, (_, i) =>
          <g key={i} transform={`translate(${-20 - 44 * i} 0)`}>
            <path d="M0 0V-10L4 -12" strokeWidth="1.4" />
            <path d="M4 -12h2" stroke="#ffca84" strokeWidth="2" strokeLinecap="round" />
          </g>)}
      </g>
      <g transform="translate(1382 365) skewY(11)">
        <path d="M0 0H150V19H0ZM0 4H150M0 15H150" fill="#171310" strokeWidth="1.6" />
        <path d="M0 4l9 11 9-11 9 11 9-11 9 11 9-11 9 11 9-11 9 11 9-11 9 11 9-11 9 11 9-11" />
      </g>
    </g>
  );
}

function Sky() {
  return (
    <>
      <defs>
        <path id="bay-star" d="M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10" />
        <pattern id="bay-etch" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(35)">
          <path d="M0 0V5" stroke="#f8b47c" strokeWidth="2" />
        </pattern>
      </defs>
      <g fill="#fde2b4">
        {[[726,101],[900,105],[1028,96],[1375,141],[1446,203],[730,309],[1416,317],[962,259]].map(
          ([x,y], i) => <use key={i} href="#bay-star" transform={`translate(${x} ${y}) scale(${i % 2 ? .63 : 1})`} />)}
        {Array.from({ length: 48 }, (_, i) =>
          <circle key={i} cx={641 + i * 337 % 855} cy={89 + i * 83 % 198} r={i % 3 ? 1 : 1.7} opacity=".58" />)}
      </g>

      <g stroke="#f8d2a2" fill="none" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M922 145C991 69 1130 195 1165 116C1183 68 1095 115 1164 143Q1223 166 1279 115" strokeDasharray="5 6" opacity=".72" />
        <path d="M1283 105 1344 81 1317 131 1308 114 1295 121 1298 110Z" fill="#201a15" />
        <path d="M1295 121 1301 109 1344 81 1308 114M1283 105 1298 110 1344 81" />
        <path d="M1308 114 1344 81 1317 131Z" fill="url(#bay-etch)" />
      </g>

      <g transform="translate(898 374)">
        <circle r="36" fill="#ffcd90" />
        <circle r="36" fill="url(#bay-etch)" />
      </g>
    </>
  );
}

function SanFrancisco() {
  return (
    <g stroke="#b7c2c6" strokeWidth="1.3" fill="#19202a" strokeLinejoin="round">
      {/* Coit Tower above Telegraph Hill. */}
      <path d="M722 388L723 351 720 345V339H736V345L733 351 734 388Z" />
      <path d="M724 341v5m4 -5v5m4 -5v5M727 351V383M731 351V383" />
      <path d="M626 419Q670 406 701 388T758 388L827 427 853 454H626Z" fill="#171a20" stroke="#808e99" />
      <path d="M681 423H693V408H708V401H718V391H732V398H750V410H761V417H817V454H681Z" />

      {/* Downtown as seen from the bay, framed by the bridge deck and water. */}
      <path d="M795 454V412H813V388H837V416H858V387H880V394H892V381H900V376H913V396H933V382H957V368H971V388H998V454Z"
        stroke="#718799" fill="#202732" />
      <g stroke="#dfd2bb" fill="#1b2029">
        {/* Transamerica Pyramid and its two projecting wings. */}
        <path d="M846 439L860 346 874 439ZM850 407V382H855M865 382H870V407" />
        <path d="M860 356V435L850 420M860 436 872 419" opacity=".7" />
        {/* The curved crown of Salesforce Tower. */}
        <path d="M927 435Q927 339 934 339Q940 337 946 339Q953 339 953 435Z" />
        <path d="M933 346H947M936 349L934 426M943 349L946 426" opacity=".55" />
        {Array.from({ length: 11 }, (_, i) =>
          <path key={i} d={`M932 ${354 + i * 6}h16`} opacity=".55" />)}
      </g>
      <path d="M817 454V417H842V430H868V410H879V404H889V426H903V401H918V416H944V396H961V407H979V422H996V454Z"
        stroke="#9ea8ac" />
      <path d="M828 436H992M836 445H992M694 432H765M703 441H765" stroke="#ffce89" strokeDasharray="3 5 2 4 5 9" />
      <path d="M874 415H886M874 422H886M907 408H914M907 415H914M948 403H957M948 410H957M948 417H957"
        stroke="#f1c58c" strokeDasharray="2 3" />
    </g>
  );
}

function Shore() {
  return (
    <g fill="none" strokeLinecap="round">
      <SanFrancisco />
      <g stroke="#b69474" strokeWidth="1.35">
        <path d="M1382 333L1411 337 1444 320 1510 351" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} opacity={.85 - .1 * i} transform={`translate(0 ${i * 6})`}
            d="M1382 395Q1434 357 1512 421" />
        ))}
      </g>
      <g stroke="#83b9cf" strokeWidth="1.4">
        <path d="M446 454H993M1382 462H1510" />
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} opacity={.8 - i * .042}
            d={`M${465 + i * 7} ${470 + i * 11}q36 -7 72 0${"t72 0".repeat(14)}`}
            strokeDasharray={`${50 + i * 19 % 64} 14 31 21`} />
        ))}
      </g>
      <g className="bay-glints" stroke="#ffc982">
        {Array.from({ length: 19 }, (_, i) =>
          <path key={i} opacity={1 - i * .044} strokeWidth={i % 3 ? 2 : 3}
            d={`M${870 + 21 * Math.sin(i * 7)} ${458 + i * 7}h${12 + i * 23 % 52}`} />)}
      </g>
    </g>
  );
}

export function GoldenGate() {
  const { element, alive } = useSceneMotion();
  return (
    <div ref={element} className="bay" data-playing={alive}>
      <div className="bay-panorama">
        <svg className="bay-paint" viewBox="0 0 1500 735" aria-hidden="true">
          <Sky />
          <Shore />
          <Bridge />
        </svg>
        <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
          alt="Ankit Ojha in front of the Golden Gate Bridge" />
      </div>
    </div>
  );
}
