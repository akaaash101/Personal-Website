export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t border-line py-12">
      <h2 id={`${id}-title`} className="mb-6 text-2xl font-medium">{title}</h2>
      {children}
    </section>
  );
}
