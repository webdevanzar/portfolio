import { getImageProps } from "next/image";
import { Portrait } from "./Portrait";
import { Scene } from "../Scene";
import portrait from "./anzar-laptop.webp";
import { Expertise } from "../desktop/Profile";

export function About() {
  const { props } = getImageProps({
    src: portrait,
    alt: "",
    fill: true,
    loading: "eager",
    placeholder: "blur",
    unoptimized: true,
  });
  return (
    <Scene id="about" desktop={<Expertise />}>
      <div className="about-portrait">
        <Portrait {...props} />
      </div>
      <div className="about-copy">
        <h2>About</h2>
        <p>
          I start by understanding what people need and figuring out
          <strong> how the system should work</strong>. I design the database,
          build the APIs and interface, and deploy the app. Once it’s live,
          I <strong>monitor performance</strong> and track down what’s causing
          errors or slowdowns.
        </p>
      </div>
    </Scene>
  );
}
