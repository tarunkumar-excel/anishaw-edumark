export default function Contact() {
  return (
    <section id="contact" className="py-24 px-5 bg-navy relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(26,79,214,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Label */}
        <p className="text-cyan text-xs font-bold tracking-[3px] uppercase mb-3">
          Get In Touch
        </p>

        {/* Headline */}
        <h2
          className="font-playfair text-4xl md:text-5xl font-black leading-tight mb-5"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Ready to{" "}
          <span className="text-cyan italic">Start Learning?</span>
        </h2>
        <p className="text-muted text-base leading-relaxed mb-10 max-w-xl mx-auto">
          Take the first step toward your dream career. Reach out to us for
          course details, admission guidance, or a free counselling session.
        </p>

        {/* Contact Cards */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="tel:9289434068"
            className="flex items-center gap-4 px-6 py-4 rounded-xl border border-cyan/15 bg-card hover:border-cyan/35 hover:-translate-y-1 transition-all duration-200 group text-left"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              📞
            </span>
            <div>
              <p className="text-muted text-[10px] uppercase tracking-widest font-semibold mb-0.5">
                Call Us
              </p>
              <p className="font-bold text-white text-base">92894 34068</p>
            </div>
          </a>

          <a
            href="mailto:contact.anishaw@gmail.com"
            className="flex items-center gap-4 px-6 py-4 rounded-xl border border-cyan/15 bg-card hover:border-cyan/35 hover:-translate-y-1 transition-all duration-200 group text-left"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              ✉️
            </span>
            <div>
              <p className="text-muted text-[10px] uppercase tracking-widest font-semibold mb-0.5">
                Email Us
              </p>
              <p className="font-bold text-white text-sm">
                contact.anishaw@gmail.com
              </p>
            </div>
          </a>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <a
            href="tel:9289434068"
            className="px-10 py-4 rounded-xl bg-brand hover:bg-cyan hover:text-navy font-bold text-base tracking-wide transition-all duration-200 shadow-lg shadow-brand/30 hover:-translate-y-0.5"
          >
            📞 Enroll Now
          </a>
          <a
            href="mailto:contact.anishaw@gmail.com"
            className="px-10 py-4 rounded-xl border border-gold/40 text-gold hover:bg-gold/10 font-bold text-base tracking-wide transition-all duration-200 hover:-translate-y-0.5"
          >
            ✉️ Send Enquiry
          </a>
        </div>

        {/* Institute Info Card */}
        <div className="rounded-2xl border border-white/[0.07] bg-card p-6 text-left">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand to-cyan flex items-center justify-center text-xl flex-shrink-0">
              🏫
            </div>
            <div>
              <h3
                className="font-bebas text-xl tracking-widest text-white mb-1"
                style={{ fontFamily: "'Bebas Neue', cursive" }}
              >
                Anishaw Edu Mark Sales &amp; Services
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                Professional Computer Education &amp; Training Center | Diploma •
                Certificate • Vocational • Programming • Digital Marketing •
                Data Analysis &amp; More
              </p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm">
                <span className="text-cyan font-medium">
                  📞 9289434068
                </span>
                <span className="text-gold font-medium">
                  ✉️ contact.anishaw@gmail.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
