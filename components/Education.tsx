import { certifications } from "@/lib/data";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section className="section section--alt" id="education">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__label">06 — Education</span>
          <h2 className="section__title">Học vấn & Chứng chỉ</h2>
        </Reveal>
        <div className="edu__grid">
          <Reveal className="edu__card edu__card--main">
            <div className="edu__icon">🎓</div>
            <h3>Mokwon University</h3>
            <p className="edu__degree">Bachelor — Computer Science & English</p>
            <p className="edu__meta">Daejeon, South Korea · 2023 — Hiện tại</p>
            <ul className="edu__activities">
              <li>IELTS 6.0 (2020) · TOEIC 640 (2026)</li>
              <li>Thành viên CLB Lập trình / IT Society</li>
              <li>Tham gia hackathon và cuộc thi lập trình</li>
              <li>GPA: [X.XX/4.5] — cập nhật nếu tốt</li>
            </ul>
          </Reveal>
          <div className="edu__certs">
            <h4>Certifications</h4>
            <div className="cert-list">
              {certifications.map((cert) => (
                <div key={cert.name} className="cert-item">
                  <div className="cert-item__info">
                    <strong>{cert.name}</strong>
                    <span>{cert.org}</span>
                  </div>
                  <a href={cert.link} className="cert-item__link">Verify →</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
