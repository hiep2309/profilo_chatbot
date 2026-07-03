import { creativeProjects } from "@/lib/data";
import Reveal from "./Reveal";

export default function Creative() {
  return (
    <section className="section" id="photography">
      <div className="container">
        <Reveal className="section__header">
          <span className="section__label">05 — Creative</span>
          <h2 className="section__title">Photography & Content Creation</h2>
        </Reveal>
        <div className="creative__intro">
          <p>
            Ngoài lập trình, tôi đam mê nhiếp ảnh và sáng tạo nội dung — kỹ năng này giúp tôi
            thiết kế UI đẹp hơn và xây dựng thương hiệu cá nhân trên mạng xã hội.
          </p>
        </div>
        <Reveal className="creative__grid">
          <div className="creative__info">
            <div className="creative__block">
              <h4>Loại nội dung</h4>
              <ul>
                <li>Portrait & lifestyle</li>
                <li>Ảnh sản phẩm</li>
                <li>Video ngắn (Reels, Shorts)</li>
                <li>Du học / campus vlog</li>
              </ul>
            </div>
            <div className="creative__block">
              <h4>Công cụ</h4>
              <ul>
                <li>Camera: [Sony/Canon/iPhone]</li>
                <li>Lightroom, Photoshop</li>
                <li>CapCut, Premiere Pro</li>
                <li>Canva</li>
              </ul>
            </div>
            <div className="creative__links">
              <a href="#" className="btn btn--outline btn--sm">Instagram</a>
              <a href="#" className="btn btn--outline btn--sm">Behance</a>
              <a href="#" className="btn btn--outline btn--sm">YouTube</a>
            </div>
          </div>
          <div className="creative__gallery">
            <div className="gallery__item gallery__item--1"><span>Ảnh 1</span></div>
            <div className="gallery__item gallery__item--2"><span>Ảnh 2</span></div>
            <div className="gallery__item gallery__item--3"><span>Ảnh 3</span></div>
            <div className="gallery__item gallery__item--4"><span>Video</span></div>
          </div>
        </Reveal>
        <div className="creative__projects">
          <h4>Dự án sáng tạo nổi bật</h4>
          <div className="creative__project-list">
            {creativeProjects.map((p) => (
              <div key={p.title} className="creative-project">
                <strong>&quot;{p.title}&quot;</strong> — {p.desc}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
