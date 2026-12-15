import { Icon } from "@/app/_components/Icon";
import { email, profiles } from "@/app/_data/profile";
export function SocialLinks() {
  return (
    <div className="socials">
      {profiles.map(({ name, url }) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
        >
          <Icon name={name} />
        </a>
      ))}
      <a href={`mailto:${email}`} aria-label="Email Anzar Shah">
        <Icon name="mail" size={18} />
      </a>
    </div>
  );
}
