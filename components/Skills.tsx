import { aiSkills, technicalSkills } from "@/lib/data";
import Reveal from "./Reveal";

function levelClass(level: string) {
  const map: Record<string, string> = {
    Proficient: "tag--proficient",
    Intermediate: "tag--intermediate",
    Familiar: "tag--familiar",
  };
  return map[level] || "tag--familiar";
}

function SkillTags({ items }: { items: { name: string; level: string }[] }) {
  return (
    <div className="skill-tags">
      {items.map((item) => (
        <span key={item.name} className={`tag ${levelClass(item.level)}`}>
          {item.name} <em>{item.level}</em>
        </span>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__label">02 — Skills</span>
          <h2 className="section__title">Kỹ năng</h2>
        </Reveal>
        <div className="skills__grid">
          <Reveal className="skills__card">
            <div className="skills__card-header">
              <span className="skills__icon">⚙️</span>
              <h3>Technical Skills</h3>
            </div>
            <div className="skill-group">
              <h4>Languages</h4>
              <SkillTags items={technicalSkills.languages} />
            </div>
            <div className="skill-group">
              <h4>Frameworks & Libraries</h4>
              <SkillTags items={technicalSkills.frameworks} />
            </div>
            <div className="skill-group">
              <h4>Tools</h4>
              <SkillTags items={technicalSkills.tools} />
            </div>
          </Reveal>
          <Reveal className="skills__card skills__card--ai">
            <div className="skills__card-header">
              <span className="skills__icon">🤖</span>
              <h3>AI Skills</h3>
            </div>
            <div className="skill-group">
              <h4>Core</h4>
              <div className="skill-tags">
                {aiSkills.core.map((s) => (
                  <span key={s} className="tag tag--ai">{s}</span>
                ))}
              </div>
            </div>
            <div className="skill-group">
              <h4>Tools</h4>
              <div className="skill-tags">
                {aiSkills.tools.map((s) => (
                  <span key={s} className="tag tag--ai">{s}</span>
                ))}
              </div>
            </div>
            <div className="skill-group">
              <h4>Use Cases</h4>
              <div className="skill-tags">
                {aiSkills.useCases.map((s) => (
                  <span key={s} className="tag tag--ai">{s}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <div className="skills__legend">
          <span><i className="legend-dot legend-dot--proficient"></i> Proficient</span>
          <span><i className="legend-dot legend-dot--intermediate"></i> Intermediate</span>
          <span><i className="legend-dot legend-dot--familiar"></i> Familiar</span>
        </div>
      </div>
    </section>
  );
}
