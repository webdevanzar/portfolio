export function Tags({
  items,
  compact = items,
}: {
  items: string[];
  compact?: string[];
}) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li
          key={item}
          className={compact.includes(item) ? undefined : "desktop-only"}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
