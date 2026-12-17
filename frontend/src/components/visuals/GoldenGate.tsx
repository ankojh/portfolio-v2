import { profile } from "@/data/profile";
import { useSceneMotion } from "./sceneControl";
import "@/styles/goldenGate.css";

// The original photo occupies (992,176) to (1382,566). Where the two cables,
// road and shoreline leave either side of the print, they turn into ink lines.
function Bridge() {
  return (
    <g stroke="#e8aa79" fill="none" strokeLinejoin="round">
      <g strokeWidth="1.8">
        <path d="M497 222Q637 264 777 139Q879 181 992 244M498 207Q662 252 826 117Q909 148 992 207" />
        <path d="M1382 298Q1446 266 1510 174M1382 331Q1450 302 1510 216" />
      </g>
      <g strokeWidth="1" opacity=".75">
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

      <g fill="#211914" strokeWidth="1.6">
        {[0, 39, 80, 121, 183, 244, 303].map((y, i) =>
          <path key={y} d={`M777 ${139 + y}l49 ${-22 + 3 * i}v9l-49 ${22 - 3 * i}Z`} />)}
        <path d="M779 337 824 380M824 334 779 382M780 393 824 440M824 390 780 442" />
        <path d="M771 137L782 133 786 452H766ZM820 117L831 113 836 452H815Z" />
        <path d="M775 138 772 449M824 117 823 449" strokeWidth="3" opacity=".6" />
        <path d="M756 447H846V465H756ZM765 441H838V447H765Z" />
        <path d="M758 453H844M758 457H844" opacity=".45" />
        <g fill="#ffd299" stroke="none">
          <circle cx="776" cy="127" r="3" /><circle cx="825" cy="107" r="3" />
        </g>
      </g>

      <g transform="translate(992 301) skewY(8.53)">
        <path d="M-650 0H0V27H-650Z" fill="#171310" strokeWidth="2" />
        <path d="M-650 5H0M-650 22H0" />
        {Array.from({ length: 18 }, (_, i) =>
          <path key={i} d={`M${-24 * i} 5l-12 17-12-17`} strokeWidth="1.25" />)}
        <path className="bay-traffic" d="M-478 -4H-4" stroke="#ffdfa8" strokeDasharray="2 31 4 60" strokeWidth="3" strokeLinecap="round" />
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

      {/* A paper plane traces a loop over the top edge. */}
      <g className="bay-plane" stroke="#f8d2a2" fill="none" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M922 145C991 69 1130 195 1165 116C1183 68 1095 115 1164 143Q1223 166 1279 115" strokeDasharray="5 6" opacity=".72" />
        <path d="M1283 105 1344 81 1317 131 1308 114 1295 121 1298 110Z" fill="#201a15" />
        <path d="M1295 121 1301 109 1344 81 1308 114M1283 105 1298 110 1344 81" />
        <path d="M1308 114 1344 81 1317 131Z" fill="url(#bay-etch)" />
      </g>

      {/* The setting sun becomes a ringed planet. */}
      <g transform="translate(898 374)" stroke="#ffca8b" fill="none">
        <circle r="43" fill="#ffcb8e" />
        <path d="M-42 9Q8 26 41 -14A43 43 0 0 1 -42 9" fill="#211711" stroke="none" />
        <circle r="43" fill="url(#bay-etch)" strokeWidth="2" />
        <g transform="rotate(-19)">
          <path d="M-41 -10C-113 -5 -69 18 20 11S64 -9 42 -10" strokeWidth="2.5" />
          <path d="M-42 -5C-84 -2 -55 10 18 7S53 -4 43 -6" />
        </g>
      </g>
    </>
  );
}

function Shore() {
  return (
    <g fill="none" strokeLinecap="round">
      <g stroke="#b69474" strokeWidth="1.35">
        <path d="M1382 333L1411 337 1444 320 1510 351" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} opacity={.85 - .1 * i}>
            <path transform={`translate(0 ${i * 6})`}
              d="M562 348Q621 301 690 359T777 385M1382 395Q1434 357 1512 421" />
            <path d={`M777 ${385 + i * 6}Q${873 - i * 8} ${428 + i * 4} ${882 - i * 9} 454M${892 + i * 14} 454Q${961 + i * 3} ${425 + i * 2} 992 ${346 + i * 10}`} />
          </g>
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
