import { email, profiles } from "@/app/_data/profile";
import Image from "next/image";
import { ContactForm } from "../ContactForm";
import { Scene } from "../Scene";

export function Contact() {
  return (
    <Scene id="contact">
      <h2>
        Let’s build
        <br />
        something
        <br />
        <span>reliable.</span>
      </h2>
      <div className="contact-info">
        <Image
          className="mobile-only"
          src="/images/mark.svg"
          width={40}
          height={40}
          alt=""
        />
        <div>
          <h3 className="desktop-only">Muhammed Anzar Shah A</h3>
          <h3 className="mobile-only">Anzar Shah</h3>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
      <div className="profile-links desktop-only">
        {profiles.map(({ name, url }) => (
          <a
            className="pill label"
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name}
          </a>
        ))}
      </div>
      <ContactForm />
    </Scene>
  );
}
