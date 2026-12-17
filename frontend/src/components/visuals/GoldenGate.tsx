import { profile } from "@/data/profile";
import { useSceneMotion } from "./sceneControl";
import "@/styles/goldenGate.css";

export function GoldenGate() {
  const { element, alive } = useSceneMotion();
  return (
    <div ref={element} className="bay" data-playing={alive}>
      <div className="bay-panorama">
        <img className="bay-sky" src="/golden-gate.jpg" width="1774" height="887" alt="" />
        <div className="bay-traffic" aria-hidden="true" />
        <div className="bay-water" aria-hidden="true" />
      </div>
      <div className="bay-portrait">
        <img src={profile.photoUrl} width="560" height="560" alt="Ankit Ojha" />
      </div>
    </div>
  );
}
