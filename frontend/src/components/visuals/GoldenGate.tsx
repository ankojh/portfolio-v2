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
          <stop offset=".48" stopColor="#171927" stopOpacity=".94" />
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
      {/* Carry the measured cable slopes through the feathered margins.
          At x=992 the cable heights are 207.5 and 244, at x=1382 they are 298 and 317. */}
      <g strokeWidth="1.8" stroke="url(#bay-cable)">
        <path d="M497 222Q637 264 777 139Q884 174 992 244Q1025 266 1058 283
          M498 207Q662 252 826 117Q909 143 992 207.5Q1025 233 1058 256" />
        <path d="M1318 331Q1350 319.5 1382 298Q1446 255 1510 174
          M1318 342Q1350 333 1382 317Q1446 285 1510 216" strokeWidth="1.45" />
      </g>
      <g strokeWidth="1.1" stroke="url(#bay-cable)" opacity=".55">
        {/* Sample the same quadratic curves for the vertical suspenders. */}
        {Array.from({ length: 19 }, (_, i) => {
          const t = (i + 1) / 20;
          const x = 777 - 280 * t;
          return <path key={i} d={`M${x} ${139 + 250 * t - 167 * t * t}V${301 - (992 - x) * .15}`} />;
        })}
        {Array.from({ length: 11 }, (_, i) => {
          const t = (i + 1) / 12;
          const x = 826 + 166 * t;
          return <path key={i} d={`M${x} ${117 + 52 * t + 38.5 * t * t}V${301 + (x - 992) * .15}`} />;
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const t = (i + 1) / 9;
          return <path key={i} d={`M${1382 + 128 * t} ${298 - 86 * t - 38 * t * t}V${365 + 25 * t}`} />;
        })}
        {[2, 15, 29, 42, 55].map(dx => (
          <path key={dx} opacity=".75" d={`M${992 + dx} ${207.5 + dx * .77}V${301 + dx * .15}
            M${1382 - dx} ${298 + dx * .67 - dx * dx * .00245}V${365 - dx * .19}`} />
        ))}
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
        <path d="M-650 0H125V24L0 27H-650Z" fill="#171518" strokeWidth="2" />
        <path d="M-650 5H125V22H-650Z" fill="url(#bay-truss)" />
        <path d="M-650 0H125M-650 22H125" stroke="#dd563c" />
        <path d="M-650 26H0L125 23" stroke="#15151a" strokeWidth="4" />
        <path d="M-650 -2H-30L0 0" stroke="#87392e" strokeDasharray="1 3" strokeWidth="4" />
        {Array.from({ length: 8 }, (_, i) =>
          <g key={i} transform={`translate(${-20 - 44 * i} 0)`}>
            <path d="M0 0V-10L4 -12" strokeWidth="1.4" />
            <circle cx="5" cy="-12" r="8" fill="url(#bay-lamp)" stroke="none" />
            <path d="M4 -12h2" stroke="#ffca84" strokeWidth="2" strokeLinecap="round" />
          </g>)}
        <path d="M-89 -4H-30L0 -1H64V26L0 28H-89Z" fill="url(#bay-steel)" stroke="none" />
      </g>
      <g transform="translate(1382 365) skewY(11) scale(.72)">
        <path d="M-150 0H180V27H-150Z" fill="#171518" strokeWidth="2" />
        <path d="M-150 5H180V22H-150Z" fill="url(#bay-truss)" />
        <path d="M-150 0H180M-150 22H180" stroke="#dd563c" />
        <path d="M-150 26H180" stroke="#15151a" strokeWidth="4" />
        <path transform="scale(-1 1)" d="M-98 -2H90V29H-98Z" fill="url(#bay-steel)" stroke="none" />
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
        {/* Daylight comes from the right edge. Night falls over the city to the left. */}
        <linearGradient id="bay-day" gradientUnits="userSpaceOnUse" x2="0" y2="390">
          <stop stopColor="#0f0e0d" stopOpacity="0" />
          <stop offset=".16" stopColor="#172235" stopOpacity=".76" />
          <stop offset=".25" stopColor="#294568" />
          <stop offset=".35" stopColor="#507fa9" />
          <stop offset=".45" stopColor="#75aee0" />
          <stop offset=".55" stopColor="#81c2f6" />
          <stop offset=".66" stopColor="#8ecafa" />
          <stop offset=".84" stopColor="#a4d3f6" />
          <stop offset="1" stopColor="#e1cbc0" />
        </linearGradient>
        <linearGradient id="bay-twilight" gradientUnits="userSpaceOnUse" x1="675" y1="335" x2="1075" y2="160">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".23" stopColor="white" stopOpacity=".09" />
          <stop offset=".53" stopColor="white" stopOpacity=".5" />
          <stop offset=".84" stopColor="white" stopOpacity=".92" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
        <mask id="bay-daylight">
          <path fill="url(#bay-twilight)" d="M600 0H1500V390H600Z" />
        </mask>
        <filter id="bay-mist" x="-15%" y="-30%" width="130%" height="160%">
          <feGaussianBlur stdDeviation="12 5" />
        </filter>
      </defs>
      <path d="M600 0H1500V454H600Z" fill="url(#bay-night)" />
      <path className="bay-sunset" d="M600 0H1500V454H600Z" fill="url(#bay-sunset)" />
      <path d="M600 0H1500V390H600Z" fill="url(#bay-day)" mask="url(#bay-daylight)" />
      <g filter="url(#bay-mist)" fill="#ffd6be">
        <path opacity=".17" d="M610 313Q702 274 750 282T842 281L973 268 861 301 722 304Z" />
        <path opacity=".11" d="M658 247L758 229 819 233 953 213 901 229 773 243Z" />
        <path opacity=".1" d="M766 191L876 180 914 169 1037 165 889 187Z" />
      </g>
    </>
  );
}

