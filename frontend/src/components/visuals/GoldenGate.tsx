import { profile } from "@/data/profile";
import "@/styles/goldenGate.css";

// The two cable saddles are at different depths. Each curve passes through the
// matching cable in the photo, including the narrow band under the feathered edge.
function Suspension() {
  return (
    <g fill="none" stroke="url(#gate-cable)">
      <path opacity=".78" strokeWidth="1.55" d="M577 227Q677 211 777 132Q884 173 992 244Q1025 266 1058 283
        M1318 342Q1350 333 1382 317Q1446 285 1510 216" />
      <path strokeWidth="1.95" d="M578 219Q702 214 826 117Q909 143 992 207.5Q1025 233 1058 256
        M1318 331Q1350 319.5 1382 298Q1446 255 1510 174" />
      <g opacity=".62" strokeWidth=".9">
        {Array.from({ length: 16 }, (_, i) => {
          const t = (i + 1) / 17;
          const x = 826 - 248 * t;
          return <path key={x} d={`M${x} ${117 + 194 * t - 92 * t * t}V${301 + (x - 992) * .15}`} />;
        })}
        {Array.from({ length: 11 }, (_, i) => {
          const t = (i + 1) / 12;
          const x = 826 + 166 * t;
          return <path key={x} d={`M${x} ${117 + 52 * t + 38.5 * t * t}V${301 + (x - 992) * .15}`} />;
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
    </g>
  );
}

function TowerLeg({ near = false }: { near?: boolean }) {
  return (
    <g transform={near ? "translate(826 117) scale(1 1.067)" : "translate(777 132) scale(.88 .99)"}>
      {/* The south-facing edge catches the last light, the fluted side stays in shade. */}
      <path fill="url(#gate-orange)" d="M-5 0L3 -2 8 275 6 278H-10Z" />
      <path fill="url(#gate-shadow)" d="M3 -2L8 0 13 273 6 278Z" />
      <path d="M-4 1L-8 275M-1 0L-3 275M2 0L3 275" stroke="#351b22" opacity=".58" strokeWidth="1.45" />
      <path d="M-5 1L-10 277M0 0L-1 275" stroke="#ec855d" opacity=".41" />
      <path d="M-6 1V-4L2 -6 8 -4V0L3 -2Z" fill="#903526" />
      <path d="M-6 -4L2 -6 8 -4" stroke="#df8256" fill="none" />
      <circle cx="1" cy="-7" r="1.45" fill="#ff9876" />
    </g>
  );
}

function Bridge() {
  return (
    <g strokeLinejoin="round">
      <defs>
        <linearGradient id="gate-cable" gradientUnits="userSpaceOnUse" x1="670" x2="1500">
          <stop stopColor="#522b2a" />
          <stop offset=".18" stopColor="#963427" />
          <stop offset=".40" stopColor="#20273a" />
          <stop offset=".86" stopColor="#394760" />
          <stop offset="1" stopColor="#473946" />
        </linearGradient>
        <linearGradient id="gate-orange" x2="0" y2="1">
          <stop stopColor="#d35835" />
          <stop offset=".46" stopColor="#a83321" />
          <stop offset=".61" stopColor="#8b3227" />
          <stop offset=".67" stopColor="#472027" />
          <stop offset="1" stopColor="#722e29" />
        </linearGradient>
        <linearGradient id="gate-shadow" x2="0" y2="1">
          <stop stopColor="#732820" />
          <stop offset=".57" stopColor="#431e21" />
          <stop offset="1" stopColor="#251d26" />
        </linearGradient>
        <linearGradient id="gate-deck">
          <stop stopColor="#281e24" />
          <stop offset=".54" stopColor="#211c25" />
          <stop offset="1" stopColor="#141d2b" />
        </linearGradient>
        <linearGradient id="gate-beam" x2="0" y2="1">
          <stop stopColor="#b8482d" />
          <stop offset="1" stopColor="#702822" />
        </linearGradient>
        <pattern id="gate-truss" width="18" height="13" patternUnits="userSpaceOnUse">
          <path d="M0 0L9 13 18 0M0 13L9 0 18 13" stroke="#864639" fill="none" strokeWidth="1.6" />
        </pattern>
        <radialGradient id="bay-lamp">
          <stop stopColor="#ffcb83" stopOpacity=".48" />
          <stop offset="1" stopColor="#ff9b42" stopOpacity="0" />
        </radialGradient>
      </defs>

      <Suspension />
      <TowerLeg />
      {/* Crossbeams recede toward the far leg. */}
      {[132, 155, 183, 217, 258, 318, 372].map((y, i) => (
        <g key={y} transform={`translate(777 ${y}) skewY(${-17 + i * 3.75})`}>
          <path d="M0 0H49V7H0Z" fill="url(#gate-beam)" />
          <path d="M0 7H49L44 10H0Z" fill="#381e24" />
          <path d="M4 1H46" stroke="#d2603b" opacity=".7" />
          <path d="M5 4H46" stroke="#5a2221" strokeWidth="2.6" strokeDasharray="1 2.5" />
        </g>
      ))}

      {/* The roadway runs behind the near leg. Its leading edge meets the
          photographed deck at (992, 301) and (1382, 365). */}
      <path d="M580 239L1058 311V336L580 258Z" fill="url(#gate-deck)" />
      <g transform="translate(992 301) skewY(8.53)">
        <path d="M-410 3H53V17H-410Z" fill="url(#gate-truss)" opacity=".27" />
        <path d="M-410 1H56" stroke="#88392a" strokeWidth="3" />
        <path d="M-410 -1H56M-406 17L52 21" stroke="#342730" strokeWidth="2" />
        <path d="M-410 3H50" stroke="#f3b775" strokeWidth=".9" opacity=".58" strokeDasharray="4 8 2 6 1 14" />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`translate(${-25 - 34 * i} 0)`}>
            <path d="M0 0V-8L3 -9" fill="none" stroke="#432630" strokeWidth="1.2" />
            <circle cx="3" cy="-9" r="5" fill="url(#bay-lamp)" />
            <path d="M2 -9h2" stroke="#ffda91" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g transform="translate(1382 365) skewY(11)">
        <path d="M-64 0H130V20H-64Z" fill="#18212f" />
        <path d="M-64 2H130M-64 14H130" stroke="#3e3036" strokeWidth="2" />
        <path d="M-64 3H130V16H-64Z" fill="url(#gate-truss)" opacity=".17" />
        <path d="M-64 18H130" stroke="#101828" strokeWidth="3" />
      </g>
      <TowerLeg near />
      <path d="M763 416V405H790V416M811 417V409H842V418" fill="#40353a" />
      <path d="M754 414L775 412 848 417 842 427 756 425Z" fill="#262633" />
      <path d="M754 414L826 419 848 417 774 411Z" fill="#554e51" />
      <path d="M684 414Q726 405 768 411T913 415L911 429Q808 430 684 424Z"
        fill="#9db0c3" opacity=".16" filter="url(#bay-mist)" />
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
    <g transform="translate(841 419) scale(.94 .67) translate(-841 -454)" strokeLinejoin="round" strokeWidth=".6" fill="#141d2c" opacity=".81">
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
      <g stroke="#627487" fill="url(#bay-headlands)" strokeWidth=".6">
        <path d="M915 420L922 418 927 413 937 411 941 397 951 393 953 376 963 371 970 350 977 337 989 323 1012 312 1062 298
            V455L988 453 979 449 961 447 954 441 939 439 945 435 939 427 930 426 926 423 915 422Z
          M1314 462V336L1382 331 1390 331 1399 328 1405 326 1416 327 1430 319 1443 320 1458 317 1466 320 1474 322 1497 313 1507 314
            V455L1497 459 1482 458 1472 461 1447 459 1437 464 1425 460 1401 463Z" />
        <path fill="#111b2a" opacity=".44" stroke="none"
          d="M941 421L946 405 959 394 965 378 977 364 967 390 965 405Z
            M961 439L971 408 989 389 1015 342 1039 336 1003 367 996 391 985 394Z
            M979 449L986 435 1016 405 1008 422 997 428 994 450Z
            M1355 462L1388 405 1408 385 1379 430 1374 462Z
            M1399 461L1433 403 1441 361 1467 321 1454 369 1438 398 1432 424Z" />
        <path fill="#c4b6a6" opacity=".2" stroke="none"
          d="M979 386L985 358 1006 338 994 360 1012 350 992 370Z
            M966 447L987 417 981 434Z M1373 450L1393 406 1405 398 1382 432Z
            M1407 362L1418 327 1447 319 1421 338Z M1424 457L1463 384 1444 430Z" />
        <path d="M954 440L968 434 970 420 988 390 992 369 1013 349M973 447L974 443 990 426 994 416 1024 392
          M1382 412L1402 383 1413 341 1448 319M1394 461L1404 431 1422 413 1440 357 1467 321M1420 462L1444 425 1468 372 1502 346"
          fill="none" opacity=".64" />
        <path d="M977 416L995 392 1002 374 1019 368M980 393L992 365M983 448L994 437 995 431 1014 416M1382 432L1407 402 1416 371M1389 451L1394 429 1407 416M1416 452L1440 413 1458 354M1436 456L1471 405"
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
          <stop offset=".25" stopColor="#162539" />
          <stop offset=".42" stopColor="#507388" />
          <stop offset=".86" stopColor="#4c7588" />
          <stop offset="1" stopColor="#233449" />
        </linearGradient>
        <linearGradient id="bay-reflection" x2="0" y2="1">
          <stop stopColor="#ffc381" stopOpacity=".23" />
          <stop offset=".6" stopColor="#e79756" stopOpacity=".04" />
          <stop offset="1" stopColor="#de8641" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bay-haze" x2="0" y2="1">
          <stop stopColor="#8298ae" stopOpacity="0" />
          <stop offset=".46" stopColor="#8596aa" stopOpacity=".32" />
          <stop offset=".68" stopColor="#788b9d" stopOpacity=".1" />
          <stop offset="1" stopColor="#718a9b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M634 418H1100V450H1500V566H634Z" fill="url(#bay-channel)" />
      <path d="M630 378H1010V458H630Z" fill="url(#bay-haze)" />
      <path d="M646 419H1008M1355 462H1510" stroke="#91acc1" opacity=".45" />
      <path d="M670 411Q755 395 848 405T990 405L997 422H670Z" fill="#c7ced2" opacity=".19" filter="url(#bay-mist)" />
      <g stroke="#afcadd">
        {Array.from({ length: 23 }, (_, i) => {
          const y = 421 + i * 2.7 + i * i * .1;
          return (
            <path key={i} opacity={.23 - i * .009}
              d={`M1040 ${y}q-26 -1.5 -52 0${"t-52 0".repeat(7)}M1340 ${y + 44}q26 -1.5 52 0t52 0t52 0t52 0`}
              strokeDashoffset={i * 17}
              strokeDasharray={`${9 + i * 19 % 26} 14 7 11 19 17`} />
          );
        })}
      </g>
      <g className="bay-lights">
        {[720, 752, 777, 826, 858, 895, 928].map((x, i) => {
          const pier = i === 2 || i === 3;
          const y = pier ? 430 : 420;
          return (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M-7 0H7L16 65H-15Z" fill="url(#bay-reflection)" filter="url(#bay-mist)" />
              {Array.from({ length: 18 }, (_, j) =>
                <path key={j} d={`M${-4 + Math.sin(j * 4 + i) * (4 + j * .65)} ${j * 2 + j * j * .11}h${2 + (i * 5 + j * 9) % 12}`}
                  stroke={pier ? "#cc633a" : "#ffd492"} opacity={.58 - j * .032} />)}
            </g>
          );
        })}
      </g>
    </g>
  );
}

function SketchbookPortrait() {
  return (
    <div className="bay-print">
      <img className="bay-photo" src={profile.photoUrl} width={560} height={560}
        alt="Ankit Ojha in front of the Golden Gate Bridge in San Francisco" />
      {/* The 390-unit square matches the photo. Paper and ink extend beyond its edges. */}
      <svg className="bay-sketch" viewBox="0 0 390 390" fill="none" aria-hidden="true">
        <path fill="#f4eddc" fillRule="evenodd" d="M-16 -16H406V456L398 458 385 457 368 458 360 455 351 457
          338 454 322 456 309 454 292 458 267 455 250 457 241 456 229 458 208 456 191 457 174 454
          157 458 136 455 115 457 90 455 64 458 52 456 26 458 1 455 -16 457Z M0 0H390V390H0Z" />
        <path transform="translate(191 -9) rotate(-4)" fill="#decc9c" opacity=".88"
          d="M-73 -15H74L70 -10 74 -7 71 -3 73 2 70 5 74 12H-74L-71 7 -74 3 -71 0 -74 -4 -71 -10Z" />
        <g transform="translate(3 435) rotate(-3)">
          <text fill="#384354" textLength="176" lengthAdjust="spacingAndGlyphs">San Francisco</text>
          <path d="M-2 9Q61 2 151 7Q85 8 59 12" stroke="#b04b30" strokeWidth="1.6" />
        </g>
        <g transform="translate(199 396) rotate(1)" stroke="#b04b30" strokeLinejoin="round">
          <g transform="scale(.92 .9)">
            <path d="M0 36Q17 30 32 4Q100 64 168 4Q183 30 200 36M0 40H200M0 42H200" strokeWidth="1.75" />
            <path d="M29 50V2H35V50M165 50V2H171V50M26 50H38M162 50H174M29 8H35M29 15H35M29 24H35M29 35H35
              M165 8H171M165 15H171M165 24H171M165 35H171" strokeWidth="2" />
            <path d="M7 33V40M16 25V40M23 17V40M43 13V40M52 19V40M60 23V40M68 27V40M76 30V40M84 32V40M92 33V40
              M100 34V40M108 33V40M116 32V40M124 30V40M132 27V40M140 23V40M148 19V40M157 13V40M177 17V40M184 25V40M193 33V40" />
          </g>
          <path d="M-8 39Q102 37 194 40M-2 33Q15 24 30 4Q87 54 155 3M28 0V46M159 0L157 48" opacity=".65" strokeWidth="1.2" />
          <path d="M-9 46L2 34 17 43 27 46M139 46L172 39 178 34 186 37 192 45M9 49H82M49 52H111M101 48H181"
            stroke="#384354" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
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
          <Headlands />
          <Bridge />
        </svg>
        <SketchbookPortrait />
      </div>
    </div>
  );
}
