import Image from "next/image";

const brands = ["Nike", "adidas", "PUMA", "Reebok", "New Balance", "ASICS"];

export function ClientLogoSlider() {
  return (
    <section className="client-logo-section" aria-labelledby="client-logo-heading">
      <div className="page-container">
        <h2 id="client-logo-heading">Clients</h2>
        <div className="client-logo-slider">
          <div className="client-logo-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {brands.map((name) => <li key={name}><Image src={`/assets/brands/${name.toLowerCase().replaceAll(" ", "")}.svg`} alt={name} width={140} height={54} unoptimized /></li>)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
