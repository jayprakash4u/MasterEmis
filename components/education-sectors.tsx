import { ArrowRight } from "lucide-react";
import { educationSectors } from "./education-sector-data";

export function EducationSectors() {
  return (
    <section className="education-sectors" id="solutions" aria-labelledby="sectors-title">
      <div className="shell">
        <div className="capabilities-heading">
          <h2 id="sectors-title">One ERP for education institutions</h2>
          <p>Find the right fit for your school, campus, or training institute.</p>
        </div>
        <ul className="sectors-grid">
          {educationSectors.map(({ id, title, description }) => (
            <li key={title} id={id} className="sector-card">
              <span className="sector-art" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <a href={`mailto:info@masteremis.com?subject=${encodeURIComponent(`Masteremis demo for ${title}`)}`} aria-label={`Request a Masteremis demo for ${title}`}>
                <ArrowRight size={21} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
