import { aboutHighlights } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__label">01 — About Me</span>
          <h2 className="section__title">Về tôi</h2>
        </Reveal>
        <Reveal className="about__grid">
          <div className="about__image">
            <div className="about__avatar">
              <span>📷</span>
              <p>Thêm ảnh của bạn</p>
            </div>
          </div>
          <div className="about__text">
            <p>
              Tôi là du học sinh tại <strong>Mokwon University</strong>, Hàn Quốc, theo học ngành{" "}
              <strong>Khoa học Máy tính</strong> và <strong>Tiếng Anh</strong>. Sự kết hợp này giúp tôi
              vừa có nền tảng kỹ thuật vững chắc, vừa giao tiếp hiệu quả trong môi trường quốc tế.
            </p>
            <p>
              Điểm mạnh của tôi là khả năng học nhanh, tư duy logic và đam mê ứng dụng công nghệ —
              đặc biệt AI — vào các dự án thực tế như{" "}
              <strong>VN Insight</strong> (nền tảng du lịch Việt Nam). Tôi thích xây dựng sản phẩm có
              giao diện đẹp, trải nghiệm người dùng tốt và giá trị rõ ràng.
            </p>
            <p>
              Định hướng của tôi là phát triển sự nghiệp trong lĩnh vực phát triển phần mềm,
              kết hợp kỹ năng lập trình với sáng tạo nội dung (ảnh, video) để tạo ra portfolio
              và thương hiệu cá nhân khác biệt.
            </p>
            <div className="about__highlights">
              {aboutHighlights.map((h) => (
                <div key={h.label} className="highlight">
                  <span className="highlight__num">{h.num}</span>
                  <span className="highlight__label">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
