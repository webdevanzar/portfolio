import Image from "next/image";
import { Scene } from "../Scene";
import portrait from "./anzar-laptop.webp";

export function About() {
  return (
    <Scene id="about">
      <div className="about-portrait">
        <Image
          src={portrait}
          alt=""
          fill
          preload
          placeholder="blur"
          unoptimized
        />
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
