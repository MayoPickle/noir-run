type KineticBandProps = {
  items: string[];
};

export function KineticBand({ items }: KineticBandProps) {
  const repeatedItems = [...items, ...items];

  return (
    <section aria-label="Highlights" className="marquee-shell">
      <div className="marquee-track">
        {repeatedItems.map((item, index) => (
          <div
            aria-hidden={index >= items.length}
            className="marquee-chip"
            key={`${item}-${index}`}
          >
            <span className="marquee-dot" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