function SanFrancisco() {
  return (
    <g strokeLinejoin="round" strokeWidth=".8" fill="#141d2c">
      <defs>
        <linearGradient id="bay-glass">
          <stop stopColor="#3b5068" />
          <stop offset=".32" stopColor="#27364d" />
          <stop offset=".74" stopColor="#111928" />
          <stop offset="1" stopColor="#39465b" />
        </linearGradient>
        <linearGradient id="bay-crown" x2="0" y2="1">
          <stop stopColor="#ffe4ba" />
          <stop offset=".55" stopColor="#a8cbe2" />
          <stop offset="1" stopColor="#405271" />
        </linearGradient>
        <pattern id="bay-windows" patternUnits="userSpaceOnUse" width="43" height="29">
          <path d="M0 2H43M0 6H43M0 10H43M0 14H43M0 18H43M0 22H43M0 26H43"
            stroke="#aac8d8" strokeDasharray="1.6 2.5" opacity=".38" strokeWidth="1.4" />
          <path d="M2 2h9m12 0h4M6 6h6m19 0h10M15 10h11M1 14h7m12 0h2m6 0h8M12 18h3m23 0h4M6 22h2m13 0h12M4 26h11m12 0h4"
            stroke="#ffe1ac" strokeDasharray="2 2" strokeWidth="1.45" />
        </pattern>
        <path id="bay-downtown" d="M787 448V396H798V379H806V375H818V389H826V370H833V367H842V400H857V386H868V377H883V358H887V355H902V368H912V364H918V384H946V371H954V365H963V389H983V448Z" />
        <path id="bay-waterfront" d="M643 452V416H662V403H673V407H680V396H695V392H702V401H710V389H719V393H727V397H736V405H748V410H760V430H782V418H799V409H817V418H829V396H842V419H850V421H866V413H874V395H887V401H895V418H908V405H919V400H930V426H948V411H967V452Z" />
      </defs>

      {/* Distant ridges, then the stepped neighborhoods below Telegraph Hill. */}
      <path d="M623 385L688 368 702 368 724 362 743 366 775 362 798 369 836 349 861 353 890 343 917 350 945 345 990 348V449H623Z" fill="#394052" />
      <path d="M650 378L683 371 705 376 712 373 747 380 779 376 803 387 828 375 854 380 885 360 902 366 942 357 984 366V440H650Z" fill="#252e40" />
      <path d="M685 385L713 380 764 390M800 376L846 362M874 357L903 352M924 365L966 356" stroke="#efba88" strokeDasharray="1 4 2 3 1 7" fill="none" opacity=".75" />
      <path d="M724 381L725 347 723 342V337H735V342L733 347 734 381Z" fill="#ad9376" stroke="#faddac" />
      <path d="M726 339v4m3-4v4m3-4v4M731 347v30M728 347v30" stroke="#403c3d" strokeWidth="1.5" />
      <path d="M630 419L673 399 692 383 707 381 712 375 721 376 727 372 742 376 747 380 759 382 781 403 801 430V453H630Z" fill="#111d27" />
      <path d="M675 404L708 386 728 384 767 404M704 404L728 391 751 400" fill="none" stroke="#c6a37c" strokeDasharray="2 4 5 3" strokeWidth="2" />

      <use href="#bay-downtown" fill="#243147" stroke="#8693a2" />
      <use href="#bay-downtown" fill="url(#bay-windows)" opacity=".58" />
      <path d="M883 358H902V402H883Z" fill="#432f32" />
      <path d="M885 358V399M889 358V399M893 358V399M897 358V399M901 358V399" stroke="#b79077" strokeDasharray="5 2 8 1" />
      <path d="M903 415V374L919 363V417ZM903 374L919 395 903 415M919 363L903 386 919 410" fill="url(#bay-glass)" stroke="#91a6ba" />

      {/* Transamerica Pyramid, with its two elevator wings, and Salesforce Tower. */}
      <path d="M843 430L859 339 874 430Z" fill="#b9a890" stroke="#ffe1af" />
      <path d="M859 347L873 430H859Z" fill="#39465b" />
      <path d="M846 408L859 347 871 408M848 394V378H852M866 378H870V394" stroke="#ffe6c0" fill="none" />
      <path d="M850 402L856 365M855 417L858 366M864 412L861 367" stroke="#222f41" strokeDasharray="1 3" strokeWidth="2.3" />
      <path d="M925 438Q925 340 931 332Q940 328 949 332Q955 340 955 438Z" fill="url(#bay-glass)" stroke="#99afc6" />
      <path d="M929 347Q930 335 932 332Q940 329 948 332L951 347Q940 344 929 347Z" fill="url(#bay-crown)" />
      {Array.from({ length: 21 }, (_, i) => {
        const inset = Math.max(1, 5 - i * .5);
        return <path key={i} d={`M${925 + inset} ${337 + i * 4}q${15 - inset} -3 ${30 - 2 * inset} 0`}
          fill="none" stroke={i % 4 ? "#adc3d6" : "#ffe5bb"} strokeDasharray={i % 3 ? "3 1 1 2 6 2" : "6 6 2 1"} opacity=".72" />;
      })}

      <use href="#bay-waterfront" stroke="#647689" />
      <use className="bay-lights" href="#bay-waterfront" fill="url(#bay-windows)" />
      <path d="M656 449V436H681V424H703V433H724V419H737V426H750V444H829V431H846V439H873V425H883V433H901V428H913V440H936V431H949V421H969V454H656Z" fill="#0d141e" />
      <g className="bay-lights" fill="none">
        <path d="M679 445H965M711 434H753M836 438H855M878 432H892M925 440H962" stroke="#abc1d0" strokeDasharray="2 3 1 5 3 4" strokeWidth="1.7" />
        <path d="M645 450H965M680 439H754M849 443H911M904 435H916M939 435H965" stroke="#ffcb86" strokeDasharray="4 2 1 3 2 4 6 4 2 2 2 3" strokeWidth="1.6" />
        {[706, 744, 847, 875, 901, 933, 949].map(x =>
          <circle key={x} cx={x} cy="449" r="8" fill="url(#bay-lamp)" opacity=".75" />)}
      </g>
    </g>
  );
}

