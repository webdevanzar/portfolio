import { email, fullName, profiles } from "@/app/_data/profile";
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
        <h3>{fullName}</h3>
        <a href={`mailto:${email}`}>{email}</a>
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
