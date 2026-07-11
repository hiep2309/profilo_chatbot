"use client";

import { contactLinks, profile } from "@/lib/data";
import { contactBrandIcons } from "@/components/ContactIcons";
import Reveal from "./Reveal";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    form.reset();
  };

  return (
    <section className="section section--contact" id="contact">
      <div className="container">
        <Reveal className="section__header section__header--center">
          <span className="section__label">07 — Contact</span>
          <h2 className="section__title">Liên hệ</h2>
          <p className="section__subtitle">
            Sẵn sàng cho cơ hội thực tập, freelance hoặc collaboration!
          </p>
        </Reveal>
        <Reveal>
          <div className="contact__grid">
            {contactLinks.map((link) => {
              const Icon = contactBrandIcons[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`contact__card contact__card--${link.id}`}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  <span className="contact__icon" aria-hidden>
                    {Icon ? <Icon className="contact__icon-svg" /> : null}
                  </span>
                  <span className="contact__label">{link.label}</span>
                  <span className="contact__value">{link.value}</span>
                </a>
              );
            })}
          </div>
        </Reveal>
        <Reveal>
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="form__row">
              <input type="text" name="name" placeholder="Tên của bạn" required />
              <input type="email" name="email" placeholder="Email" required />
            </div>
            <textarea name="message" rows={4} placeholder="Tin nhắn của bạn..." required />
            <button type="submit" className="btn btn--primary btn--full">
              Gửi tin nhắn
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
