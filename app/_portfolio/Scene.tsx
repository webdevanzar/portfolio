export function Scene({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} tabIndex={-1}>
      <div className={`panel ${id}`}>{children}</div>
    </section>
  );
}
