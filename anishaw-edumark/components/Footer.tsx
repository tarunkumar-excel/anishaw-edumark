const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Why Choose Us", href: "#why" },
  { label: "Contact", href: "#contact" },
];

const courseLinks = [
  "Diploma Courses",
  "Certificate Courses",
  "Programming Courses",
  "Digital Marketing",
  "Data Analysis",
  "Vocational Courses",
];

export default function Footer() {
  return (
    <footer className="bg-[#060e1c] border-t border-cyan/[0.08]">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand to-cyan flex items-center justify-center text-navy font-bebas text-lg">
                A
              </div>
              <span
                className="font-bebas text-lg tracking-widest"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                <span className="text-cyan">Anishaw</span>{" "}
                <span className="text-gold">Edu Mark</span>
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed mb-4">
              Your trusted partner for professional computer education and
              career-ready skill development.
            </p>
            <div className="space-y-2 mb-5">
              <a
                href="tel:9289434068"
                className="flex items-center gap-2 text-sm text-muted hover:text-cyan transition-colors"
              >
                <span>📞</span> 9289434068
              </a>
              <a
                href="mailto:contact.anishaw@gmail.com"
                className="flex items-center gap-2 text-sm text-muted hover:text-cyan transition-colors"
              >
                <span>✉️</span> contact.anishaw@gmail.com
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919289434068"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#25D366] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 32 32" className="w-4 h-4 fill-current text-muted hover:text-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.001 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.258.591 4.45 1.713 6.376L3.2 28.8l6.59-1.685a12.74 12.74 0 0 0 6.211 1.585h.006c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.8-12.806-12.8Z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#1877F2] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-muted hover:text-white">
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.86c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-gradient-to-tr hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-muted hover:text-white">
                  <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.97.24 2.43.4.6.23 1.04.5 1.49.95.45.45.72.9.95 1.49.16.46.35 1.26.4 2.43.07 1.25.07 1.65.07 4.85s0 3.6-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.02 4.02 0 0 1-.95 1.49c-.45.45-.9.72-1.49.95-.46.16-1.26.35-2.43.4-1.25.07-1.65.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.02 4.02 0 0 1-1.49-.95 4.02 4.02 0 0 1-.95-1.49c-.16-.46-.35-1.26-.4-2.43C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.24-1.97.4-2.43.23-.6.5-1.04.95-1.49.45-.45.9-.72 1.49-.95.46-.16 1.26-.35 2.43-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.14 0-3.52 0-4.76.07-.96.04-1.48.2-1.83.34-.46.18-.78.39-1.13.74-.35.35-.56.67-.74 1.13-.14.35-.3.87-.34 1.83C3.13 8.48 3.13 8.86 3.13 12s0 3.52.07 4.76c.04.96.2 1.48.34 1.83.18.46.39.78.74 1.13.35.35.67.56 1.13.74.35.14.87.3 1.83.34 1.24.07 1.62.07 4.76.07s3.52 0 4.76-.07c.96-.04 1.48-.2 1.83-.34.46-.18.78-.39 1.13-.74.35-.35.56-.67.74-1.13.14-.35.3-.87.34-1.83.07-1.24.07-1.62.07-4.76s0-3.52-.07-4.76c-.04-.96-.2-1.48-.34-1.83a3.02 3.02 0 0 0-.74-1.13 3.02 3.02 0 0 0-1.13-.74c-.35-.14-.87-.3-1.83-.34C15.52 4 15.14 4 12 4Zm0 3.65a4.35 4.35 0 1 1 0 8.7 4.35 4.35 0 0 1 0-8.7Zm0 1.8a2.55 2.55 0 1 0 0 5.1 2.55 2.55 0 0 0 0-5.1Zm5.54-2a1.02 1.02 0 1 1-2.04 0 1.02 1.02 0 0 1 2.04 0Z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#FF0000] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-muted hover:text-white">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.5V8.5l6.3 3.5-6.3 3.5Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#0A66C2] flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-muted hover:text-white">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-muted text-sm hover:text-cyan transition-colors flex items-center gap-2"
                  >
                    <span className="text-cyan/30">›</span> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Our Courses
            </h4>
            <ul className="space-y-2.5">
              {courseLinks.map((c) => (
                <li key={c}>
                  <a
                    href="#courses"
                    className="text-muted text-sm hover:text-cyan transition-colors flex items-center gap-2"
                  >
                    <span className="text-cyan/30">›</span> {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Enroll CTA */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Enroll Today
            </h4>
            <p className="text-muted text-sm leading-relaxed mb-5">
              Join hundreds of students who have transformed their careers with
              Anishaw Edu Mark.
            </p>
            <a
              href="#contact"
              className="block text-center px-6 py-3 rounded-xl bg-brand hover:bg-cyan hover:text-navy font-bold text-sm transition-all duration-200"
            >
              🎓 Start Your Journey
            </a>
            <a
              href="tel:9289434068"
              className="block text-center mt-3 px-6 py-3 rounded-xl border border-gold/30 text-gold hover:bg-gold/10 font-semibold text-sm transition-all duration-200"
            >
              📞 Call Now
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted text-xs">
            © 2024{" "}
            <span className="text-cyan font-semibold">Anishaw Edu Mark</span>{" "}
            Sales & Services. All rights reserved.
          </p>
          <p className="text-muted text-xs">
            Empowering Students · Building Careers · Shaping Futures
          </p>
        </div>
      </div>
    </footer>
  );
}
