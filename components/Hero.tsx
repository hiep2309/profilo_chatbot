"use client";

import { useEffect } from "react";
import { profile } from "@/lib/data";

export default function Hero() {
  useEffect(() => {
    const els = document.querySelectorAll(".hero .fade-in");
    els.forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), 150 * i);
    });
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero__bg"></div>
      <div className="container hero__content">
        <p className="hero__badge fade-in">
          {profile.school} · Computer Science & English
        </p>
        <h1 className="hero__title fade-in">
          Xin chào, tôi là<br />
          <span className="hero__name">{profile.name}</span>
        </h1>
        <p className="hero__objective fade-in">
          Sinh viên Khoa học Máy tính & Tiếng Anh tại Mokwon University, định hướng trở thành{" "}
          <strong>Full-stack Developer</strong> kết hợp <strong>AI & Content Creation</strong>.
        </p>
        <div className="hero__actions fade-in">
          <a href="#projects" className="btn btn--primary">
            Xem dự án
          </a>
          <a href="#contact" className="btn btn--outline">
            Liên hệ
          </a>
        </div>
        <div className="hero__scroll fade-in">
          <span>Scroll</span>
          <div className="hero__scroll-line"></div>
        </div>
      </div>
    </section>
  );
}
