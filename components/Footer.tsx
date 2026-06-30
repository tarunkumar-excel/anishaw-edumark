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
            <div className="space-y-2">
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
