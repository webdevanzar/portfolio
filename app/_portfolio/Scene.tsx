export function Scene({
  id,
  children,
  desktop,
}: {
  id: string;
  children: React.ReactNode;
  desktop?: React.ReactNode;
}) {
  return (
    <section id={id} tabIndex={-1}>
      <div className={`panel ${id}${desktop ? " mobile-only" : ""}`}>{children}</div>
      {desktop && <div className="desktop-only">{desktop}</div>}
    </section>
  );
}
