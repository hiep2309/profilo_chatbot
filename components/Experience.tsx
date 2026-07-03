import { experiences } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__label">04 — Experience</span>
          <h2 className="section__title">Kinh nghiệm</h2>
        </Reveal>
        <div className="timeline">
          {experiences.map((exp) => (
            <Reveal key={exp.title} className="timeline__item">
              <div className="timeline__marker"></div>
              <div className="timeline__content">
                <span className="timeline__date">{exp.date}</span>
                <h3>{exp.title}</h3>
                <p className="timeline__company">{exp.company}</p>
                <ul>
                  {exp.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