function Headlands() {
  return (
    <g strokeLinejoin="round">
      <defs>
        <linearGradient id="bay-headlands" gradientUnits="userSpaceOnUse" x1="948" x2="1470">
          <stop stopColor="#151d29" />
          <stop offset=".09" stopColor="#344557" />
          <stop offset=".82" stopColor="#756f70" />
          <stop offset="1" stopColor="#151d29" />
        </linearGradient>
      </defs>
      <g stroke="#627487" fill="url(#bay-headlands)">
        <path d="M953 454L957 442 961 437 962 417 971 400 974 381 980 369 982 354 990 344 998 319 1062 298V454Z
          M1314 462V336L1390 331 1405 326 1416 327 1448 309 1467 305 1507 330V462Z" />
        <path fill="#111b2a" opacity=".44" stroke="none"
          d="M961 439L971 408 989 389 1015 342 1039 336 1003 367 996 391 985 394Z
            M978 454L986 435 1016 405 1008 422 997 428 994 450Z
            M1355 462L1388 405 1408 385 1379 430 1374 462Z
            M1399 461L1433 403 1441 361 1467 305 1454 369 1438 398 1432 424Z" />
        <path fill="#c4b6a6" opacity=".2" stroke="none"
          d="M979 386L985 358 1006 338 994 360 1012 350 992 370Z
            M964 451L987 417 981 434Z M1373 450L1393 406 1405 398 1382 432Z
            M1407 362L1418 327 1447 310 1421 338Z M1424 460L1463 384 1444 430Z" />
        <path d="M959 451L968 434 970 420 988 390 992 369 1013 349M970 454L974 443 990 426 994 416 1024 392
          M1382 412L1402 383 1413 341 1448 309M1394 461L1404 431 1422 413 1440 357 1467 305M1420 462L1444 425 1468 372 1502 346"
          fill="none" opacity=".64" />
        <path d="M977 416L995 392 1002 374 1019 368M980 393L992 365M983 451L994 437 995 431 1014 416M1382 432L1407 402 1416 371M1389 451L1394 429 1407 416M1416 452L1440 413 1458 354M1436 456L1471 405"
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
        <g className="bay-lights" key={x} stroke={i === 1 || i === 2 ? "#e66647" : "#ffd18b"} strokeWidth="1.35">
          {Array.from({ length: 20 }, (_, j) =>
            <path key={j} d={`M${x - 6 + Math.sin(j * 4 + i) * 8} ${(i === 1 || i === 2 ? 470 : 459) + j * 3.3}h${1 + (i * 5 + j * 9) % 15}`}
              opacity={.7 - j * .034} />)}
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
          <Headlands />
          <BayWater />
          <Bridge />
        </svg>
        <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
          alt="Ankit Ojha in front of the Golden Gate Bridge" />
      </div>
    </div>
  );
}
