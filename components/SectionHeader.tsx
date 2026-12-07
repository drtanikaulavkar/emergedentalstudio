export function SectionHeader({
  eyebrow,
  title,
  headingId,
  children
}: {
  eyebrow?: string;
  title: string;
  headingId?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-header">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={headingId}>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}
