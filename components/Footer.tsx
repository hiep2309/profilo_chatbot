import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© 2026 {profile.name}. Built with Next.js at Mokwon University.</p>
      </div>
    </footer>
  );
}
