import { profile } from "@/data/profile";
import "@/styles/goldenGate.css";

// The photo occupies (992,176) to (1382,566). Continue the scene under its
// feathered edges so cables, roadway and shoreline stay solid through the blend.
function Bridge() {
  return (
    <g stroke="#c0362c" fill="none" strokeLinejoin="round">
      <defs>
        <radialGradient id="bay-lamp">
          <stop stopColor="#ffbf68" stopOpacity=".72" />
          <stop offset="1" stopColor="#ff9b42" stopOpacity="0" />
        </radialGradient>
        <pattern id="bay-truss" width="22" height="17" patternUnits="userSpaceOnUse" y="5">
          <path d="M0 0L11 17 22 0M0 17 11 0 22 17" stroke="#b64b36" strokeWidth="1.05" />
          <path d="M11 0V17" stroke="#5b2826" strokeWidth="1.8" />
        </pattern>
      </defs>
      <g strokeWidth="2" stroke="#e86747">
        <path d="M497 222Q637 264 777 139Q879 181 992 244Q1046 280 1108 310M498 207Q662 252 826 117Q909 148 992 207Q1058 255 1120 294" />
        <path d="M1296 334Q1337 328 1382 298Q1446 266 1510 174M1302 349Q1344 346 1382 331Q1450 302 1510 216" />
      </g>
      <g strokeWidth="1.1" stroke="#cf674c" opacity=".68">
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
        <path d="M-650 -2H125" stroke="#87392e" strokeDasharray="1 3" strokeWidth="4" />
        {Array.from({ length: 8 }, (_, i) =>
          <g key={i} transform={`translate(${-20 - 44 * i} 0)`}>
            <path d="M0 0V-10L4 -12" strokeWidth="1.4" />
            <circle cx="5" cy="-12" r="8" fill="url(#bay-lamp)" stroke="none" />
            <path d="M4 -12h2" stroke="#ffca84" strokeWidth="2" strokeLinecap="round" />
          </g>)}
      </g>
      <g transform="translate(1382 365) skewY(11) scale(.72)">
        <path d="M-150 0H180V27H-150Z" fill="#171518" strokeWidth="2" />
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
        <radialGradient id="bay-night">
          <stop stopColor="#263c57" />
          <stop offset=".56" stopColor="#152135" />
          <stop offset="1" stopColor="#121a2b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bay-moonlight">
          <stop stopColor="#fff0c9" stopOpacity=".35" />
          <stop offset=".42" stopColor="#a5c5fa" stopOpacity=".09" />
          <stop offset="1" stopColor="#769cd0" stopOpacity="0" />
        </radialGradient>
        <path id="bay-star" d="M0 -6Q.6 -.6 4.5 0Q.6 .6 0 6Q-.6 .6 -4.5 0Q-.6 -.6 0 -6" />
      </defs>
      <ellipse cx="1120" cy="304" rx="529" ry="261" fill="url(#bay-night)" />
      <g fill="#e6e5d8">
        {Array.from({ length: 102 }, (_, i) => (
          <circle key={i} cx={676 + i * 311 % 802} cy={87 + (i * i * 43 + 13 * i) % 215}
            opacity={.32 + (i % 5) * .11} r={i % 5 === 0 ? 1.35 : .76} />
        ))}
        <use href="#bay-star" x="723" y="133" />
        <use href="#bay-star" x="1064" y="152" />
        <use href="#bay-star" x="1338" y="114" />
        <use href="#bay-star" x="1432" y="196" />
      </g>
      <g transform="translate(958 132)">
        <circle r="95" fill="url(#bay-moonlight)" />
        <path d="M4 -25A25 25 0 1 0 25 5A22 22 0 0 1 4 -25Z" fill="#fbe7bc" />
      </g>
      <path d="M686 221H750M831 226H914M852 233H955M1227 164H1368M1304 157H1417M1382 274H1422"
        stroke="#7995b3" strokeWidth=".9" opacity=".44" />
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
      <use href="#bay-blocks" fill="url(#bay-windows)" />
      <path d="M668 447H980M680 451H985M884 389H913M835 409H845M807 394H827"
        stroke="#ffc780" strokeDasharray="3 5 2 4 6 8" strokeWidth="1.7" />
      <g stroke="#75879b">
        <path d="M953 454Q978 429 993 385L1021 317 1062 291 1113 282V454ZM1290 462V336L1383 332 1413 334 1454 317 1507 352V462Z" />
        <path d="M970 454L1004 401 1010 376 1040 330M995 454L1030 419 1044 376M1353 461L1405 391 1421 349 1454 317M1396 461L1426 420 1468 369"
          fill="none" opacity=".58" />
        <path d="M977 436L998 387M979 448L1010 406M1377 453L1407 416 1422 388M1387 453L1407 428M1416 452L1440 421 1478 385"
          fill="none" opacity=".38" />
      </g>
    </g>
  );
}

function BayWater() {
  return (
    <g strokeLinecap="round" fill="none">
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
        <g key={x} stroke={i === 1 || i === 2 ? "#e66647" : "#ffd18b"} strokeWidth="1.8">
          {Array.from({ length: 12 }, (_, j) =>
            <path key={j} d={`M${x - 6 + Math.sin(j * 4 + i) * 8} ${(i === 1 || i === 2 ? 470 : 459) + j * 5}h${4 + (i * 5 + j * 9) % 15}`}
              opacity={.78 - j * .06} />)}
        </g>
      ))}
      <g transform="translate(1423 501)" stroke="#d9c6a8" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M0 -38V0M-2 -33L-3 -7H-16Q-7 -19 -2 -33ZM2 -29L14 -7H2ZM-19 -4H17L11 1H-13Z" fill="#141b23" />
        <path d="M-10 6H8M-2 11H5" opacity=".4" />
      </g>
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
        <div className="bay-print">
          <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
            alt="Ankit Ojha in front of the Golden Gate Bridge" />
        </div>
      </div>
    </div>
  );
}
