import { Icon } from "@/app/_components/Icon";
import { email, fullName, profiles } from "@/app/_data/profile";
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
      <a href={`mailto:${email}`} aria-label={`Email ${fullName}`}>
        <Icon name="mail" size={18} />
      </a>
    </div>
  );
}
