export const ChartCard = ({
  title,
  children,
}: React.PropsWithChildren<{ title: string }>) => (
  <article className="rounded-lg border border-border bg-surface p-4">
    <h3 className="mb-2 text-sm font-semibold text-secondary">{title}</h3>
    {children}
  </article>
);
